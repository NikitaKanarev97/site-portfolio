// Stage 10.4.1 (C01): new posters from the SAME final MP4s (no re-encode). Each poster is the middle of a
// recorded hold whose label says what the frame proves; the clip files keep their Stage 10 bytes.
// Usage: node scripts/stage-10-4-1/posters.mjs   → D:/Claude-private/Stage-10-4-1-evidence/posters/*.jpg + posters.json
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const stage10 = 'D:/Claude-private/Stage-10-evidence';
const out = 'D:/Claude-private/Stage-10-4-1-evidence/posters';

// Scene → the hold to show. Chosen so a poster never repeats a still on the same page (C03) and starts at a
// whole block of the product (C01), not mid-scroll.
const hold = {
  'pp-catalog': 'context: IP cameras',            // before the filter: 8 products; the cover above shows the result
  'pp-resolution': 'checked candidate before Apply', // the decision itself; the chapter keeps this one medium (C03)
  'pp-purchase': 'line total for three',           // quantity, price and total together (B05)
  'ao-source': 'run detail: commitment and finding', // the promise and the finding, top of Run Detail
  'ao-verdict': 'pending: Undo available',         // the decision the chapter argues for: Undo in place
  'learn-complete': 'unit 04, program 3/6',        // next unit opened, counter 3/6; the program still shows 2/6
};

await mkdir(out, { recursive: true });
const result = {};
for (const group of ['pp', 'ao', 'learn']) {
  const root = join(stage10, 'video', group, 'raw');
  for (const name of (await readdir(root)).sort()) {
    const scene = name.split('-').slice(0, 2).join('-');
    const { log } = JSON.parse(await readFile(join(root, name, 'actions.json'), 'utf8'));
    const t0 = log.find(e => e.action === 'start').t;
    const entry = log.find(e => typeof e.detail === 'string' && e.detail.includes(hold[scene]) || typeof e.action === 'string' && e.action.includes(hold[scene]));
    if (!entry) throw new Error(`${name}: no hold "${hold[scene]}"`);
    const label = entry.detail ?? entry.action;
    const ms = +(/^(\d+) ms/.exec(label)?.[1] ?? 1000);
    const at = +(entry.t - t0 + Math.min(ms / 2, 900) / 1000).toFixed(2);
    const clip = join(stage10, 'final', `${name}.mp4`);
    const file = join(out, `${name}-poster.jpg`);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(at), '-i', clip, '-frames:v', '1', '-q:v', '2', file]);
    result[name] = { at, hold: label, clip: `${name}.mp4` };
    console.log(name, at, label);
  }
}
await writeFile(join(out, 'posters.json'), JSON.stringify(result, null, 2) + '\n');
