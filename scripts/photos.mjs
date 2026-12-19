// npm run photos: run after adding or changing a photo in public/img. Writes smaller WebP copies to
// public/img/s, and their widths to src/content/photos.json for <Photo>.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = 'public/img';
const TARGET = 'public/img/s';
await rm(TARGET, { recursive: true, force: true });
await mkdir(TARGET, { recursive: true });

const photos = {};
for (const file of (await readdir(SOURCE)).filter((f) => f.endsWith('.jpg')).sort()) {
  const name = path.basename(file, '.jpg');
  const { width } = await sharp(`${SOURCE}/${file}`).metadata();
  photos[name] = [...[480, 640, 800, 1080].filter((w) => w < width), width];
  for (const w of photos[name]) await sharp(`${SOURCE}/${file}`).resize({ width: w }).webp({ quality: 58, effort: 6 }).toFile(`${TARGET}/${name}-${w}.webp`);
}
for (const logo of ['logo', 'logo-tagline']) await sharp(`${SOURCE}/brand/${logo}.png`).resize({ width: 540 }).webp({ alphaQuality: 90, quality: 60, effort: 6 }).toFile(`${TARGET}/${logo}.webp`);
await writeFile('src/content/photos.json', `${JSON.stringify(photos, null, 2)}\n`);
console.log(`Prepared ${Object.keys(photos).length} photos.`);
