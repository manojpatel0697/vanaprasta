// Runs the packaged site as AWS would: static files from dist/static (S3), everything else through
// the real Lambda handler (API Gateway). The end-to-end tests use it.
import { createServer } from 'node:http';
import { gzipSync } from 'node:zlib';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { startLocalAws } from './local-aws.mjs';

const PORT = Number(process.env.E2E_PORT ?? 4100);
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

const outbox = [];
const aws = await startLocalAws((email) => outbox.push(email));
Object.assign(process.env, aws.env, { PORT: String(PORT + 1), ORIGIN_KEY: 'key' });
const staticRoot = path.resolve('dist/static');
const { handler } = await import(pathToFileURL(path.resolve('dist/lambda/handler.mjs')));

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/__outbox') return res.setHeader('content-type', 'application/json').end(JSON.stringify(outbox)); // for the tests
  if (/^\/(_next\/static|img)\//.test(url.pathname)) {
    const file = path.join(staticRoot, decodeURIComponent(url.pathname));
    const data = file.startsWith(staticRoot) ? await readFile(file).catch(() => null) : null;
    return reply(req, res, data ? 200 : 404, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' }, data ?? '');
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const { cookie, ...headers } = req.headers;
  const result = await handler({
    rawPath: url.pathname,
    rawQueryString: url.search.slice(1),
    headers: { ...headers, 'x-origin-key': 'key' },
    cookies: cookie?.split('; '),
    requestContext: { http: { method: req.method } },
    body: chunks.length ? Buffer.concat(chunks).toString('base64') : undefined,
    isBase64Encoded: true,
  });
  reply(req, res, result.statusCode, { ...result.headers, 'set-cookie': result.cookies }, Buffer.from(result.body, result.isBase64Encoded ? 'base64' : 'utf8'));
}).listen(PORT, '127.0.0.1', () => console.log(`Serving the packaged site on http://127.0.0.1:${PORT}`));

/** Compresses text, as CloudFront does, so that speed measurements are realistic. */
function reply(req, res, status, headers, body) {
  const compress = /text|javascript|json|svg/.test(headers['content-type'] ?? '') && /gzip/.test(req.headers['accept-encoding'] ?? '');
  res.writeHead(status, compress ? { ...headers, 'content-encoding': 'gzip' } : headers).end(compress ? gzipSync(body) : body);
}
