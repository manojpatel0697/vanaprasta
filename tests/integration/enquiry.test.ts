import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { afterAll, afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { leadInputSchema } from '@/lib/leads';
import { receiveEnquiry } from '@/server/enquiry';
import { withinLimit } from '@/server/rate-limit';
import { GET as health } from '@/app/api/health/route';
import { startLocalEmail } from '../../scripts/local-email.mjs';

type Email = { from: string; to: string; replyTo?: string; subject: string; text: string };
let outbox: Email[] = [];
let local: Awaited<ReturnType<typeof startLocalEmail>>;

const enquiry = (extra: object = {}) =>
  leadInputSchema.parse({ mode: 'dev', name: 'Ravi Shah', phone: '9876543210', consent: true, tier: 'Project partnership', utm_source: 'facebook', ...extra });
const file = () => `${local.env.DATA_DIR}/leads.jsonl`;
const copies = () => existsSync(file()) ? readFileSync(file(), 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line)) : [];

beforeAll(async () => { local = await startLocalEmail((email: Email) => outbox.push(email)); });
beforeEach(() => {
  outbox = [];
  rmSync(file(), { force: true });
  for (const [name, value] of Object.entries(local.env)) vi.stubEnv(name, value);
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); vi.useRealTimers(); });
afterAll(() => local.close());

it('emails the team, confirms to the visitor and keeps a copy', async () => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-01-02T20:00:00Z') });
  await receiveEnquiry(enquiry({ email: 'ravi@example.com' }));

  const [team, visitor] = outbox;
  expect(outbox).toHaveLength(2);
  expect(team).toMatchObject({ from: 'Vanaprastha <website@example.com>', to: 'team@example.com', replyTo: 'ravi@example.com', subject: 'New Vanaprastha enquiry: Ravi Shah' });
  for (const part of ['Wants to build one', 'Mobile: +919876543210', 'Tier: Project partnership', 'Source: facebook']) expect(team!.text).toContain(part);
  expect(team!.text).toMatch(/Received: 3 Jan 2026, 1:30/);
  expect(team!.text).not.toContain('City');
  expect(visitor!.to).toBe('ravi@example.com');
  expect(visitor!.text).not.toContain('Ravi'); // it must not carry anything that was typed in
  expect(copies()).toMatchObject([{ name: 'Ravi Shah', email: 'ravi@example.com', emailed: true }]);
});

it('sends no confirmation without an email address', async () => {
  await receiveEnquiry(enquiry());
  expect(outbox.map((m) => m.to)).toEqual(['team@example.com']);
});

it('accepts the enquiry when only the email or only the copy fails', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubEnv('NOTIFY_EMAIL', '');
  await receiveEnquiry(enquiry());
  expect(copies()).toMatchObject([{ emailed: false }]);
  expect(log).toHaveBeenLastCalledWith('EMAIL_FAILED', 'team', expect.any(String), 'Error');

  vi.stubEnv('NOTIFY_EMAIL', 'team@example.com');
  vi.stubEnv('DATA_DIR', '');
  await receiveEnquiry(enquiry());
  expect(outbox).toHaveLength(1);
  expect(log).toHaveBeenCalledWith('SAVE_FAILED', 'copy', expect.any(String), 'Error');
});

it('reports an enquiry that was neither emailed nor saved, and confirms nothing', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubEnv('NOTIFY_EMAIL', '');
  vi.stubEnv('DATA_DIR', '');
  await expect(receiveEnquiry(enquiry({ email: 'ravi@example.com' }))).rejects.toThrow();
  expect(outbox).toEqual([]);
});

it('shows the uptime monitor a failed team email until one is sent again', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubEnv('NOTIFY_EMAIL', '');
  await receiveEnquiry(enquiry());
  expect((await health()).status).toBe(503);
  vi.stubEnv('NOTIFY_EMAIL', 'team@example.com');
  await receiveEnquiry(enquiry());
  expect((await health()).status).toBe(200);
});

it('deletes the saved enquiries of one person and keeps the others', async () => {
  for (const phone of ['9876543210', '9876543211', '98765 43210']) await receiveEnquiry(enquiry({ phone }));
  const forget = (number: string) => execFileSync(process.execPath, ['scripts/forget-lead.mjs', file(), number], { encoding: 'utf8', stdio: 'pipe' });
  expect(() => forget('987')).toThrow();
  expect(copies()).toHaveLength(3);
  expect(forget('+91 98765 43210')).toContain('Deleted 2.');
  expect(copies()).toMatchObject([{ phone: '+919876543211' }]);
});

it('confirms to the same address only once a day, but tells the team every time', async () => {
  const email = 'often@example.com';
  await receiveEnquiry(enquiry({ email }));
  await receiveEnquiry(enquiry({ email: 'Often@Example.com' }));
  expect(outbox.map((m) => m.to)).toEqual(['team@example.com', email, 'team@example.com']);
});

it('counts each visitor separately and starts again after the period', () => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-01-05T10:00:00Z') });
  const limit = { name: 'test', max: 2, seconds: 3600 };
  expect(['a', 'a', 'a', 'b'].map((who) => withinLimit(limit, who))).toEqual([true, true, false, true]);
  vi.setSystemTime(new Date('2026-01-05T11:00:00Z'));
  expect(withinLimit(limit, 'a')).toBe(true);
});
