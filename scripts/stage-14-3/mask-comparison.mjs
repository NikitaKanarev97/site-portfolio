// Stage 14.3 (task 3): blank the in-product notice under "Document" in the Learn before/after comparison
// ("A named prototype completion document, not a DSSL qualification" / "Demo document on passing. No DSSL
// qualification."). CONTENT-RULES keep such status notes out of published images. A crop would remove the Start
// button the comparison is about, and the "before" build cannot be reshot, so the notice lines are filled with the
// card's own background: the same result as visibility:hidden, the layout and the measured heights (451 / 365 px)
// stay as captured. The "after" rectangles come from the frozen runtime (scripts/stage-14-3/learn-program.mjs).
// Usage: node scripts/stage-14-3/mask-comparison.mjs   (rewrites public/media/case-learn-8b/project-*-390.jpg and
//        the matching MEDIA-MANIFEST entries; the originals are kept in D:/Claude-private/Stage-14-3-cross/comparison)
import { createHash } from 'node:crypto';
import { constants } from 'node:fs';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const keep = 'D:/Claude-private/Stage-14-3-cross/comparison';
const manifestPath = 'audit/stage-8b-learn-case-closure/MEDIA-MANIFEST.json';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
// Boxes in CSS px (the frames are 1× captures at 390 × 844): only the notice lines, never the title above
// or the divider below.
const boxes = {
  'project-before-en-390': { x: 28, y: 697, w: 338, h: 46 },
  'project-before-ru-390': { x: 28, y: 697, w: 338, h: 46 },
  'project-after-en-390': { x: 108, y: 597, w: 251, h: 46 },
  'project-after-ru-390': { x: 99, y: 597, w: 260, h: 46 },
};

await mkdir(keep, { recursive: true });
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
for (const [name, box] of Object.entries(boxes)) {
  const file = `public/media/case-learn-8b/${name}.jpg`;
  const original = `${keep}/${name}.original.jpg`;
  // Keep the first original; a rerun reads it, never the masked file.
  await copyFile(file, original, constants.COPYFILE_EXCL).catch(() => {});
  const { data, info } = await sharp(original).raw().toBuffer({ resolveWithObject: true });
  const at = (x, y) => (y * info.width + x) * info.channels;
  // Background: the median of the box border.
  const border = [];
  for (let x = box.x; x < box.x + box.w; x++) border.push(at(x, box.y), at(x, box.y + box.h - 1));
  const bg = [0, 1, 2].map(k => border.map(i => data[i + k]).sort((a, b) => a - b)[border.length >> 1]);
  let ink = 0;
  for (let y = box.y; y < box.y + box.h; y++) for (let x = box.x; x < box.x + box.w; x++) {
    const i = at(x, y);
    if (Math.max(...[0, 1, 2].map(k => Math.abs(data[i + k] - bg[k]))) > 24) ink++;
    for (let k = 0; k < 3; k++) data[i + k] = bg[k];
  }
  const bytes = await sharp(data, { raw: info }).jpeg({ quality: 92, mozjpeg: true }).toBuffer();
  await writeFile(file, bytes);
  const entry = manifest.assets.find(a => a.destinationPath === file);
  entry.bytes = bytes.length;
  entry.sha256 = sha(bytes);
  entry.stage143 = 'In-product notice under "Document" blanked with the card background (CONTENT-RULES); layout unchanged.';
  console.log(name, 'bg', bg.join(','), 'ink px', ink, bytes.length);
}
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
