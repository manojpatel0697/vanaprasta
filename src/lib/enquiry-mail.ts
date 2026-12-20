import { CONTACT_EMAIL } from '@/content/site';

const LABELS = [
  ['name', 'Name'], ['phone', 'Mobile'], ['email', 'Email'], ['city', 'City'], ['reason', 'What draws me'], ['age', 'Age group'], ['when', 'When'],
  ['tier', 'Tier of interest'], ['land', 'Has land'], ['home', 'Home design'], ['farm', 'Farm design'],
] as const;
/** Some email apps cut off or ignore longer links. */
const LINK_LIMIT = 1900;

/** A link that opens the visitor's own email app with the enquiry written out. */
export function enquiryMail(answers: Record<string, string | undefined>, wants: string) {
  const start = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Vanaprastha enquiry')}&body=`;
  const lines = [wants, ...LABELS.flatMap(([key, label]) => {
    const answer = answers[key]?.trim();
    return answer ? [`${label}: ${answer}`] : [];
  })];
  let link = start;
  for (const char of lines.join('\r\n')) { // whole characters, so the cut never lands inside one
    const next = encodeURIComponent(char);
    if (link.length + next.length > LINK_LIMIT) break;
    link += next;
  }
  return link;
}
