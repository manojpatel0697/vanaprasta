// AWS Lambda entry point. Starts the Next.js standalone server inside the function, then
// passes every API Gateway (payload v2) request to it.
process.env.PORT ??= '3000';
process.env.HOSTNAME = '127.0.0.1';
process.env.NODE_ENV = 'production';

const ORIGIN = `http://127.0.0.1:${process.env.PORT}`;
const TEXT = /^(text\/|application\/(json|javascript|xml)|image\/svg)/;
const HOP_BY_HOP = ['connection', 'keep-alive', 'transfer-encoding', 'content-length', 'content-encoding'];

await import('./server.js');
await started();

async function started(attempts = 400) {
  for (let i = 0; i < attempts; i++) {
    try {
      await fetch(`${ORIGIN}/robots.txt`);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
  }
  throw new Error('The Next.js server did not start');
}

/**
 * Each proxy adds the address it was called from to the end of the list. The last one is CloudFront,
 * as seen by API Gateway, and the one before it is the visitor. Anything earlier can be made up.
 */
function visitorAddress(forwardedFor, sourceIp) {
  const addresses = (forwardedFor ?? '').split(',').map((a) => a.trim()).filter(Boolean);
  if (addresses.at(-1) === sourceIp) addresses.pop();
  return addresses.at(-1);
}

export async function handler(event) {
  const { method, sourceIp } = event.requestContext.http;
  const headers = new Headers(event.headers);
  // Only CloudFront knows this key, so nobody can go around it by calling API Gateway directly.
  if (process.env.ORIGIN_KEY && headers.get('x-origin-key') !== process.env.ORIGIN_KEY) return { statusCode: 403, body: 'Forbidden' };
  const clientIp = visitorAddress(headers.get('x-forwarded-for'), sourceIp);
  headers.delete('x-origin-key');
  headers.delete('x-client-ip');
  if (clientIp) headers.set('x-client-ip', clientIp);
  for (const name of ['host', 'accept-encoding', ...HOP_BY_HOP]) headers.delete(name);
  if (event.cookies?.length) headers.set('cookie', event.cookies.join('; '));

  const query = event.rawQueryString ? `?${event.rawQueryString}` : '';
  const response = await fetch(ORIGIN + event.rawPath + query, {
    method,
    headers,
    redirect: 'manual',
    body: event.body && method !== 'GET' && method !== 'HEAD'
      ? Buffer.from(event.body, event.isBase64Encoded ? 'base64' : 'utf8')
      : undefined,
  });

  const responseHeaders = new Headers(response.headers); // the originals are read-only
  const cookies = responseHeaders.getSetCookie();
  for (const name of ['set-cookie', ...HOP_BY_HOP]) responseHeaders.delete(name);
  const body = Buffer.from(await response.arrayBuffer());
  const isText = TEXT.test(responseHeaders.get('content-type') ?? 'text/');
  return {
    statusCode: response.status,
    headers: Object.fromEntries(responseHeaders),
    cookies,
    body: body.toString(isText ? 'utf8' : 'base64'),
    isBase64Encoded: !isText,
  };
}
