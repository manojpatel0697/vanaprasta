// Runs the packaged site as the server does, behind a small stand-in for Caddy. The end-to-end tests use it.
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { createServer, request } from 'node:http';
import { createGzip } from 'node:zlib';
import { startLocalEmail } from './local-email.mjs';

const PORT = Number(process.env.E2E_PORT ?? 4100);
const outbox = [];
const email = await startLocalEmail((message) => outbox.push(message));

const site = spawn(process.execPath, ['server.js'], {
  cwd: '.next/standalone', stdio: 'inherit',
  env: { ...process.env, ...email.env, NODE_ENV: 'production', HOSTNAME: '127.0.0.1', PORT: String(PORT + 1) },
});
site.on('exit', (code) => process.exit(code ?? 1));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => site.kill());

createServer((req, res) => {
  if (req.url === '/__outbox') return res.setHeader('content-type', 'application/json').end(JSON.stringify(outbox)); // for the tests
  // Like Caddy, sets the visitor's address itself. Each request counts as a new visitor, unless a test names one.
  const headers = { ...req.headers, 'x-client-ip': req.headers['x-test-visitor'] ?? randomUUID() };
  const forwarded = request({ host: '127.0.0.1', port: PORT + 1, path: req.url, method: req.method, headers }, (answer) => {
    const compress = /text|javascript|json|svg/.test(answer.headers['content-type'] ?? '') && /gzip/.test(req.headers['accept-encoding'] ?? '');
    if (!compress) return answer.pipe(res.writeHead(answer.statusCode, answer.headers));
    const rest = { ...answer.headers };
    delete rest['content-length'];
    answer.pipe(createGzip()).pipe(res.writeHead(answer.statusCode, { ...rest, 'content-encoding': 'gzip' }));
  });
  forwarded.on('error', () => { if (!res.headersSent) res.writeHead(502); res.end(); });
  res.on('close', () => forwarded.destroy());
  req.pipe(forwarded);
}).listen(PORT, '127.0.0.1', () => console.log(`Serving the packaged site on http://127.0.0.1:${PORT}`));
