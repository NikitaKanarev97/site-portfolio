// Stage 14.2 (B3, B8): add the Learn assessment-result stills and give the Agent Ops "From queue to source"
// clip a poster from its first hold (the review queue), so Run Detail is never shown three times in a row.
// The clip bytes stay as they are; only the four posters are re-cut, by the Stage 10.4.1 poster rule
// (middle of the named hold, capped at 0.9 s). Every other archive member keeps its bytes.
// Usage: node scripts/stage-14-2/learn-result.mjs     (stills → D:/Claude-private/Stage-14-2-learn-ao/stills)
//        node scripts/stage-14-2/deliver.mjs
//        python scripts/bootstrap-portfolio-media.py --stage10 <new zip> --bundle <new bundle>  (then pin the bundle)
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { unzipSync, zipSync } from 'fflate';

const root = 'D:/Claude-private/Stage-14-2-learn-ao';
const oldZip = 'D:/Claude-private/Stage-14-1-pp-prod/STAGE-14-1-MEDIA.zip';
const raw = 'D:/Claude-private/Stage-10-evidence/video/ao/raw';
const newName = 'STAGE-14-2-MEDIA.zip';
const media = '.tmp/portfolio-media';
const lockPath = 'src/data/portfolio-media.json';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const posterHold = 'queue: two commitments awaiting a verdict';

const lock = JSON.parse(await readFile(lockPath, 'utf8'));
const zipBytes = await readFile(oldZip);
if (sha(zipBytes) !== lock.archives.stage10.sha256) throw new Error('The Stage 14.1 archive does not match the lock.');
const files = unzipSync(zipBytes);
await mkdir(join(root, 'final'), { recursive: true });

async function put(name, ext, bytes, meta) {
  const id = `s10-${name}`, member = `stage10/${name}.${ext}`;
  files[member] = bytes;
  lock.assets[id] = { archive: 'stage10', member, sha256: sha(bytes), ...meta };
  await writeFile(join(root, 'final', `${name}.${ext}`), bytes);
  await writeFile(join(media, `${id}.${ext}`), bytes);
  console.log(id, `${meta.width}×${meta.height}`, bytes.length);
}

for (const locale of ['en', 'ru']) {
  for (const device of ['desktop', 'mobile']) {
    const still = `learn-result-${locale}-${device}`;
    const bytes = await sharp(join(root, 'stills', `${still}.png`)).webp({ quality: 92, smartSubsample: true, effort: 6 }).toBuffer();
    const { width, height } = await sharp(bytes).metadata();
    await put(still, 'webp', bytes, { width, height });

    const clip = `ao-source-${locale}-${device}`;
    const clipEntry = lock.assets[`s10-${clip}`];
    const clipBytes = files[clipEntry.member];
    if (sha(clipBytes) !== clipEntry.sha256) throw new Error(`${clip} does not match the lock`);
    const { log } = JSON.parse(await readFile(join(raw, clip, 'actions.json'), 'utf8'));
    const t0 = log.find(e => e.action === 'start').t;
    const hold = log.find(e => e.action === 'hold' && e.detail.includes(posterHold));
    const at = (hold.t - t0 + Math.min(+/^(\d+) ms/.exec(hold.detail)[1] / 2, 900) / 1000).toFixed(2);
    const clipFile = join(root, 'final', `${clip}.mp4`), posterFile = join(root, 'final', `${clip}-poster.jpg`);
    await writeFile(clipFile, clipBytes);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', at, '-i', clipFile, '-frames:v', '1', '-q:v', '2', posterFile]);
    const poster = await readFile(posterFile);
    const pm = await sharp(poster).metadata();
    console.log(clip, 'poster at', at, 's');
    await put(`${clip}-poster`, 'jpg', poster, { width: pm.width, height: pm.height });
  }
}

const zip = zipSync(files, { level: 0, mtime: new Date('2026-12-15T00:00:00Z') });
await writeFile(join(root, newName), zip);
lock.archives.stage10 = { name: newName, sha256: sha(zip) };
lock.assets = Object.fromEntries(Object.entries(lock.assets).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(lockPath, JSON.stringify(lock, null, 2) + '\n');
console.log(newName, zip.length, sha(zip));
