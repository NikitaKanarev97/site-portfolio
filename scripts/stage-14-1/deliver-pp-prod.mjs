// Stage 14.1 (B1, B5): add three masked production frames of the Partner Portal (catalog, product window, cart)
// and an enlarged fragment of the masked 2024 cart to the private Stage 10 media set.
// Owner permission 15.12.2026 (DIRECTION §14), recorded in the private evidence-inventory. Sources stay local:
// the production frames come only from the masked folder; the unmasked folder is never read.
// Every derivative crops the marketing banner (top 50 px) and the page scrollbar, and blurs the already-masked
// values once more, so that digit-group shapes in totals do not show either.
// Usage: node scripts/stage-14-1/deliver-pp-prod.mjs
//        python scripts/bootstrap-portfolio-media.py --stage10 <new zip> --bundle <new bundle>  (then pin the bundle)
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { unzipSync, zipSync } from 'fflate';

const masked = 'D:/Design/Cases/Case/Прод-2026-11/скрыто-NDA';
const root = 'D:/Claude-private/Stage-14-1-pp-prod';
const oldZip = 'D:/Claude-private/Stage-13-1-ao-verdict/STAGE-13-1-MEDIA.zip';
const newName = 'STAGE-14-1-MEDIA.zip';
const media = '.tmp/portfolio-media';
const lockPath = 'src/data/portfolio-media.json';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

// Boxes in source pixels (1440 × 900 captures): values that the masking script already blurred.
const header = [1276, 74, 1372, 106]; // signed-in user name
const frames = [
  { id: 'pp-prod-catalog', file: '05-catalog.png', crop: [0, 50, 1425, 900], blur: [header] },
  { id: 'pp-prod-product', file: '11-product-modal.png', crop: [702, 0, 1425, 900], blur: [[1360, 120, 1410, 150]] },
  {
    id: 'pp-prod-cart', file: '07-basket.png', crop: [280, 130, 1410, 900],
    blur: [
      [920, 290, 1004, 345], // line price
      [1112, 136, 1400, 176], // buyer field
      [1300, 178, 1400, 256], // subtotal, discount, total
      ...[500, 626, 752, 864].map(y => [1160, y - 6, 1270, y + 26]), // recommendation prices
    ],
  },
];

async function deliverFrame({ file, crop: [left, top, right, bottom], blur }) {
  const source = sharp(join(masked, file));
  const layers = [];
  const { width: W, height: H } = await source.metadata();
  for (const [x0, y0, x1, y1] of blur) {
    const pad = 12;
    const bx0 = Math.max(0, x0 - pad), by0 = Math.max(0, y0 - pad);
    const box = { left: bx0, top: by0, width: Math.min(W, x1 + pad) - bx0, height: Math.min(H, y1 + pad) - by0 };
    const input = await sharp(join(masked, file)).extract(box).blur(10).toBuffer();
    // Composite only the inner box so the softened edge does not spill over neighbouring UI.
    const inner = await sharp(input).extract({ left: x0 - bx0, top: y0 - by0, width: x1 - x0, height: y1 - y0 }).toBuffer();
    layers.push({ input: inner, left: x0, top: y0 });
  }
  const flattened = await source.composite(layers).png().toBuffer();
  return sharp(flattened).extract({ left, top, width: right - left, height: bottom - top }).webp({ lossless: true }).toBuffer();
}

// The 2024 cart is already masked in the public archive; the fragment keeps rows 1–2 at source scale.
async function deliverCartDetail() {
  return sharp('public/media/partner-portal/history-l1-cart.webp')
    .extract({ left: 0, top: 15, width: 960, height: 575 }).webp({ lossless: true }).toBuffer();
}

const lock = JSON.parse(await readFile(lockPath, 'utf8'));
const zipBytes = await readFile(oldZip);
if (sha(zipBytes) !== lock.archives.stage10.sha256) throw new Error('The Stage 13.1 archive does not match the lock.');
const files = unzipSync(zipBytes);
await mkdir(join(root, 'final'), { recursive: true });

const outputs = [...await Promise.all(frames.map(async f => [f.id, await deliverFrame(f)])), ['pp-history-cart-detail', await deliverCartDetail()]];
for (const [name, bytes] of outputs) {
  const id = `s10-${name}`;
  const member = `stage10/${name}.webp`;
  const { width, height } = await sharp(bytes).metadata();
  files[member] = bytes;
  lock.assets[id] = { archive: 'stage10', member, sha256: sha(bytes), width, height };
  await writeFile(join(root, 'final', `${name}.webp`), bytes);
  await writeFile(join(media, `${id}.webp`), bytes);
  console.log(id, `${width}×${height}`, bytes.length);
}

const zip = zipSync(files, { level: 0, mtime: new Date('2026-12-15T00:00:00Z') });
await writeFile(join(root, newName), zip);
lock.archives.stage10 = { name: newName, sha256: sha(zip) };
lock.assets = Object.fromEntries(Object.entries(lock.assets).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(lockPath, JSON.stringify(lock, null, 2) + '\n');
console.log(newName, zip.length, sha(zip));
