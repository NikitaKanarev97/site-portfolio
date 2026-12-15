// Stage 14.3 (task 3): the Learn program stills without the in-product notice under "Document"
// ("Demo document on passing. No DSSL qualification."). CONTENT-RULES keep such status notes out of published
// images. A crop above the notice would cut the progress card and the curriculum (step 03 is below it), so the
// frame is reshot the Stage 10 way: same frozen product (learn e31fb26 on 4388), same login and the same path to
// 2/6 with step 03 current (scripts/stage-10/stills.mjs, job learn-program), same crop rule, 2×.
// The only change: the notice line gets visibility:hidden, so the layout and every other pixel stay as shipped.
// Usage: (cd <learn e31fb26> && npx vite --port 4388) ; node scripts/stage-14-3/learn-program.mjs
// Then also returns the note rectangle of the guest System Design overview at 390 (the "after" comparison frame).
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const require = createRequire(path.resolve(process.env.PLAYWRIGHT_REPO ?? 'D:/Claude-projects/b2b-dssl', 'package.json'));
const { chromium } = require('playwright');
const LEARN = process.env.LEARN_BASE ?? 'http://127.0.0.1:4388';
const out = 'D:/Claude-private/Stage-14-3-cross/stills';
const T = (locale, en, ru) => (locale === 'ru' ? ru : en);
const notice = /No DSSL qualification|not a DSSL qualification|без квалификации DSSL|не квалификация DSSL/;

async function learnLogin(page, locale, returnTo) {
  await page.goto(`${LEARN}/login?returnTo=${encodeURIComponent(returnTo)}&lang=${locale}`, { waitUntil: 'load' });
  await page.locator('main form input').fill('marina.k@integrator-nw.ru');
  await page.locator('main form button[type=submit]').click();
  await page.getByRole('radiogroup').waitFor();
  await page.locator('main form button[type=submit]').click();
  await page.locator('main form input[inputmode=numeric]').fill('123456');
  await page.locator('main form button[type=submit]').click();
  await page.waitForURL(u => u.pathname === returnTo);
}

// Hide the leaf that carries the notice; report what was hidden.
const hideNotice = page => page.evaluate(source => {
  const re = new RegExp(source);
  const leaves = [...document.querySelectorAll('main *')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && re.test(n.textContent)));
  for (const el of leaves) el.style.visibility = 'hidden';
  return leaves.map(el => { const r = el.getBoundingClientRect(); return { text: el.textContent.trim(), x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height }; });
}, notice.source);

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ args: ['--hide-scrollbars', '--force-color-profile=srgb'] });
const manifest = [];
for (const locale of ['en', 'ru']) {
  for (const [device, viewport] of [['desktop', [1440, 900]], ['mobile', [390, 844]]]) {
    const id = `learn-program-${locale}-${device}`;
    const touch = device === 'mobile';
    const context = await browser.newContext({ viewport: { width: viewport[0], height: viewport[1] }, deviceScaleFactor: 2, hasTouch: touch, isMobile: touch,
      locale: locale === 'ru' ? 'ru-RU' : 'en-US', timezoneId: 'Europe/Moscow', reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await learnLogin(page, locale, '/trajectory/otkazy');
    await page.locator('[role=status] button').click();
    await page.locator('main aside button').first().click();
    const complete = page.getByRole('button', { name: T(locale, 'Complete and continue', 'Завершить и далее'), exact: true });
    for (const index of [0, 1]) { await page.waitForURL(u => u.pathname === `/player/otkazy/${index}`); await complete.click(); }
    await page.waitForURL(u => u.pathname === '/player/otkazy/2');
    await page.getByRole('button', { name: T(locale, 'Leave learning path', 'Выйти из программы'), exact: true }).click();
    await page.getByRole('dialog').getByRole('button', { name: T(locale, 'Back to path', 'К программе'), exact: true }).click();
    await page.waitForURL(u => u.pathname === '/trajectory/otkazy');
    await page.waitForTimeout(400);
    await page.mouse.move(viewport[0] - 4, 4).catch(() => {});
    const hidden = await hideNotice(page);
    if (hidden.length !== 1) throw new Error(`${id}: expected one notice, found ${hidden.length}`);
    const crop = await page.evaluate(() => {
      const main = document.querySelector('main');
      const heading = [...main.querySelectorAll('h2,h3')].find(h => /Path curriculum|Состав программы/.test(h.textContent));
      let list = heading; while (list.parentElement && list.parentElement.getBoundingClientRect().height < list.getBoundingClientRect().height + 900 && !list.parentElement.matches('main')) { list = list.parentElement; if (list.querySelectorAll('a,button').length > 5) break; }
      const top = (main.querySelector('nav') ?? main.querySelector('h1')).getBoundingClientRect();
      const m = main.getBoundingClientRect(), l = list.getBoundingClientRect();
      const aside = main.querySelector('aside')?.getBoundingClientRect();
      return { x: m.x, y: top.y + scrollY - 20, right: m.right, bottom: Math.max(l.bottom, aside && aside.x > l.x ? aside.bottom : 0) + scrollY + 24 };
    });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const clip = { x: Math.max(0, Math.round(crop.x)), y: Math.max(0, Math.round(crop.y)) };
    clip.width = Math.round(Math.min(crop.right, viewport[0]) - clip.x);
    clip.height = Math.round(crop.bottom - clip.y);
    const file = `${out}/${id}.png`;
    await page.screenshot({ path: file, clip, fullPage: true, animations: 'disabled' });
    const meta = await sharp(file).metadata();
    manifest.push({ id, url: page.url(), viewport, dpr: 2, clipCss: clip, pixels: [meta.width, meta.height], hidden: hidden.map(h => h.text), errors });
    console.log(id, `${meta.width}×${meta.height}`, hidden.map(h => h.text), errors);
    await context.close();
  }
  // The "after" comparison frame: guest System Design overview at 390 × 844, 1× (Stage 8A capture).
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true,
    locale: locale === 'ru' ? 'ru-RU' : 'en-US', timezoneId: 'Europe/Moscow', reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(`${LEARN}/trajectory/proekt?lang=${locale}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const rect = await hideNotice(page);
  manifest.push({ id: `project-after-${locale}-390`, noticeRect: rect });
  console.log('project-after', locale, JSON.stringify(rect));
  await context.close();
}
await browser.close();
await writeFile(`${out}/stills-manifest.json`, JSON.stringify(manifest, null, 2));
