// Stage 10: final clips, posters from the same final files, 2× stills → private delivery folder + ZIP + lock entries.
// Usage: node scripts/stage-10/deliver-media.mjs
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, readdir, writeFile, copyFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { zipSync } from 'fflate';
import { deliver } from './recorder.mjs';

const evidence = 'D:/Claude-private/Stage-10-evidence';
const final = join(evidence, 'final');
const media = '.tmp/portfolio-media';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const probe = file => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,nb_frames,r_frame_rate:format=duration', '-of', 'json', file]).toString());

// Poster moments: the beat that proves the scenario (from each take's own action log).
const posterRule = {
  'pp-catalog': log => at(log, 'end') - 0.6,
  'pp-resolution': log => at(log, 'apply to line 19') - 0.15,
  // Product Details with three units and the line total, just before Add (B05: quantity, price and total together).
  'pp-purchase': log => at(log, 'add to cart') - 0.5,
  'ao-source': log => at(log, 'end') - 0.6,
  'ao-verdict': log => at(log, 'end') - 0.6,
  'learn-complete': log => at(log, 'end') - 0.6,
};
function at(log, what) {
  const hit = log.find(entry => entry.action === what || entry.detail === what);
  if (!hit) throw new Error(`no ${what} in log`);
  // Log times count from the recorder start; the raw video starts with the first frame at the 'start' mark.
  return hit.t - log.find(entry => entry.action === 'start').t;
}

await rm(final, { recursive: true, force: true });
await mkdir(final, { recursive: true });
const assets = {};
for (const group of ['pp', 'ao', 'learn']) {
  const root = join(evidence, 'video', group, 'raw');
  for (const name of (await readdir(root)).sort()) {
    const raw = join(root, name, `${name}-raw.mp4`);
    if (!existsSync(raw)) continue;
    const { log } = JSON.parse(await readFile(join(root, name, 'actions.json'), 'utf8'));
    const rule = posterRule[name.split('-').slice(0, 2).join('-')];
    const out = join(final, `${name}.mp4`);
    const poster = join(final, `${name}-poster.jpg`);
    deliver({ rawMp4: raw, out, start: 0, posterAt: rule(log).toFixed(2), posterOut: poster });
    const info = probe(out);
    const [stream] = info.streams;
    assets[name] = { file: `${name}.mp4`, width: stream.width, height: stream.height, seconds: +(+info.format.duration).toFixed(2) };
    const pm = await sharp(poster).metadata();
    assets[`${name}-poster`] = { file: `${name}-poster.jpg`, width: pm.width, height: pm.height };
    console.log(name, `${stream.width}×${stream.height}`, assets[name].seconds, 's');
  }
}
for (const file of (await readdir(join(evidence, 'stills'))).filter(f => f.endsWith('.png')).sort()) {
  const id = file.replace(/\.png$/, '');
  const out = join(final, `${id}.webp`);
  await sharp(join(evidence, 'stills', file)).webp({ quality: 92, smartSubsample: true, effort: 6 }).toFile(out);
  const m = await sharp(out).metadata();
  assets[id] = { file: `${id}.webp`, width: m.width, height: m.height };
}

// Private archive for the bootstrap, then the lock entries. CSS sizes: stills and posters are 2× (posters 1.5× desktop).
const files = {};
for (const [, a] of Object.entries(assets)) files[`stage10/${a.file}`] = await readFile(join(final, a.file));
const zip = zipSync(files, { level: 0, mtime: new Date('2026-12-02T00:00:00Z') });
const zipPath = join(evidence, 'STAGE-10-MEDIA.zip');
await writeFile(zipPath, zip);
const lockPath = 'src/data/portfolio-media.json';
const lock = JSON.parse(await readFile(lockPath, 'utf8'));
lock.archives.stage10 = { name: 'STAGE-10-MEDIA.zip', sha256: sha(zip) };
for (const id of Object.keys(lock.assets)) if (lock.assets[id].archive === 'stage10') delete lock.assets[id];
for (const [id, a] of Object.entries(assets)) {
  const bytes = files[`stage10/${a.file}`];
  lock.assets[`s10-${id}`] = { archive: 'stage10', member: `stage10/${a.file}`, sha256: sha(bytes), width: a.width, height: a.height, ...(a.seconds ? { seconds: a.seconds } : {}) };
  await mkdir(media, { recursive: true });
  await copyFile(join(final, a.file), join(media, `s10-${id}${a.file.slice(a.file.lastIndexOf('.'))}`));
}
await writeFile(lockPath, JSON.stringify(lock, null, 2) + '\n');
await writeFile(join(evidence, 'final-manifest.json'), JSON.stringify(assets, null, 2));
console.log('assets', Object.keys(assets).length, 'zip', zip.length, sha(zip));
