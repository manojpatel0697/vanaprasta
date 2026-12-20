import 'server-only';
import { randomUUID } from 'node:crypto';
import type { Lead, LeadInput } from '@/lib/leads';
import { sendEmail, teamEmail, visitorEmail } from './email';
import { requireEnv } from './env';
import { noteTeamEmail, saveLead } from './lead-store';
import { CONFIRMATIONS, withinLimit } from './rate-limit';

/**
 * Emails the team, keeps a copy, then confirms to the visitor if they left an email address.
 * Throws only when the team's email and the copy both fail, because only then is the lead lost.
 */
export async function receiveEnquiry(input: LeadInput): Promise<void> {
  const lead: Lead = { ...input, id: randomUUID(), created_at: new Date().toISOString() };

  const emailed = await attempt('EMAIL_FAILED', 'team', lead, async () => sendEmail(teamEmail(lead, requireEnv('NOTIFY_EMAIL'))));
  const saved = await attempt('SAVE_FAILED', 'copy', lead, () => saveLead({ ...lead, emailed }));
  await attempt('SAVE_FAILED', 'health', lead, () => noteTeamEmail(emailed));
  if (!emailed && !saved) throw new Error(`Lead ${lead.id} could not be emailed or saved`);

  const { email } = lead;
  if (email && withinLimit(CONFIRMATIONS, email)) await attempt('EMAIL_FAILED', 'visitor', lead, () => sendEmail(visitorEmail(email)));
}

/** `sudo vanaprastha logs` shows these lines. They hold no personal details. */
async function attempt(marker: 'EMAIL_FAILED' | 'SAVE_FAILED', what: string, lead: Lead, task: () => Promise<void>) {
  try {
    await task();
    return true;
  } catch (e) {
    console.error(marker, what, lead.id, e instanceof Error ? e.name : 'unknown');
    return false;
  }
}
