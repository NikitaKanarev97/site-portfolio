// Stage 14.3 (task 3): put the reshot Learn program stills (no in-product notice, scripts/stage-14-3/learn-program.mjs)
// into the closed archive and the lock. Every other archive member keeps its bytes; no clip changes.
// Usage: node scripts/stage-14-3/learn-program.mjs   (stills → D:/Claude-private/Stage-14-3-cross/stills)
//        node scripts/stage-14-3/deliver.mjs
//        python scripts/bootstrap-portfolio-media.py --stage10 <new zip> --bundle <new bundle>  (then pin the bundle)
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { unzipSync, zipSync } from 'fflate';

const root = 'D:/Claude-private/Stage-14-3-cross';
const oldZip = 'D:/Claude-private/Stage-14-2-learn-ao/STAGE-14-2-MEDIA.zip';
const newName = 'STAGE-14-3-MEDIA.zip';
const media = '.tmp/portfolio-media';
const lockPath = 'src/data/portfolio-media.json';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

const lock = JSON.parse(await readFile(lockPath, 'utf8'));
const zipBytes = await readFile(oldZip);
if (sha(zipBytes) !== lock.archives.stage10.sha256) throw new Error('The Stage 14.2 archive does not match the lock.');
const files = unzipSync(zipBytes);
await mkdir(join(root, 'final'), { recursive: true });

for (const locale of ['en', 'ru']) {
  for (const device of ['desktop', 'mobile']) {
    const name = `learn-program-${locale}-${device}`;
    const id = `s10-${name}`, entry = lock.assets[id];
    if (!entry) throw new Error(`${id} is not in the lock`);
    // Same encoder settings as the Stage 14.2 stills.
    const bytes = await sharp(join(root, 'stills', `${name}.png`)).webp({ quality: 92, smartSubsample: true, effort: 6 }).toBuffer();
    const { width, height } = await sharp(bytes).metadata();
    if (width !== entry.width || height !== entry.height) throw new Error(`${name}: ${width}×${height}, the lock has ${entry.width}×${entry.height}`);
    files[entry.member] = bytes;
    entry.sha256 = sha(bytes);
    await writeFile(join(root, 'final', `${name}.webp`), bytes);
    await writeFile(join(media, `${id}.webp`), bytes);
    console.log(id, `${width}×${height}`, bytes.length);
  }
}

const zip = zipSync(files, { level: 0, mtime: new Date('2026-12-15T00:00:00Z') });
await writeFile(join(root, newName), zip);
lock.archives.stage10 = { name: newName, sha256: sha(zip) };
await writeFile(lockPath, JSON.stringify(lock, null, 2) + '\n');
console.log(newName, zip.length, sha(zip));
