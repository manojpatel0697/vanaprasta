// npm run photos: run after adding or changing a photo in /photos. Writes the WebP copies that
// visitors load to public/img, and their widths to src/content/photos.json for <Photo>.
import { copyFile, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { SHARE_PHOTOS } from '../src/content/share-photos.ts';

const SOURCE = 'photos';
const TARGET = 'public/img';
const LOGOS = { logo: 540, 'logo-tagline': 540, 'logo-resort': 940, 'logo-eco-village': 440 }; // and their widths
await rm(TARGET, { recursive: true, force: true });
await mkdir(`${TARGET}/share`, { recursive: true });

const photos = {};
for (const file of (await readdir(SOURCE)).filter((f) => /\.(webp|jpe?g|png)$/i.test(f)).sort()) {
  const { name } = path.parse(file);
  const source = path.join(SOURCE, file);
  if (name in LOGOS) {
    await sharp(source).resize({ width: LOGOS[name] }).webp({ alphaQuality: 90, quality: 60, effort: 6 }).toFile(`${TARGET}/${name}.webp`);
    continue;
  }
  if (photos[name]) throw new Error(`Two photos are called "${name}". Keep one.`);
  const { width } = await sharp(source).metadata();
  photos[name] = [...[480, 640, 800, 1080, 1440].filter((w) => w < width), width];
  for (const w of photos[name]) await sharp(source).resize({ width: w }).webp({ quality: 64, effort: 6 }).toFile(`${TARGET}/${name}-${w}.webp`);
}
// For the preview that WhatsApp, Facebook and LinkedIn show, at the size they ask for.
for (const name of SHARE_PHOTOS) {
  const file = (await readdir(SOURCE)).find((f) => path.parse(f).name === name);
  await sharp(path.join(SOURCE, file)).resize({ width: 1200, height: 630, position: 'attention' }).jpeg({ quality: 78, mozjpeg: true }).toFile(`${TARGET}/share/${name}.jpg`);
}
// Videos are served as they are.
for (const file of (await readdir(SOURCE)).filter((f) => f.endsWith('.mp4'))) await copyFile(path.join(SOURCE, file), `${TARGET}/${file}`);
await writeFile('src/content/photos.json', `${JSON.stringify(photos, null, 2)}\n`);
console.log(`Prepared ${Object.keys(photos).length} photos.`);
