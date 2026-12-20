import { fail, ok } from '@/server/http';
import { teamEmailFailed } from '@/server/lead-store';

export const dynamic = 'force-dynamic';

/** For an outside uptime monitor. It also reports when the latest enquiry could not be emailed to the team. */
export async function GET() {
  if (await teamEmailFailed()) return fail(503, 'The latest enquiry email was not sent.');
  return ok({ ok: true });
}
