// npm run dev: Next.js with a stand-in for Amazon SES. Emails are printed here instead of being sent.
import { spawn } from 'node:child_process';
import { startLocalEmail } from './local-email.mjs';

const local = await startLocalEmail((email) => {
  console.log(`\n--- email (not sent) ---\nTo: ${email.to}\nReply-To: ${email.replyTo ?? '-'}\nSubject: ${email.subject}\n\n${email.text}\n---\n`);
});
console.log('Enquiry emails are printed here, not sent.\n');
spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', ...process.argv.slice(2)], {
  stdio: 'inherit',
  // A made-up Pixel id, so the cookie choice can be seen.
  env: { NEXT_PUBLIC_META_PIXEL_ID: '0', ...process.env, ...local.env },
}).on('exit', async (code) => { await local.close(); process.exit(code ?? 0); });
