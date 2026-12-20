import 'server-only';

type Limit = { name: string; max: number; seconds: number };

// Many phones on one mobile network share an address, so this is generous.
export const ENQUIRIES: Limit = { name: 'enquiries', max: 20, seconds: 3600 };
// Far more than a good day of ads brings. It caps what an attack from many addresses can send.
export const ALL_ENQUIRIES: Limit = { name: 'all', max: 300, seconds: 3600 };
// Nobody can use the form to fill someone else's inbox.
export const CONFIRMATIONS: Limit = { name: 'confirmations', max: 1, seconds: 86_400 };

// In memory only: the site runs as one process, and a restart may start the counts again.
const counts = new Map<string, { hits: number; ends: number }>();

/** Counts one use of `who`, and returns false once the limit is passed. */
export function withinLimit({ name, max, seconds }: Limit, who: string): boolean {
  const now = Date.now();
  for (const [key, { ends }] of counts) if (ends <= now) counts.delete(key);
  const key = `${name} ${who.toLowerCase()}`;
  const count = counts.get(key) ?? { hits: 0, ends: now + seconds * 1000 };
  count.hits++;
  counts.set(key, count);
  return count.hits <= max;
}
