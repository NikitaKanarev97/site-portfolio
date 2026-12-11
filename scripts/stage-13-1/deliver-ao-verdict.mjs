// Stage 13.1: replace the four Agent Ops verdict takes (en/ru × desktop/mobile) in the Stage 10 media set.
// The old takes stopped their scroll with a line of text under the frame's top edge. New takes come from
// the same frozen product (Agent-ops-console 1f18f04) through scripts/stage-10/scenes-ao.mjs with AO_OUT set.
// Every other member of the archive keeps its bytes; the lock gets the new archive and the eight new entries.
// Usage: AO_OUT=D:/Claude-private/Stage-13-1-ao-verdict node scripts/stage-10/scenes-ao.mjs verdict all all
//        node scripts/stage-13-1/deliver-ao-verdict.mjs
//        python scripts/bootstrap-portfolio-media.py --stage10 <new zip> --bundle <new bundle>  (then pin the bundle)
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { unzipSync, zipSync } from 'fflate';
import { deliver } from '../stage-10/recorder.mjs';

const root = 'D:/Claude-private/Stage-13-1-ao-verdict';
const final = join(root, 'final');
const oldZip = 'D:/Claude-private/Stage-10-4-1-evidence/STAGE-10-4-1-MEDIA.zip';
const newName = 'STAGE-13-1-MEDIA.zip';
const media = '.tmp/portfolio-media';
const lockPath = 'src/data/portfolio-media.json';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const probe = file => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', file]).toString());

const lock = JSON.parse(await readFile(lockPath, 'utf8'));
const zipBytes = await readFile(oldZip);
if (sha(zipBytes) !== lock.archives.stage10.sha256) throw new Error('The Stage 10.4.1 archive does not match the lock.');
const files = unzipSync(zipBytes);

await mkdir(final, { recursive: true });
for (const locale of ['en', 'ru']) {
  for (const device of ['desktop', 'mobile']) {
    const name = `ao-verdict-${locale}-${device}`;
    const raw = join(root, 'raw', name);
    const { log } = JSON.parse(await readFile(join(raw, 'actions.json'), 'utf8'));
    // Poster rule of Stage 10.4.1 (posters.mjs): the middle of the 'pending: Undo available' hold, capped at 0.9 s.
    const t0 = log.find(e => e.action === 'start').t;
    const hold = log.find(e => e.action === 'hold' && e.detail.includes('pending: Undo available'));
    const at = (hold.t - t0 + Math.min(+/^(\d+) ms/.exec(hold.detail)[1] / 2, 900) / 1000).toFixed(2);
    const clip = join(final, `${name}.mp4`), poster = join(final, `${name}-poster.jpg`);
    deliver({ rawMp4: join(raw, `${name}-raw.mp4`), out: clip, start: 0, posterAt: at, posterOut: poster });
    const info = probe(clip);
    const pm = await sharp(poster).metadata();
    for (const [id, file, meta] of [
      [`s10-${name}`, clip, { width: info.streams[0].width, height: info.streams[0].height, seconds: +(+info.format.duration).toFixed(2) }],
      [`s10-${name}-poster`, poster, { width: pm.width, height: pm.height }],
    ]) {
      const entry = lock.assets[id];
      if (!entry) throw new Error(`${id} is not in the lock`);
      const bytes = await readFile(file);
      files[entry.member] = bytes;
      lock.assets[id] = { archive: 'stage10', member: entry.member, sha256: sha(bytes), ...meta };
      await writeFile(join(media, id + entry.member.slice(entry.member.lastIndexOf('.'))), bytes);
    }
    console.log(name, `${info.streams[0].width}×${info.streams[0].height}`, (+info.format.duration).toFixed(2), 's · poster at', at);
  }
}

const zip = zipSync(files, { level: 0, mtime: new Date('2026-12-11T00:00:00Z') });
await writeFile(join(root, newName), zip);
lock.archives.stage10 = { name: newName, sha256: sha(zip) };
await writeFile(lockPath, JSON.stringify(lock, null, 2) + '\n');
console.log(newName, zip.length, sha(zip));
