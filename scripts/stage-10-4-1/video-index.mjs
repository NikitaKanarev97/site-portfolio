// Stage 10.4.1: local review playlist for the 24 final recordings (private folder, never published).
// Native controls, 1× by default, no autoplay; one clip at a time with Previous/Next.
// Usage: node scripts/stage-10-4-1/video-index.mjs → D:/Claude-private/Stage-10-4-1-evidence/VIDEO-REVIEW-INDEX.html
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root = 'D:/Claude-private/Stage-10-4-1-evidence';
const manifest = JSON.parse(await readFile(`${root}/final-manifest.json`, 'utf8'));
const scenes = [
  ['pp-catalog', 'Partner Portal · Catalog', 'IP cameras, 8 products → 4 MP filter → 5 of 8, chip → +1 → 2 → Add to cart → toast, “In cart: 2”, Undo'],
  ['pp-resolution', 'Partner Portal · Specification resolution', 'Parse result 3 exact / 1 ambiguous → review line 19 → Choose → two recorders → read Detection → select KX-7608NXI-K2 → Apply → 4 of 4 confirmed → Continue to cart → four lines and subtotal'],
  ['pp-purchase', 'Partner Portal · Product Details → Cart', 'Filtered catalog → open camera → +1, +1 → total for three → Add to cart → button becomes the way to the cart → Cart: three units, same total'],
  ['ao-source', 'Agent Ops · From queue to source', 'Queue with two commitments → open run 09:20 → go to the 09:20 turn (scroll + highlight) → open KB-118 from the reply → excerpt: verification required, no five-day guarantee'],
  ['ao-verdict', 'Agent Ops · Verdict with Undo', 'Run detail → scroll to form → Risky → type rationale → Submit → pending with Undo → Undo → draft restored with the same choice and text'],
  ['learn-complete', 'TRASSIR Learn · Complete a step', 'Unit 03, program 2/6 → scroll to end → Complete and continue → unit 04, 3/6 → Leave learning path → dialog → Back to path → program 3/6, current step 04'],
];
const clips = [];
for (const [scene, title, expected] of scenes) for (const locale of ['en', 'ru']) for (const device of ['desktop', 'mobile']) {
  const id = `${scene}-${locale}-${device}`;
  const a = manifest[id];
  const bytes = await readFile(`${root}/final/${a.file}`);
  clips.push({ id, scene, title, expected, locale, device, file: `final/${a.file}`, seconds: a.seconds, sha: createHash('sha256').update(bytes).digest('hex').slice(0, 16), poster: `final/${id}-poster.jpg` });
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Stage 10.4.1 · Video review (local, private)</title>
<style>
  body { font: 15px/1.45 system-ui, sans-serif; margin: 0; display: grid; grid-template-columns: 340px 1fr; min-height: 100vh; color: #1b1b1b; }
  nav { border-right: 1px solid #ddd; overflow: auto; max-height: 100vh; padding: 12px; }
  nav h2 { font-size: 13px; margin: 16px 0 4px; color: #555; }
  nav button { display: flex; justify-content: space-between; width: 100%; text-align: left; padding: 8px 10px; border: 0; background: none; border-radius: 6px; cursor: pointer; font: inherit; min-height: 40px; }
  nav button[aria-current="true"] { background: #e8eefc; font-weight: 600; }
  nav button:focus-visible, main button:focus-visible { outline: 2px solid #1d4ed8; outline-offset: 2px; }
  main { padding: 20px 28px; }
  video { display: block; max-width: 100%; max-height: 78vh; background: #111; border-radius: 6px; }
  .bar { display: flex; gap: 8px; align-items: center; margin: 12px 0; flex-wrap: wrap; }
  .bar button { min-height: 40px; padding: 0 14px; border: 1px solid #bbb; border-radius: 6px; background: #fff; font: inherit; cursor: pointer; }
  .meta { color: #555; font-size: 13px; }
  @media (max-width: 800px) { body { grid-template-columns: 1fr; } nav { max-height: 40vh; border-right: 0; border-bottom: 1px solid #ddd; } }
</style></head><body>
<nav aria-label="Clips">
  <p class="meta">24 clips · 6 scenarios · EN/RU · desktop/phone. Plays at 1× with native controls; nothing starts on its own. Fill in VIDEO-REVIEW-CHECKLIST.md per clip.</p>
  ${scenes.map(([scene, title]) => `<h2>${esc(title)}</h2>` + clips.filter(c => c.scene === scene).map(c => `<button type="button" data-i="${clips.indexOf(c)}"><span>${c.locale.toUpperCase()} · ${c.device}</span><span>${Math.floor(c.seconds / 60)}:${String(Math.round(c.seconds % 60)).padStart(2, '0')}</span></button>`).join('')).join('\n  ')}
</nav>
<main>
  <h1 id="title" style="font-size:20px;margin:0 0 4px"></h1>
  <p class="meta" id="meta"></p>
  <p><strong>Expected:</strong> <span id="expected"></span></p>
  <video id="v" controls preload="metadata" playsinline></video>
  <div class="bar">
    <button type="button" id="prev">← Previous</button>
    <button type="button" id="next">Next →</button>
    <span class="meta" id="rate"></span>
  </div>
</main>
<script>
const clips = ${JSON.stringify(clips)};
const v = document.getElementById('v');
let i = 0;
function show(n) {
  i = (n + clips.length) % clips.length; const c = clips[i];
  v.pause(); v.src = c.file; v.poster = c.poster; v.playbackRate = 1; v.defaultPlaybackRate = 1; v.load();
  document.getElementById('title').textContent = c.title + ' · ' + c.locale.toUpperCase() + ' · ' + c.device;
  document.getElementById('meta').textContent = c.file + ' · ' + c.seconds + ' s · sha256 ' + c.sha + '…';
  document.getElementById('expected').textContent = c.expected;
  document.querySelectorAll('nav button').forEach(b => b.setAttribute('aria-current', String(+b.dataset.i === i)));
}
document.querySelectorAll('nav button').forEach(b => b.addEventListener('click', () => show(+b.dataset.i)));
document.getElementById('prev').onclick = () => show(i - 1);
document.getElementById('next').onclick = () => show(i + 1);
v.addEventListener('ratechange', () => { document.getElementById('rate').textContent = 'Speed ' + v.playbackRate + '×'; });
show(0);
</script></body></html>
`;
await writeFile(`${root}/VIDEO-REVIEW-INDEX.html`, html);
await writeFile(`${root}/video-review-clips.json`, JSON.stringify(clips, null, 2));
console.log('clips', clips.length, 'total s', clips.reduce((s, c) => s + c.seconds, 0).toFixed(2));
