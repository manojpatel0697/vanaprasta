import 'server-only';
import { randomBytes } from 'node:crypto';
import type { Lead, LeadInput } from '@/lib/leads';
import { sendEmail, teamEmail, visitorEmail } from './email';
import { requireEnv } from './env';
import { saveLead } from './lead-store';
import { CONFIRMATIONS, withinLimit } from './rate-limit';

/**
 * Emails the team, keeps a copy, then confirms to the visitor if they left an email address.
 * Throws only when the team's email and the copy both fail, because only then is the lead lost.
 */
export async function receiveEnquiry(input: LeadInput): Promise<void> {
  const now = Date.now();
  const id = now.toString(36).padStart(9, '0') + randomBytes(8).toString('hex');
  const lead: Lead = { ...input, id, created_at: new Date(now).toISOString() };

  const [emailed, saved] = await Promise.all([
    attempt('EMAIL_FAILED', 'team', lead, async () => sendEmail(teamEmail(lead, requireEnv('NOTIFY_EMAIL')))),
    attempt('SAVE_FAILED', 'copy', lead, () => saveLead(lead)),
  ]);
  if (!emailed && !saved) throw new Error(`Lead ${id} could not be emailed or saved`);

  const { email } = lead;
  if (email && await withinLimit(CONFIRMATIONS, email)) await attempt('EMAIL_FAILED', 'visitor', lead, () => sendEmail(visitorEmail(email)));
}

/** infra/template.yaml raises an alarm on these markers. Logs no personal details. */
async function attempt(marker: 'EMAIL_FAILED' | 'SAVE_FAILED', what: string, lead: Lead, task: () => Promise<void>) {
  try {
    await task();
    return true;
  } catch (e) {
    console.error(marker, what, lead.id, e instanceof Error ? e.name : 'unknown');
    return false;
  }
}
