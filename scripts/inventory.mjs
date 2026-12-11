import { readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, basename } from 'node:path';
import sharp from 'sharp';

// Usage: node scripts/inventory.mjs ../tedac_files
const DIR = process.argv[2];
if (!DIR) { console.error('Usage: node scripts/inventory.mjs <path-to-tedac_files>'); process.exit(1); }
const OUT = 'inventory-out';
mkdirSync(OUT, { recursive: true });

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = walk(DIR).filter((f) => !basename(f).startsWith('.'));
const isImg = (f) => ['.jpg', '.jpeg', '.png', '.webp'].includes(extname(f).toLowerCase());

const lines = [];
const imgs = [];
for (const f of files) {
  const kb = Math.round(statSync(f).size / 1024);
  if (isImg(f)) {
    try {
      const m = await sharp(f).metadata();
      imgs.push(f);
      lines.push(`${String(imgs.length).padStart(3, '0')} | ${f} | ${m.width}x${m.height} | ${kb}KB`);
    } catch { lines.push(`ERR | ${f} | unreadable | ${kb}KB`); }
  } else {
    lines.push(`--- | ${f} | ${extname(f) || 'file'} | ${kb}KB`);
  }
}
writeFileSync(join(OUT, 'inventory.txt'), lines.join('\n'));
console.log(lines.join('\n'));

const W = 300, H = 200, COLS = 5, PER = 20;
for (let s = 0; s * PER < imgs.length; s++) {
  const chunk = imgs.slice(s * PER, (s + 1) * PER);
  const tiles = await Promise.all(chunk.map(async (f, i) => {
    const n = String(s * PER + i + 1).padStart(3, '0');
    const tag = Buffer.from(`<svg width="${W}" height="${H}"><rect width="64" height="30" fill="#0B1F3F"/><text x="8" y="22" font-size="20" font-family="Arial, sans-serif" fill="#E8A90E">${n}</text></svg>`);
    const thumb = await sharp(f).rotate().resize(W, H, { fit: 'cover' }).toBuffer();
    const input = await sharp(thumb).composite([{ input: tag }]).jpeg().toBuffer();
    return { input, left: (i % COLS) * W, top: Math.floor(i / COLS) * H };
  }));
  const rows = Math.ceil(chunk.length / COLS);
  await sharp({ create: { width: W * COLS, height: H * rows, channels: 3, background: '#ffffff' } })
    .composite(tiles).jpeg({ quality: 80 }).toFile(join(OUT, `sheet-${s + 1}.jpg`));
}
console.log(`\nDone. Upload the sheet-*.jpg files from ${OUT}/ and paste the list above.`);
