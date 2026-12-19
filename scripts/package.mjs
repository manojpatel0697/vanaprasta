// npm run package: builds the site into what AWS needs.
//   dist/lambda  the Next.js server plus the Lambda handler (zipped to dist/app.zip)
//   dist/static  files served straight from S3
import { createWriteStream } from 'node:fs';
import { cp, readdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import yazl from 'yazl';
import { run } from './run.mjs';

await rm('dist', { recursive: true, force: true });
run(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
  // Made-up ids, so the tests can cover the cookie choice. deploy.mjs always sets the real ones, or none.
  env: { NEXT_PUBLIC_META_PIXEL_ID: '0', NEXT_PUBLIC_GA_ID: 'G-TEST', ...process.env },
});

const wanted = (source) => !path.basename(source).startsWith('.env') && !source.endsWith('.map');
await cp('.next/standalone', 'dist/lambda', { recursive: true, dereference: true, filter: wanted });
// Built for this computer, not for Lambda, and not used: next.config.ts turns image resizing off.
for (const unused of ['sharp', '@img']) await rm(`dist/lambda/node_modules/${unused}`, { recursive: true, force: true });
await cp('lambda/handler.mjs', 'dist/lambda/handler.mjs');
await cp('public', 'dist/static', { recursive: true });
await cp('.next/static', 'dist/static/_next/static', { recursive: true });

const zip = new yazl.ZipFile();
const files = (await readdir('dist/lambda', { recursive: true, withFileTypes: true })).filter((f) => f.isFile());
for (const file of files) {
  const full = path.join(file.parentPath, file.name);
  const name = path.relative('dist/lambda', full).split(path.sep).join('/');
  // Fixed time and mode: an unchanged build gives an identical zip, and Linux can read it.
  zip.addBuffer(await readFile(full), name, { mtime: new Date(2020, 0, 1), mode: 0o100644 });
}
zip.end();
await pipeline(zip.outputStream, createWriteStream('dist/app.zip'));
console.log(`Packaged ${files.length} files into dist/app.zip`);
