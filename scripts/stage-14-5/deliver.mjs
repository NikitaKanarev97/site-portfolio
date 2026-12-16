// Stage 14.5: put the review fixes into the closed archive and the lock. Every other archive member keeps its bytes;
// no clip changes.
//  P1-1 · pp-cover-<locale>-desktop — the catalog before Add (scripts/stage-14-5/stills.mjs).
//  P2-5 · learn-result-<locale>-<device> — 17 of 20 instead of a perfect score (same script).
//  P1-3 · ao-source-<locale>-<device>-poster — the "From queue to source" poster moves from the queue hold (which
//    repeated the review-queue still right above it, with different totals) to the hold "run detail: commitment and
//    finding": the top of Run Detail with the promise under review and the finding. No other frame on the page shows
//    that block; the still below it is the conversation and trace, the verdict poster the form. Poster rule 10.4.1:
//    the middle of the named hold, capped at 0.9 s, cut from the published MP4.
// Usage: node scripts/stage-14-5/stills.mjs
//        node scripts/stage-14-5/deliver.mjs
//        python scripts/bootstrap-portfolio-media.py --stage10 <new zip> --bundle <new bundle>  (then pin the bundle)
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { unzipSync, zipSync } from 'fflate';

const root = 'D:/Claude-private/Stage-14-5-review-fixes';
const oldZip = 'D:/Claude-private/Stage-14-3-cross/STAGE-14-3-MEDIA.zip';
const raw = 'D:/Claude-private/Stage-10-evidence/video/ao/raw';
const newName = 'STAGE-14-5-MEDIA.zip';
const media = '.tmp/portfolio-media';
const lockPath = 'src/data/portfolio-media.json';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const posterHold = 'run detail: commitment and finding';

const lock = JSON.parse(await readFile(lockPath, 'utf8'));
const zipBytes = await readFile(oldZip);
if (sha(zipBytes) !== lock.archives.stage10.sha256) throw new Error('The Stage 14.3 archive does not match the lock.');
const files = unzipSync(zipBytes);
await mkdir(join(root, 'final'), { recursive: true });

async function replace(name, ext, bytes, { sameSize = true } = {}) {
  const id = `s10-${name}`, entry = lock.assets[id];
  if (!entry || entry.member !== `stage10/${name}.${ext}`) throw new Error(`${id} is not in the lock as .${ext}`);
  const { width, height } = await sharp(bytes).metadata();
  if (sameSize && (width !== entry.width || height !== entry.height)) throw new Error(`${name}: ${width}×${height}, the lock has ${entry.width}×${entry.height}`);
  files[entry.member] = bytes;
  Object.assign(entry, { sha256: sha(bytes), width, height });
  await writeFile(join(root, 'final', `${name}.${ext}`), bytes);
  await writeFile(join(media, `${id}.${ext}`), bytes);
  console.log(id, `${width}×${height}`, bytes.length);
}

// Same encoder settings as the Stage 14.2 and 14.3 stills.
const webp = file => sharp(join(root, 'stills', `${file}.png`)).webp({ quality: 92, smartSubsample: true, effort: 6 }).toBuffer();

for (const locale of ['en', 'ru']) {
  await replace(`pp-cover-${locale}-desktop`, 'webp', await webp(`pp-cover-${locale}-desktop`));
  for (const device of ['desktop', 'mobile']) {
    await replace(`learn-result-${locale}-${device}`, 'webp', await webp(`learn-result-${locale}-${device}`));

    const clip = `ao-source-${locale}-${device}`;
    const clipEntry = lock.assets[`s10-${clip}`];
    const clipBytes = files[clipEntry.member];
    if (sha(clipBytes) !== clipEntry.sha256) throw new Error(`${clip} does not match the lock`);
    const { log } = JSON.parse(await readFile(join(raw, clip, 'actions.json'), 'utf8'));
    const t0 = log.find(e => e.action === 'start').t;
    const hold = log.find(e => e.action === 'hold' && e.detail.includes(posterHold));
    if (!hold) throw new Error(`${clip}: no hold "${posterHold}"`);
    const at = (hold.t - t0 + Math.min(+/^(\d+) ms/.exec(hold.detail)[1] / 2, 900) / 1000).toFixed(2);
    const clipFile = join(root, 'final', `${clip}.mp4`), posterFile = join(root, 'final', `${clip}-poster.jpg`);
    await writeFile(clipFile, clipBytes);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', at, '-i', clipFile, '-frames:v', '1', '-q:v', '2', posterFile]);
    console.log(clip, 'poster at', at, 's');
    await replace(`${clip}-poster`, 'jpg', await readFile(posterFile));
  }
}

const zip = zipSync(files, { level: 0, mtime: new Date('2026-12-16T00:00:00Z') });
await writeFile(join(root, newName), zip);
lock.archives.stage10 = { name: newName, sha256: sha(zip) };
await writeFile(lockPath, JSON.stringify(lock, null, 2) + '\n');
console.log(newName, zip.length, sha(zip));
