// Stage 10.4.1: the frozen media set. The 24 MP4s and the stills are the Stage 10 files byte for byte;
// only the 24 posters (posters.mjs) and the Agent Ops Home cover (ao-cover-variants.mjs, variant B) are new.
// Unused Stage 10 members (the line 19 still, the queue cover) leave the archive and the lock.
// Usage: node scripts/stage-10-4-1/deliver.mjs
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { zipSync } from 'fflate';

const s10 = 'D:/Claude-private/Stage-10-evidence/final';
const root = 'D:/Claude-private/Stage-10-4-1-evidence';
const final = join(root, 'final');
const media = '.tmp/portfolio-media';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const dropped = id => /^pp-line19-|^ao-cover-/.test(id);

await rm(final, { recursive: true, force: true });
await mkdir(final, { recursive: true });
const manifest = JSON.parse(await readFile('D:/Claude-private/Stage-10-evidence/final-manifest.json', 'utf8'));
const assets = {};
for (const [id, a] of Object.entries(manifest)) {
  if (dropped(id)) continue;
  const from = id.endsWith('-poster') ? join(root, 'posters', a.file) : join(s10, a.file);
  await copyFile(from, join(final, a.file));
  assets[id] = { ...a };
}
// New cover: variant B, webp at the same quality as the Stage 10 stills.
for (const locale of ['en', 'ru']) {
  for (const [id, src] of [[`ao-cover-run-${locale}`, `B-run-${locale}.png`], [`ao-cover-run-${locale}-mobile`, `B-run-${locale}-mobile.png`]]) {
    const file = `${id}.webp`;
    await sharp(join(root, 'cover-variants', src)).webp({ quality: 92, smartSubsample: true, effort: 6 }).toFile(join(final, file));
    const m = await sharp(join(final, file)).metadata();
    assets[id] = { file, width: m.width, height: m.height };
  }
}
const files = {};
for (const a of Object.values(assets)) files[`stage10/${a.file}`] = await readFile(join(final, a.file));
const zip = zipSync(files, { level: 0, mtime: new Date('2026-12-03T00:00:00Z') });
await writeFile(join(root, 'STAGE-10-4-1-MEDIA.zip'), zip);

const lockPath = 'src/data/portfolio-media.json';
const lock = JSON.parse(await readFile(lockPath, 'utf8'));
lock.archives.stage10 = { name: 'STAGE-10-4-1-MEDIA.zip', sha256: sha(zip) };
for (const id of Object.keys(lock.assets)) if (lock.assets[id].archive === 'stage10') delete lock.assets[id];
await rm(media, { recursive: true, force: true });
await mkdir(media, { recursive: true });
for (const [id, a] of Object.entries(assets).sort()) {
  const bytes = files[`stage10/${a.file}`];
  lock.assets[`s10-${id}`] = { archive: 'stage10', member: `stage10/${a.file}`, sha256: sha(bytes), width: a.width, height: a.height, ...(a.seconds ? { seconds: a.seconds } : {}) };
  await writeFile(join(media, `s10-${id}${a.file.slice(a.file.lastIndexOf('.'))}`), bytes);
}
await writeFile(lockPath, JSON.stringify(lock, null, 2) + '\n');
await writeFile(join(root, 'final-manifest.json'), JSON.stringify(assets, null, 2) + '\n');
console.log('assets', Object.keys(assets).length, 'zip', zip.length, sha(zip));
