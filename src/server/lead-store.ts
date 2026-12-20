import 'server-only';
import { access, appendFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Lead } from '@/lib/leads';
import { requireEnv } from './env';

const inDataFolder = (name: string) => path.join(/* turbopackIgnore: true */ requireEnv('DATA_DIR'), name);

/** Keeps a private copy of the lead, one JSON object on each line, in case its email goes missing. */
export async function saveLead(lead: Lead & { emailed: boolean }): Promise<void> {
  await appendFile(inDataFolder('leads.jsonl'), `${JSON.stringify(lead)}\n`, { mode: 0o600 });
}

/** Remembers whether the latest email to the team went out, for /api/health. A file, so it survives a restart. */
export async function noteTeamEmail(sent: boolean): Promise<void> {
  const note = inDataFolder('email-failed');
  await (sent ? rm(note, { force: true }) : writeFile(note, ''));
}

export const teamEmailFailed = () => access(inDataFolder('email-failed')).then(() => true, () => false);
