// Stage 14.5: reshoot two stills in the same frozen runtimes as Stage 10 and 14.2, at 2×, cut on DOM boundaries.
//  P1-1 · Partner Portal cover (pp-cover-<locale>-desktop): the catalog after the 4 MP filter, before Add.
//    The Stage 10 cover was taken after Add; the 110 px Order column then breaks "In cart: 2 · Undo" over three
//    lines in Russian at every viewport width (measured at 1280, 1360 and 1440). The cover's alt never mentioned the
//    cart, and the catalog clip in chapter 3 still shows the Add. Crop rule unchanged from scripts/stage-10/stills.mjs.
//  P2-5 · Learn assessment result (learn-result-<locale>-<device>): the same acceptance fixture, but three of the
//    twenty answers wrong (17 of 20, threshold 16), so the frame shows a pass that sits against the threshold rather
//    than a perfect score. The product computes nothing else from them; the data stays synthetic.
// Usage: (cd D:/Claude-private/Stage-10-runtime/pp-9d031b4 && npx vite --mode live-review --port 5489)
//        (cd D:/Claude-private/Stage-10-runtime/learn-e31fb26 && npx vite --port 4388)
//        node scripts/stage-14-5/stills.mjs   → D:/Claude-private/Stage-14-5-review-fixes/stills
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const require = createRequire(path.resolve(process.env.PLAYWRIGHT_REPO ?? 'D:/Claude-projects/b2b-dssl', 'package.json'));
const { chromium } = require('playwright');
const PP = 'http://127.0.0.1:5489/b2b/live-review';
const LEARN = process.env.LEARN_BASE ?? 'http://127.0.0.1:4388';
const runtime = 'D:/Claude-private/Stage-10-runtime/learn-e31fb26';
const out = 'D:/Claude-private/Stage-14-5-review-fixes/stills';
const attemptId = '35ca2928-5cf8-4599-9509-49d63c89229d';
const fixture = JSON.parse(await readFile(path.join(runtime, 'audit/product-polish/evidence/07/state-marina-final.json'), 'utf8'));
const wrongAt = [4, 11, 17];

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ args: ['--hide-scrollbars', '--force-color-profile=srgb'] });
const manifest = [];

async function save(page, id, clip, extra = {}) {
  const file = `${out}/${id}.png`;
  await page.screenshot({ path: file, clip, fullPage: true, animations: 'disabled' });
  const meta = await sharp(file).metadata();
  manifest.push({ id, url: page.url(), clipCss: clip, pixels: [meta.width, meta.height], ...extra });
  console.log(id, `${meta.width}×${meta.height}`);
}

for (const locale of ['en', 'ru']) {
  // P1-1 · Partner Portal cover.
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(`${PP}${locale === 'ru' ? '/ru' : ''}/specification-record/catalog?category=ip-cameras&sort=availability&resolution=4-mp`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(1270, 790);
    await page.waitForTimeout(500);
    const cut = await page.evaluate(() => {
      const rows = [...document.querySelectorAll('[data-slot="product-row-name"]')].map(e => (e.closest('tr,[role=row],li,[data-slot$="row"]') ?? e.parentElement).getBoundingClientRect().bottom + scrollY);
      const side = [...document.querySelectorAll('main aside *, main nav *, main [data-slot*="filter"] *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && r.height < 60 && r.right < 300; }).map(e => { const r = e.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY]; });
      const clear = y => !side.some(([t, b]) => t < y - 1 && b > y + 1);
      for (const base of rows.slice(2).reverse()) for (let d = 0; d <= 40; d += 2) if (clear(base + d)) return base + d;
      return rows.at(-1) + 16;
    });
    await save(page, `pp-cover-${locale}-desktop`, { x: 0, y: 0, width: 1280, height: Math.round(cut) });
    await context.close();
  }
  // P2-5 · Learn assessment result, desktop and mobile.
  for (const [device, [width, height]] of [['desktop', [1440, 900]], ['mobile', [390, 844]]]) {
    const touch = device === 'mobile';
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, hasTouch: touch, isMobile: touch,
      locale: locale === 'ru' ? 'ru-RU' : 'en-US', timezoneId: 'Europe/Moscow', reducedMotion: 'reduce' });
    const state = structuredClone(fixture);
    state.toasts = [];
    const attempt = state.attempts.proekt.find(a => a.id === attemptId);
    for (const i of wrongAt) {
      const q = attempt.questions[i];
      attempt.answers[i] = (q.correct + 1) % q.options.length;
    }
    attempt.correct = attempt.answers.filter((a, i) => a === attempt.questions[i].correct).length;
    attempt.wrong = attempt.answers.filter((a, i) => a !== null && a !== attempt.questions[i].correct).length;
    if (attempt.correct !== 17 || !attempt.passed) throw new Error(`unexpected attempt: ${attempt.correct}, passed ${attempt.passed}`);
    await context.addInitScript(s => {
      sessionStorage.setItem('learn-prototype-v1', JSON.stringify(s));
      sessionStorage.setItem('learn-account-v2:' + encodeURIComponent(s.session.identifier), JSON.stringify(s));
    }, state);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`${LEARN}/assessment/result?attemptId=${attemptId}&lang=${locale}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.mouse.move(width - 4, 4).catch(() => {});
    await page.waitForTimeout(400);
    // Same crop as scripts/stage-14-2/learn-result.mjs: from the breadcrumbs to the top of the "Document issued" band.
    const crop = await page.evaluate(() => {
      const main = document.querySelector('main');
      const crumbs = main.querySelector('nav') ?? main.querySelector('h1');
      const leaf = re => [...main.querySelectorAll('*')].find(e => !e.children.length && re.test(e.textContent.trim()));
      const heading = leaf(/^(Document issued|Документ выдан)$/), score = leaf(/^(Your score|Ваш результат)$/);
      let card = score; while (!card.contains(heading)) card = card.parentElement;
      const band = [...card.children].find(child => child.contains(heading));
      const m = main.getBoundingClientRect(), a = crumbs.getBoundingClientRect(), b = band.getBoundingClientRect();
      let bottom = b.top;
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
    const text = await page.evaluate(() => document.querySelector('main').innerText.slice(0, 400));
    await save(page, `learn-result-${locale}-${device}`, clip, { errors, text });
    await context.close();
  }
}
await browser.close();
await writeFile(`${out}/stills-manifest.json`, JSON.stringify(manifest, null, 2));
