import { ScanCommand } from '@aws-sdk/lib-dynamodb';
import { afterAll, afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { leadInputSchema } from '@/lib/leads';
import { receiveEnquiry } from '@/server/enquiry';
import { withinLimit } from '@/server/rate-limit';
import { startLocalAws } from '../../scripts/local-aws.mjs';

type Email = { from: string; to: string; replyTo?: string; subject: string; text: string };
let outbox: Email[] = [];
let aws: Awaited<ReturnType<typeof startLocalAws>>;

const enquiry = (extra: object = {}) =>
  leadInputSchema.parse({ mode: 'dev', name: 'Ravi Shah', phone: '9876543210', consent: true, tier: 'Project partnership', utm_source: 'facebook', ...extra });
const copies = async () => ((await aws.client.send(new ScanCommand({ TableName: aws.tableName }))).Items ?? []).filter((item) => item.pk === 'LEAD');

beforeAll(async () => { aws = await startLocalAws((email: Email) => outbox.push(email)); });
beforeEach(() => {
  outbox = [];
  for (const [name, value] of Object.entries(aws.env)) vi.stubEnv(name, value);
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); vi.useRealTimers(); });
afterAll(() => aws.close());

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
  expect(await copies()).toMatchObject([{ name: 'Ravi Shah', email: 'ravi@example.com' }]);
});

it('sends no confirmation without an email address', async () => {
  await receiveEnquiry(enquiry());
  expect(outbox.map((m) => m.to)).toEqual(['team@example.com']);
});

it('accepts the enquiry when only the email or only the copy fails', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  const before = (await copies()).length;
  vi.stubEnv('NOTIFY_EMAIL', '');
  await receiveEnquiry(enquiry());
  expect((await copies()).length).toBe(before + 1);
  expect(log).toHaveBeenLastCalledWith('EMAIL_FAILED', 'team', expect.any(String), 'Error');

  vi.stubEnv('NOTIFY_EMAIL', 'team@example.com');
  vi.stubEnv('TABLE_NAME', '');
  await receiveEnquiry(enquiry());
  expect(outbox).toHaveLength(1);
  expect(log).toHaveBeenLastCalledWith('SAVE_FAILED', 'copy', expect.any(String), 'Error');
});

it('reports an enquiry that was neither emailed nor saved, and confirms nothing', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubEnv('NOTIFY_EMAIL', '');
  vi.stubEnv('TABLE_NAME', '');
  await expect(receiveEnquiry(enquiry({ email: 'ravi@example.com' }))).rejects.toThrow();
  expect(outbox).toEqual([]);
});

it('confirms to the same address only once a day, but tells the team every time', async () => {
  const email = 'often@example.com';
  await receiveEnquiry(enquiry({ email }));
  await receiveEnquiry(enquiry({ email: 'Often@Example.com' }));
  expect(outbox.map((m) => m.to)).toEqual(['team@example.com', email, 'team@example.com']);
});

it('counts each visitor separately, starts again after the period and lets people through if counting fails', async () => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-01-05T10:00:00Z') });
  const limit = { name: 'test', max: 2, seconds: 3600 };
  expect([await withinLimit(limit, 'a'), await withinLimit(limit, 'a'), await withinLimit(limit, 'a'), await withinLimit(limit, 'b')]).toEqual([true, true, false, true]);
  vi.setSystemTime(new Date('2026-01-05T11:00:00Z'));
  expect(await withinLimit(limit, 'a')).toBe(true);
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubEnv('TABLE_NAME', '');
  expect(await withinLimit({ ...limit, max: 0 }, 'a')).toBe(true);
});

it('delivers nothing from the preview on Vercel, but still checks the form', async () => {
  vi.stubEnv('SITE_PREVIEW', '1');
  vi.resetModules();
  const { POST } = await import('@/app/api/leads/route');
  const post = (body: object) => POST(new Request('http://localhost/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }));
  const before = (await copies()).length;
  expect((await post({ mode: 'dev', name: 'Ravi Shah', phone: '12', consent: true })).status).toBe(400);
  expect((await post({ mode: 'dev', name: 'Ravi Shah', phone: '9876543210', consent: true })).status).toBe(201);
  expect(outbox).toEqual([]);
  expect((await copies()).length).toBe(before);
});
