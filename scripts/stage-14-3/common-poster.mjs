// Stage 14.3 (B7, CW06): the Common desktop poster cut "Branding / Digital" at the bottom edge (frame 0 s).
// The new poster is the 0.6 s frame of the same MP4 (poster rule 10.4.1, the clip bytes stay): the hero images
// above and "What we do · 01 Branding · 02 Digital · 03 Technology" whole, no text crossing an edge.
// Usage: node scripts/stage-14-3/common-poster.mjs
import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const at = 0.6;
const dir = 'public/media/creative-work';
const tmp = 'D:/Claude-private/Stage-14-3-cross/common-desktop-0.6.png';
execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(at), '-i', `${dir}/common-desktop.mp4`, '-frames:v', '1', tmp]);
const bytes = await sharp(tmp).resize(960, 600).webp({ quality: 86, effort: 6 }).toBuffer();
await writeFile(`${dir}/common-desktop.webp`, bytes);
const path = 'src/data/creative-work-media.json';
const media = JSON.parse(await readFile(path, 'utf8'));
media.common.poster.frameSeconds = at;
await writeFile(path, JSON.stringify(media, null, 2) + '\n');
console.log('common-desktop.webp', bytes.length, 'frame', at);
