// A stand-in for Amazon SES, so the site runs without an AWS account.
import { once } from 'node:events';
import { mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';

/**
 * Hands every email to `onEmail` instead of sending it. `env` points the site at this stand-in,
 * and at a temporary folder for the copies of enquiries.
 */
export async function startLocalEmail(onEmail) {
  const folder = mkdtempSync(path.join(tmpdir(), 'vanaprastha-'));
  const server = createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const message = JSON.parse(Buffer.concat(chunks).toString());
    onEmail({
      from: message.FromEmailAddress,
      to: message.Destination.ToAddresses[0],
      replyTo: message.ReplyToAddresses?.[0],
      subject: message.Content.Simple.Subject.Data,
      text: message.Content.Simple.Body.Text.Data,
    });
    res.writeHead(200, { 'content-type': 'application/json' }).end('{"MessageId":"local"}');
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');

  return {
    env: {
      AWS_PROFILE: '', // never fall back to a real account
      AWS_REGION: 'local',
      AWS_ACCESS_KEY_ID: 'local',
      AWS_SECRET_ACCESS_KEY: 'local',
      AWS_SESSION_TOKEN: '',
      AWS_ENDPOINT_URL_SESV2: `http://127.0.0.1:${server.address().port}`,
      DATA_DIR: folder,
      NOTIFY_EMAIL: 'team@example.com',
      SENDER_EMAIL: 'website@example.com',
    },
    close: () => {
      rmSync(folder, { recursive: true, force: true });
      return new Promise((resolve) => server.close(resolve));
    },
  };
}
