// Stage 14.2 (B3, TL09–TL10): the end of the Learn program — the assessment result, from the same frozen product
// as the other Learn stills (learn e31fb26, served on 4388 as in scripts/stage-10/stills.mjs), captured at 2×.
// The saved account state is the product's own acceptance fixture (audit/product-polish/evidence/07,
// state-marina-final.json): a verified partner who passed the System Design assessment.
// The crop ends above the "Document issued" band: its in-product notice calls the document a prototype one,
// and CONTENT-RULES keep such status notes out of published images. The text says what the band does.
// Usage: (cd <learn e31fb26> && npx vite --port 4388) ; node scripts/stage-14-2/learn-result.mjs
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const require = createRequire(path.resolve(process.env.PLAYWRIGHT_REPO ?? 'D:/Claude-projects/b2b-dssl', 'package.json'));
const { chromium } = require('playwright');
const LEARN = process.env.LEARN_BASE ?? 'http://127.0.0.1:4388';
const runtime = process.env.LEARN_RUNTIME ?? 'D:/Claude-private/Stage-10-runtime/learn-e31fb26';
const out = 'D:/Claude-private/Stage-14-2-learn-ao/stills';
const attempt = '35ca2928-5cf8-4599-9509-49d63c89229d';
const fixture = JSON.parse(await readFile(path.join(runtime, 'audit/product-polish/evidence/07/state-marina-final.json'), 'utf8'));

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ args: ['--hide-scrollbars', '--force-color-profile=srgb'] });
const manifest = [];
for (const locale of ['en', 'ru']) {
  for (const [device, [width, height]] of [['desktop', [1440, 900]], ['mobile', [390, 844]]]) {
    const id = `learn-result-${locale}-${device}`;
    const touch = device === 'mobile';
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, hasTouch: touch, isMobile: touch,
      locale: locale === 'ru' ? 'ru-RU' : 'en-US', timezoneId: 'Europe/Moscow', reducedMotion: 'reduce' });
    const state = structuredClone(fixture);
    state.toasts = [];
    await context.addInitScript(s => {
      sessionStorage.setItem('learn-prototype-v1', JSON.stringify(s));
      sessionStorage.setItem('learn-account-v2:' + encodeURIComponent(s.session.identifier), JSON.stringify(s));
    }, state);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`${LEARN}/assessment/result?attemptId=${attempt}&lang=${locale}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(width - 4, 4).catch(() => {});
    await page.waitForTimeout(400);
    const crop = await page.evaluate(() => {
      const main = document.querySelector('main');
      const crumbs = main.querySelector('nav') ?? main.querySelector('h1');
      const leaf = re => [...main.querySelectorAll('*')].find(e => !e.children.length && re.test(e.textContent.trim()));
      const heading = leaf(/^(Document issued|Документ выдан)$/), score = leaf(/^(Your score|Ваш результат)$/);
      // The result card holds both the score and the document band; the band is the card's child with the heading.
      let card = score; while (!card.contains(heading)) card = card.parentElement;
      const band = [...card.children].find(child => child.contains(heading));
      const m = main.getBoundingClientRect(), a = crumbs.getBoundingClientRect(), b = band.getBoundingClientRect();
      let bottom = b.top;
      // On desktop the side column stands beside the card: never cut a side card, move the cut into its gap.
      const sideCards = [...main.querySelectorAll('aside > *, aside section')].map(e => e.getBoundingClientRect())
        .filter(r => r.left > b.right - 1 && r.height);
      for (const r of sideCards) if (r.top < bottom && r.bottom > bottom) {
        const above = sideCards.filter(o => o.bottom <= r.top).map(o => o.bottom);
        bottom = above.length ? (Math.max(...above) + r.top) / 2 : r.top - 8;
      }
      const pad = 24;
      return { x: m.x, y: a.y + scrollY - pad, right: m.right, bottom: bottom + scrollY };
    });
    const clip = { x: Math.max(0, Math.round(crop.x)), y: Math.max(0, Math.round(crop.y)) };
    clip.width = Math.round(Math.min(crop.right, width) - clip.x);
    clip.height = Math.round(crop.bottom - clip.y);
    const file = `${out}/${id}.png`;
    await page.screenshot({ path: file, clip, fullPage: true, animations: 'disabled' });
    const meta = await sharp(file).metadata();
    manifest.push({ id, url: page.url(), viewport: [width, height], dpr: 2, clipCss: clip, pixels: [meta.width, meta.height], errors });
    console.log(id, `${meta.width}×${meta.height}`, errors.length ? errors : '');
    await context.close();
  }
}
await browser.close();
await writeFile(`${out}/stills-manifest.json`, JSON.stringify(manifest, null, 2));
