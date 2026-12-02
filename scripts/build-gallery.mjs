import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'originals';
const OUT = 'public/gallery';
const OK = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const manifest = {};

const years = (await fs.readdir(SRC, { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

for (const year of years) {
  const files = (await fs.readdir(path.join(SRC, year)))
    .filter((f) => OK.has(path.extname(f).toLowerCase()))
    .sort();
  await fs.mkdir(path.join(OUT, year, 'thumbs'), { recursive: true });
  manifest[year] = [];

  let i = 0;
  for (const f of files) {
    const name = `${String(++i).padStart(3, '0')}.jpg`;
    const img = sharp(path.join(SRC, year, f)).rotate(); // fixes sideways phone photos
    await img.clone().resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(OUT, year, name));
    await img.clone().resize({ width: 480, height: 480, fit: 'cover' }).jpeg({ quality: 70 }).toFile(path.join(OUT, year, 'thumbs', name));
    manifest[year].push(name);
  }
  console.log(`${year}: ${files.length} photos`);
}

await fs.writeFile('src/gallery.json', JSON.stringify(manifest, null, 2));
console.log('Done. Wrote src/gallery.json');