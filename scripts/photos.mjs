// npm run photos: run after adding or changing a photo in /photos. Writes the WebP copies that
// visitors load to public/img, and their widths to src/content/photos.json for <Photo>.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = 'photos';
const TARGET = 'public/img';
const LOGOS = ['logo', 'logo-tagline'];
await rm(TARGET, { recursive: true, force: true });
await mkdir(TARGET, { recursive: true });

const photos = {};
for (const file of (await readdir(SOURCE)).filter((f) => /\.(webp|jpe?g|png)$/i.test(f)).sort()) {
  const { name } = path.parse(file);
  const source = path.join(SOURCE, file);
  if (LOGOS.includes(name)) {
    await sharp(source).resize({ width: 540 }).webp({ alphaQuality: 90, quality: 60, effort: 6 }).toFile(`${TARGET}/${name}.webp`);
    continue;
  }
  if (photos[name]) throw new Error(`Two photos are called "${name}". Keep one.`);
  const { width } = await sharp(source).metadata();
  photos[name] = [...[480, 640, 800, 1080].filter((w) => w < width), width];
  for (const w of photos[name]) await sharp(source).resize({ width: w }).webp({ quality: 58, effort: 6 }).toFile(`${TARGET}/${name}-${w}.webp`);
}
await writeFile('src/content/photos.json', `${JSON.stringify(photos, null, 2)}\n`);
console.log(`Prepared ${Object.keys(photos).length} photos.`);
