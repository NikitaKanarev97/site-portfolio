// Stage 13.1: the Agent Ops home cover is the Review Queue, the screen the case starts from: agent promises,
// each with its finding and the money at risk. Crops come from the 2× queue stills of the same commit
// (scripts/stage-13-2/capture-agent-ops.mjs); nothing is redrawn.
// Desktop: the queue card at the 7:3 ratio of the secondary home covers. Phone: the card from its top
// through the second run, cut on the row divider, so no row is split.
// Usage: node scripts/stage-13-1/ao-home-cover.mjs
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const dir = 'public/media/stage-13-2-ao';
const lockPath = 'src/data/agent-ops-media.json';
const lock = JSON.parse(await readFile(lockPath, 'utf8'));

// Rows of the card's inner column whose pixels are almost all the divider grey: the horizontal rules.
async function dividers(file, x0, x1) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rows = [];
  for (let y = 0; y < info.height; y++) {
    let hits = 0;
    for (let x = x0; x < x1; x++) {
      const i = (y * info.width + x) * 3;
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      if (r > 200 && r < 240 && Math.abs(r - g) < 8 && Math.abs(g - b) < 10) hits++;
    }
    if (hits > (x1 - x0) * 0.9 && rows.at(-1) !== y - 1) rows.push(y);
  }
  return rows;
}

for (const locale of ['en', 'ru']) {
  // Desktop: the queue card spans x 353–2527 of the 2880 still. The 7:3 frame ends on the rule under the
  // fourth run (the last rule but one: the card's bottom border follows the footer line), so it opens on
  // a strip of field above the card and cuts no text.
  const desktop = `${dir}/ao-queue-${locale}-desktop.webp`;
  const left = 353, width = 2174, height = Math.round(width * 3 / 7);
  const top = (await dividers(desktop, 420, 2460)).at(-2) + 2 - height;
  const outD = `${dir}/ao-home-cover-${locale}-desktop.webp`;
  await sharp(desktop).extract({ left, top, width, height }).resize(1248).webp({ quality: 92, smartSubsample: true, effort: 6 }).toFile(outD);

  // Phone: from 24 px of field above the card to the divider after the second run.
  const mobile = `${dir}/ao-queue-${locale}-mobile.webp`;
  const rules = await dividers(mobile, 60, 720);
  // The first rule is the app bar's bottom edge (y 112); the card's top border follows it.
  const cardTop = rules[1];
  // Rules below the card top: after the title, after the meta row, after run 1, after run 2.
  const end = rules.filter(y => y > cardTop)[3];
  if (!cardTop || !end) throw new Error(`${locale}: queue dividers not found (${rules.join(', ')})`);
  const mTop = cardTop - 24;
  const outM = `${dir}/ao-home-cover-${locale}-mobile.webp`;
  await sharp(mobile).extract({ left: 0, top: mTop, width: 780, height: end + 2 - mTop }).webp({ quality: 92, smartSubsample: true, effort: 6 }).toFile(outM);

  for (const [key, out] of [[`ao-home-cover-${locale}-desktop`, outD], [`ao-home-cover-${locale}-mobile`, outM]]) {
    const m = await sharp(out).metadata();
    lock[key] = { src: '/' + out.replace(/^public\//, ''), width: m.width, height: m.height };
    console.log(key, `${m.width}×${m.height}`);
  }
  console.log(locale, 'mobile dividers', rules.join(', '));
}
await writeFile(lockPath, JSON.stringify(lock, null, 2) + '\n');
