import 'server-only';
import { SendEmailCommand, SESv2Client } from '@aws-sdk/client-sesv2';
import { CONTACT_EMAIL, INSTAGRAM } from '@/content/site';
import { MODE_LABELS } from '@/lib/lead-fields';
import type { Lead } from '@/lib/leads';
import { requireEnv } from './env';

type Email = { to: string; replyTo?: string; subject: string; text: string };

const ROWS: [keyof Lead, string][] = [
  ['name', 'Name'], ['phone', 'Mobile'], ['email', 'Email'], ['city', 'City'], ['age', 'Age group'], ['when', 'Moving'],
  ['tier', 'Tier'], ['land', 'Has land'], ['reason', 'Drawn by'], ['farm', 'Farm design'], ['home', 'Home design'],
  ['page', 'Page'], ['utm_source', 'Source'],
  ['utm_medium', 'Medium'], ['utm_campaign', 'Campaign'], ['utm_content', 'Ad'], ['utm_term', 'Term'],
];

/** Tells the team about an enquiry. Replying to it writes to the visitor. */
export function teamEmail(lead: Lead, to: string): Email {
  const received = new Date(lead.created_at).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short',
  });
  return {
    to,
    replyTo: lead.email,
    subject: `New Vanaprastha enquiry: ${lead.name}`,
    text: [
      MODE_LABELS[lead.mode],
      '',
      ...ROWS.filter(([key]) => lead[key]).map(([key, label]) => `${label}: ${lead[key]}`),
      'Agreed to be contacted: Yes',
      `Received: ${received} IST`,
    ].join('\n'),
  };
}

/**
 * Confirms the enquiry to the visitor. It repeats nothing they typed: anyone can enter someone
 * else's address, and the form must not become a way to send that person a message.
 */
export function visitorEmail(to: string): Email {
  return {
    to,
    replyTo: CONTACT_EMAIL,
    subject: 'We have received your Vanaprastha enquiry',
    text: [
      'Hello,',
      '',
      'Thank you for your interest in Vanaprastha. We have your details and our team will contact you soon.',
      'Costs, locations and next steps are shared in that first conversation.',
      '',
      'If you have a question before then, reply to this email.',
      '',
      'Team Vanaprastha',
      `Instagram: ${INSTAGRAM.url}`,
      '',
      'You are receiving this because this address was entered on our enquiry form. If that was not you, please ignore this email.',
    ].join('\n'),
  };
}

let client: SESv2Client | undefined;

export async function sendEmail({ to, replyTo, subject, text }: Email): Promise<void> {
  client ??= new SESv2Client({});
  await client.send(new SendEmailCommand({
    FromEmailAddress: `Vanaprastha <${requireEnv('SENDER_EMAIL')}>`,
    Destination: { ToAddresses: [to] },
    ReplyToAddresses: replyTo ? [replyTo] : undefined,
    Content: { Simple: { Subject: { Data: subject }, Body: { Text: { Data: text } } } },
  }));
}
