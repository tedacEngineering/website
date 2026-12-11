// Builds every image the website uses from the client's original files.
// Usage (from the project folder):  node scripts/import-assets.mjs ../tedac_files
// Requires: npm i -D sharp   (already installed). Safe to run repeatedly.
import { readdirSync, mkdirSync, statSync } from 'node:fs';
import { join, basename, dirname } from 'node:path';
import sharp from 'sharp';

const SRC = process.argv[2];
if (!SRC) { console.error('Usage: node scripts/import-assets.mjs <path-to-tedac_files>'); process.exit(1); }
const OUT = 'public/images';

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = walk(SRC);
const missing = [];
let written = 0;

const ensure = (f) => mkdirSync(dirname(f), { recursive: true });
const byKey = (key) => files.find((f) => basename(f).toLowerCase().includes(key.toLowerCase()));
const byName = (name) => files.find((f) => basename(f).toLowerCase() === name.toLowerCase());

async function photo(key, out, width, quality = 78) {
  const f = byKey(key);
  if (!f) { missing.push(key); return; }
  const dest = join(OUT, out);
  ensure(dest);
  await sharp(f).rotate().resize({ width, withoutEnlargement: true }).jpeg({ quality, mozjpeg: true }).toFile(dest);
  written++;
}

async function trimmed(f, background) {
  try { return await sharp(f).trim(background ? { background, threshold: 14 } : { threshold: 14 }).toBuffer(); }
  catch { return await sharp(f).toBuffer(); }
}

async function logo(name, out, w = 420, h = 160) {
  const f = byName(name);
  if (!f) { missing.push(name); return; }
  const dest = join(OUT, out);
  ensure(dest);
  const buf = await trimmed(f);
  await sharp(buf).resize({ width: w, height: h, fit: 'inside', withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(dest);
  written++;
}

// ---- Page photos: output name -> [original file key, width] ----
const PAGE = {
  'hero-1': ['IMG_20260502_124159', 2000], 'hero-2': ['IMG_20251115_171705', 2000], 'hero-3': ['IMG_20250720_132912', 2000],
  'about-1': ['IMG-20260707-WA0012', 1000], 'about-2': ['IMG-20250725-WA0029', 1200], 'about-3': ['IMG_20250724_165217', 2000],
  'service-1': ['IMG-20260527-WA0052', 1200], 'service-2': ['IMG-20260530-WA0029', 1200], 'service-3': ['IMG_20250717_120238', 1200],
  'service-4': ['IMG-20260523-WA0040', 1200], 'service-5': ['IMG-20260721-WA0037', 1200], 'service-6': ['IMG-20260727-WA0016', 1200],
  'service-7': ['IMG-20260703-WA0027', 1200], 'service-8': ['IMG_20250715_082950', 1200], 'service-9': ['IMG-20260703-WA0005', 1200],
  'industry-1': ['IMG_20260502_115700', 1000], 'industry-2': ['IMG_20251115_171641', 1000], 'industry-3': ['IMG-20260602-WA0044', 1000], 'industry-4': ['IMG_20250724_170335', 1000],
  'news-1': ['IMG-20260703-WA0004', 1200], 'news-2': ['IMG-20260704-WA0009', 1200], 'news-3': ['IMG-20251126-WA0031', 1200],
  'careers-1': ['IMG_20250717_090753', 1400], 'contact-1': ['IMG_20251115_171541', 2000], 'cta-1': ['IMG_20250724_170341', 1800],
  'hse-1': ['IMG-20250730-WA0055', 1600], 'process-1': ['IMG_20260502_151208', 1800],
  'projects-hero': ['IMG_20250718_150851', 2000], 'partners-hero': ['IMG_20250708_103043', 2000], 'services-hero': ['IMG-20260530-WA0028', 1800],
};

// ---- Project galleries (order here = order on the site; counts must match src/data/site.js) ----
const PROJECTS = {
  'ogini-flow-station-tank-project': {
    cover: 'IMG_20251115_171635',
    gallery: ['IMG-20250730-WA0055', 'IMG-20251124-WA0024', 'IMG-20251126-WA0029', 'IMG-20251126-WA0031', 'IMG_20250708_103043', 'IMG_20250715_082950', 'IMG_20250717_090753', 'IMG_20250717_120238', 'IMG_20250718_150851', 'IMG_20250720_132912', 'IMG_20250724_170335', 'IMG_20251115_171541', 'IMG_20251115_171635', 'IMG_20251115_171705'],
  },
  'ughelli-east-gaslift-compressor': {
    cover: 'IMG-20260708-WA0030',
    gallery: ['IMG-20260704-WA0005', 'IMG-20260704-WA0009', 'IMG-20260707-WA0012', 'IMG-20260708-WA0030', 'IMG-20260712-WA0058', 'IMG-20260721-WA0037', 'IMG-20260723-WA0005', 'IMG-20260727-WA0016', 'IMG_20260702_184844_070'],
  },
  'oghara-lact-unit': {
    cover: 'IMG_20260502_114825',
    gallery: ['IMG-20260523-WA0040', 'IMG-20260527-WA0052', 'IMG-20260528-WA0007', 'IMG-20260530-WA0028', 'IMG-20260530-WA0029', 'IMG-20260602-WA0044', 'IMG-20260703-WA0027', 'IMG-20260703-WA0029', 'IMG_20260502_114825', 'IMG_20260502_115700', 'IMG_20260502_124159', 'IMG_20260502_151208'],
  },
};

const CLIENTS = { 'ARADEL logo.png': 'aradel', 'ENERGIA logo.png': 'energia', 'FHN logo.png': 'fhn', 'JB logo.png': 'julius-berger', 'ND WESTERN logo.png': 'nd-western', 'NEWCROSS logo.png': 'newcross', 'NNPC logo.png': 'nnpc', 'OANDO logo.png': 'oando', 'PAN OCEAN logo.png': 'pan-ocean', 'SEPLAT logo.png': 'seplat', 'SNEPco logo.png': 'snepco' };
const PARTNERS = { 'FWE logo.png': 'fwe', 'NC logo.png': 'nathan-christopher', 'Nivafer logo.png': 'nivafer', 'Qedi logo.png': 'qedi', 'Stanodali logo.png': 'stanodali' };

console.log('Page photos...');
for (const [out, [key, w]] of Object.entries(PAGE)) await photo(key, `${out}.jpg`, w);

console.log('Project galleries...');
for (const [slug, { cover, gallery }] of Object.entries(PROJECTS)) {
  await photo(cover, `projects/${slug}/cover.jpg`, 1800, 80);
  for (let i = 0; i < gallery.length; i++) {
    const n = String(i + 1).padStart(2, '0');
    await photo(gallery[i], `projects/${slug}/${n}.jpg`, 1600, 78);
    await photo(gallery[i], `projects/${slug}/${n}-thumb.jpg`, 640, 72);
  }
}

console.log('Logos...');
for (const [name, slug] of Object.entries(CLIENTS)) await logo(name, `clients/${slug}.png`);
for (const [name, slug] of Object.entries(PARTNERS)) await logo(name, `partners/${slug}.png`);
await logo('TEDAC logo.png', 'brand/logo.png', 900, 300);

// TEDAC mark: favicons and app icons
const markFile = byName('TE logo.png');
if (!markFile) missing.push('TE logo.png');
else {
  const mark = await trimmed(markFile, '#ffffff');
  for (const [size, out] of [[64, 'public/favicon-64.png'], [180, 'public/apple-touch-icon.png'], [192, 'public/icon-192.png'], [512, 'public/icon-512.png']]) {
    const inner = Math.round(size * 0.74);
    const m = await sharp(mark).resize(inner, inner, { fit: 'inside', background: '#ffffff' }).toBuffer();
    await sharp({ create: { width: size, height: size, channels: 3, background: '#ffffff' } }).composite([{ input: m, gravity: 'centre' }]).png().toFile(out);
    written++;
  }
}

// Social preview image (1200x630): hero photo + brand overlay + logo plate
const heroFile = byKey('IMG_20260502_124159');
if (heroFile) {
  const bg = await sharp(heroFile).rotate().resize(1200, 630, { fit: 'cover' }).toBuffer();
  const overlay = Buffer.from('<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#001634" stop-opacity=".92"/><stop offset="1" stop-color="#001634" stop-opacity=".25"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect x="60" y="520" width="140" height="8" fill="#F5C518"/></svg>');
  const layers = [{ input: overlay, left: 0, top: 0 }];
  try {
    const lg = await sharp(join(OUT, 'brand', 'logo.png')).resize({ height: 96, fit: 'inside' }).toBuffer();
    const lm = await sharp(lg).metadata();
    const plate = await sharp({ create: { width: lm.width + 60, height: 146, channels: 3, background: '#ffffff' } }).composite([{ input: lg, gravity: 'centre' }]).png().toBuffer();
    layers.push({ input: plate, left: 60, top: 60 });
  } catch { /* logo missing: plain overlay only */ }
  await sharp(bg).composite(layers).jpeg({ quality: 82 }).toFile('public/og-image.jpg');
  written++;
}

console.log(`\nDone: ${written} files written to public/.`);
if (missing.length) { console.log('\nNOT FOUND in the source folder (check the names):'); missing.forEach((m) => console.log('  - ' + m)); process.exitCode = 1; }
else console.log('All source files were found.');
