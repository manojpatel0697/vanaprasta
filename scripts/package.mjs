// npm run package: builds the site into .next/standalone, a folder that runs on its own with "node server.js".
// With --test it uses a made-up address and made-up ids, so the tests can cover search and the cookie choice.
import { spawnSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';

const TEST = { SITE_URL: 'https://site.example', NEXT_PUBLIC_META_PIXEL_ID: '0', NEXT_PUBLIC_GA_ID: 'G-TEST' };

rmSync('.next/standalone', { recursive: true, force: true });
const { status } = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
  stdio: 'inherit', env: { ...process.env, ...(process.argv.includes('--test') ? TEST : {}) },
});
if (status !== 0) process.exit(status ?? 1);

// Next.js leaves these two folders for a file server to deliver. Here the site delivers them itself.
for (const folder of ['public', '.next/static']) cpSync(folder, `.next/standalone/${folder}`, { recursive: true });
