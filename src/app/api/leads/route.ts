import { leadInputSchema } from '@/lib/leads';
import { receiveEnquiry } from '@/server/enquiry';
import { ALL_ENQUIRIES, ENQUIRIES, withinLimit } from '@/server/rate-limit';
import { fail, ok, readJson, unexpected } from '@/server/http';

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body || typeof body !== 'object') return fail(400, 'Invalid request.');
  // A hidden field that only bots fill in. Answer as usual and do nothing.
  if ('vp_check' in body && body.vp_check) return ok({ ok: true }, 201);

  const parsed = leadInputSchema.safeParse(body);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [i.path.join('.'), i.message]));
    return fail(400, 'Please check the form.', { fields });
  }
  // Set by infra/Caddyfile on the server, or by Vercel on a review copy; never by the visitor.
  const visitor = request.headers.get(process.env.VERCEL ? 'x-vercel-forwarded-for' : 'x-client-ip');
  if ((visitor && !withinLimit(ENQUIRIES, visitor)) || !withinLimit(ALL_ENQUIRIES, 'everyone')) return fail(429, 'Too many enquiries. Please try again in an hour.');
  try {
    await receiveEnquiry(parsed.data);
    return ok({ ok: true }, 201);
  } catch (e) {
    return unexpected('enquiry', e);
  }
}
