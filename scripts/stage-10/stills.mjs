// Stage 10: 2× stills of the same product runtimes as the recordings, cut on logical DOM boundaries.
// Each crop is computed from element rectangles (never a fixed height), so no frame ends inside a line of text.
// Usage: node scripts/stage-10/stills.mjs [filter]
import { chromium } from 'file:///D:/Claude-projects/Agent-ops-console-g71/node_modules/playwright/index.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const PP = 'http://127.0.0.1:5489/b2b/live-review';
const AO = 'http://127.0.0.1:5491/shift-board/';
const LEARN = 'http://127.0.0.1:4388';
const out = 'D:/Claude-private/Stage-10-evidence/stills';
const filter = process.argv[2];
const T = (locale, en, ru) => (locale === 'ru' ? ru : en);
const ppPath = (locale, p) => `${PP}${locale === 'ru' ? '/ru' : ''}/specification-record/${p}`;

// Rect helpers run in the page.
const rectOf = (page, selector, index = 0) => page.evaluate(([selector, index]) => {
  const el = [...document.querySelectorAll(selector)].filter(e => e.getBoundingClientRect().width)[index];
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height, bottom: r.bottom + scrollY, right: r.right + scrollX };
}, [selector, index]);
// Move a horizontal cut up to the nearest gap so it never crosses a line of text, a control or an image.
const safeBottom = (page, y) => page.evaluate(y => {
  const leaves = [...document.querySelectorAll('main *')].filter(e => {
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height || r.height > 120) return false;
    return ['IMG', 'INPUT', 'BUTTON', 'svg', 'LABEL'].includes(e.tagName) || [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  }).map(e => { const r = e.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY]; });
  let cut = y;
  for (let i = 0; i < 40; i++) {
    const hit = leaves.filter(([t, b]) => t < cut - 1 && b > cut + 1);
    if (!hit.length) return cut;
    cut = Math.min(...hit.map(([t]) => t)) - 6;
  }
  return cut;
}, y);
const union = rects => {
  const list = rects.filter(Boolean);
  const x = Math.min(...list.map(r => r.x)), y = Math.min(...list.map(r => r.y));
  return { x, y, right: Math.max(...list.map(r => r.right)), bottom: Math.max(...list.map(r => r.bottom)) };
};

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

const jobs = [];
for (const locale of ['en', 'ru']) {
  // Partner Portal · catalog after the 4 MP filter and Add (same state as the end of the catalog clip).
  jobs.push({ id: `pp-cover-${locale}-desktop`, viewport: [1280, 800], async run(page) {
    await page.goto(ppPath(locale, 'catalog?category=ip-cameras&sort=availability&resolution=4-mp'), { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: T(locale, 'Increase quantity', 'Увеличить количество') }).first().click();
    await page.getByRole('button', { name: T(locale, /^Add .* to cart$/, /^Добавить в корзину/) }).first().click();
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Dismiss notification|Закрыть уведомление/i }).first().click().catch(() => {});
    await page.mouse.move(1270, 790);
    await page.waitForTimeout(500);
    const rows = await page.evaluate(() => Math.max(...[...document.querySelectorAll('[data-slot="product-row-name"]')].map(e => e.closest('tr,[role=row],li,[data-slot$="row"]')?.getBoundingClientRect().bottom ?? e.getBoundingClientRect().bottom)) + scrollY);
    // Two columns on different rhythms: take the lowest row boundary (at least 3 rows) where the sidebar also has a gap.
    const cut = await page.evaluate(() => {
      const rows = [...document.querySelectorAll('[data-slot="product-row-name"]')].map(e => (e.closest('tr,[role=row],li,[data-slot$="row"]') ?? e.parentElement).getBoundingClientRect().bottom + scrollY);
      const side = [...document.querySelectorAll('main aside *, main nav *, main [data-slot*="filter"] *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && r.height < 60 && r.right < 300; }).map(e => { const r = e.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY]; });
      const clear = y => !side.some(([t, b]) => t < y - 1 && b > y + 1);
      for (const base of rows.slice(2).reverse()) for (let d = 0; d <= 40; d += 2) if (clear(base + d)) return base + d;
      return rows.at(-1) + 16;
    });
    return { x: 0, y: 0, right: 1280, bottom: cut };
  } });
  jobs.push({ id: `pp-cover-${locale}-mobile`, viewport: [390, 844], touch: true, async run(page) {
    await page.goto(ppPath(locale, 'catalog?category=ip-cameras&sort=availability&resolution=4-mp'), { waitUntil: 'networkidle' });
    // End under the second product's Add button: a whole card, and nothing of the third.
    const second = await page.evaluate(() => { const adds = [...document.querySelectorAll('button')].filter(b => b.getBoundingClientRect().width && /^(Add .* to cart|Добавить в корзину)/.test(b.getAttribute('aria-label') ?? '')); return adds[1].getBoundingClientRect().bottom + scrollY; });
    return { x: 0, y: 0, right: 390, bottom: second + 1 };
  } });
  // Partner Portal · line 19 decision with the detecting recorder selected, before Apply.
  for (const [device, viewport] of [['desktop', [1280, 800]], ['mobile', [390, 844]]]) {
    jobs.push({ id: `pp-line19-${locale}-${device}`, viewport, touch: device === 'mobile', async run(page) {
      await page.goto(ppPath(locale, 'xls-import/parse-result'), { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: /Review 1 line|Разобрать 1 строку/i }).click();
      const source = page.locator('[data-slot="resolution-row"]').filter({ hasText: 'nvr 8ch poe' });
      await source.getByRole('button').first().click();
      await page.locator('[data-slot="decision-panel"]').getByRole('radio', { name: /KX-7608NXI-K2/ }).click();
      await page.mouse.move(viewport[0] - 4, 4);
      await page.waitForTimeout(400);
      return page.evaluate(() => {
        const row = document.querySelector('[data-slot="resolution-row"]');
        const panel = document.querySelector('[data-slot="decision-panel"]');
        let card = row; while (card.parentElement && !card.contains(panel)) card = card.parentElement;
        const c = card.getBoundingClientRect(), p = panel.getBoundingClientRect();
        const head = [...card.querySelectorAll('*')].find(e => /^(Source line|Исходная строка)$/.test(e.textContent.trim()));
        const top = head ? head.closest('[role=row],tr,div').getBoundingClientRect().top : row.getBoundingClientRect().top;
        const bw = parseFloat(getComputedStyle(card).borderLeftWidth) || 0;
        // Inside the card border: our media frame supplies the only outline.
        return { x: c.x + bw, y: top + scrollY, right: c.right - bw, bottom: Math.min(c.bottom - bw, p.bottom + 12) + scrollY };
      });
    } });
  }
  // Partner Portal · one buying row: desktop table row with its header, and the narrow card (B06 composition kept).
  jobs.push({ id: `pp-row-${locale}-wide`, viewport: [1440, 900], async run(page) {
    await page.goto(ppPath(locale, 'catalog?category=ip-cameras&sort=availability'), { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const name = document.querySelector('[data-slot="product-row-name"]');
      const row = name.closest('tr,[role=row],[data-slot$="row"]') ?? name.parentElement;
      const table = row.closest('table,[role=table],[data-slot$="table"],section') ?? row.parentElement;
      const head = table.querySelector('thead,[role=rowgroup]:first-child,[data-slot$="header"]') ?? table;
      const a = head.getBoundingClientRect(), b = row.getBoundingClientRect();
      return { x: Math.min(a.x, b.x), y: a.y + scrollY, right: Math.max(a.right, b.right), bottom: b.bottom + scrollY };
    });
    return r;
  } });
  jobs.push({ id: `pp-row-${locale}-narrow`, viewport: [390, 844], touch: true, async run(page) {
    await page.goto(ppPath(locale, 'catalog?category=ip-cameras&sort=availability'), { waitUntil: 'networkidle' });
    return page.evaluate(() => {
      const name = [...document.querySelectorAll('[data-slot="product-row-name"]')].find(e => e.getBoundingClientRect().width);
      const row = name.closest('li,article,[data-slot$="row"],[role=row]') ?? name.parentElement;
      const r = row.getBoundingClientRect();
      return { x: r.x, y: r.y + scrollY, right: r.right, bottom: r.bottom + scrollY };
    });
  } });
  // Agent Ops · Home cover: the review queue card.
  jobs.push({ id: `ao-cover-${locale}`, viewport: [1280, 800], async run(page) {
    await page.goto(`${AO}?lang=${locale}&screen=queue`, { waitUntil: 'networkidle' });
    await page.mouse.move(1276, 796);
    const card = await page.evaluate(() => { const h = document.querySelector('main h1'); let c = h; while (c.parentElement && c.parentElement.getBoundingClientRect().height < 560) c = c.parentElement; const r = c.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, right: r.right, bottom: r.bottom + scrollY }; });
    const header = await page.evaluate(() => document.querySelector('header').getBoundingClientRect().bottom + scrollY);
    return { x: card.x - 40, y: Math.max(card.y - 40, header + 1), right: card.right + 40, bottom: card.bottom + 40 };
  } });
  jobs.push({ id: `ao-cover-${locale}-mobile`, viewport: [390, 844], touch: true, async run(page) {
    await page.goto(`${AO}?lang=${locale}&screen=queue`, { waitUntil: 'networkidle' });
    return page.evaluate(() => { const h = document.querySelector('main h1'); let c = h; while (c.parentElement && c.parentElement.getBoundingClientRect().height < 700) c = c.parentElement; const r = c.getBoundingClientRect(); const header = document.querySelector('header').getBoundingClientRect().bottom + scrollY; return { x: 0, y: Math.max(r.y + scrollY - 16, header + 1), right: 390, bottom: r.bottom + scrollY + 16 }; });
  } });
  // Agent Ops · evidence: the conversation and the opened KB-118 excerpt.
  jobs.push({ id: `ao-evidence-${locale}-desktop`, viewport: [1280, 800], async run(page) {
    await page.goto(`${AO}?lang=${locale}&screen=run&run=run-24a8-0920`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /^(Open the source excerpt, KB-118|Открыть выдержку из источника, KB-118)$/ }).nth(1).click();
    await page.waitForTimeout(700);
    await page.mouse.move(1276, 4);
    const conv = await page.evaluate(() => { const hs = [...document.querySelectorAll('main h2')]; const pick = t => hs.find(h => t.test(h.textContent)); const box = h => { let c = h; while (c.parentElement && c.parentElement.getBoundingClientRect().width < 700) c = c.parentElement; const r = c.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, right: r.right, bottom: r.bottom + scrollY }; }; return [box(pick(/Conversation|Разговор/)), box(pick(/Trace and sources|Трассировка/))]; });
    const u = union(conv);
    return { x: u.x + 1, y: u.y + 1, right: u.right - 1, bottom: u.bottom - 1 };
  } });
  for (const part of ['reply', 'excerpt']) {
    jobs.push({ id: `ao-${part}-${locale}-mobile`, viewport: [390, 844], touch: true, async run(page) {
      await page.goto(`${AO}?lang=${locale}&screen=run&run=run-24a8-0920`, { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: /^(Open the source excerpt, KB-118|Открыть выдержку из источника, KB-118)$/ }).nth(1).click();
      await page.waitForTimeout(700);
      return page.evaluate(part => {
        const pad = 12;
        if (part === 'reply') {
          // The highlighted claim inside the 09:20 agent turn, with its speaker and time.
          const claim = document.querySelector('main mark.sb-claim');
          let turn = claim.closest('.sb-turn');
          if (turn.parentElement.getBoundingClientRect().height < 200) turn = turn.parentElement;
          const r = turn.getBoundingClientRect();
          return { x: r.x - pad, y: r.y + scrollY - pad, right: r.right + pad, bottom: r.bottom + scrollY + pad };
        }
        const close = [...document.querySelectorAll('main button')].find(b => /Close excerpt|Закрыть выдержку/.test(b.textContent));
        let item = close; while (item.parentElement && !/09:20:05/.test(item.textContent)) item = item.parentElement;
        const r = item.getBoundingClientRect();
        return { x: r.x - pad, y: r.y + scrollY - pad, right: r.right + pad, bottom: r.bottom + scrollY + pad };
      }, part);
    } });
  }
  // TRASSIR Learn · Home hero, cut inside its rounded corners (no page background, no second radius).
  for (const [device, viewport] of [['desktop', [1440, 900]], ['mobile', [390, 844]]]) {
    jobs.push({ id: `learn-home-${locale}-${device}`, viewport, touch: device === 'mobile', async run(page) {
      await page.goto(`${LEARN}/home?lang=${locale}`, { waitUntil: 'networkidle' });
      return page.evaluate(() => {
        const h1 = document.querySelector('main h1');
        let hero = h1; while (hero.parentElement && parseFloat(getComputedStyle(hero).borderTopLeftRadius) < 8) hero = hero.parentElement;
        // A corner of radius r leaves page background only within r·(1 − 1/√2) of each edge: inset just past it.
        const r = hero.getBoundingClientRect(), radius = parseFloat(getComputedStyle(hero).borderTopLeftRadius), inset = Math.ceil(radius * 0.3) + 1;
        return { x: r.x + inset, y: r.y + scrollY + inset, right: r.right - inset, bottom: r.bottom + scrollY - inset, note: `hero radius ${radius}, inset ${inset}` };
      });
    } });
    // Reader: from the article header to the end of “At a glance” (the block E05 cut in half).
    jobs.push({ id: `learn-reader-${locale}-${device}`, viewport, touch: device === 'mobile', async run(page) {
      await page.goto(`${LEARN}/material/onvif-not-found?lang=${locale}`, { waitUntil: 'networkidle' });
      return page.evaluate(() => {
        const main = document.querySelector('main');
        const crumbs = main.querySelector('nav') ?? main.querySelector('h1');
        const glance = [...main.querySelectorAll('h2,h3,p,div,section')].find(e => /^(At a glance|Коротко|Кратко)/i.test(e.textContent.trim()) && e.textContent.length < 600 && e.getBoundingClientRect().height > 60)
          ?? [...main.querySelectorAll('section,div')].find(e => /At a glance|Коротко|Кратко/i.test(e.firstElementChild?.textContent ?? ''));
        const a = crumbs.getBoundingClientRect(), b = glance.getBoundingClientRect(), m = main.getBoundingClientRect();
        let bottom = b.bottom;
        for (const side of main.querySelectorAll('aside, aside *')) { const r = side.getBoundingClientRect(); if (r.height < 500 && r.top < bottom && r.bottom > bottom) bottom = r.bottom; }
        return { x: m.x, y: a.y + scrollY - 20, right: m.right, bottom: bottom + scrollY + 24 };
      });
    } });
    // Program: header, progress rail and the full curriculum list (2/6, step 03 current).
    jobs.push({ id: `learn-program-${locale}-${device}`, viewport, touch: device === 'mobile', async run(page) {
      await learnLogin(page, locale, '/trajectory/otkazy');
      await page.locator('[role=status] button').click();
      await page.locator('main aside button').first().click();
      const complete = page.getByRole('button', { name: T(locale, 'Complete and continue', 'Завершить и далее'), exact: true });
      for (const index of [0, 1]) { await page.waitForURL(u => u.pathname === `/player/otkazy/${index}`); await complete.click(); }
      await page.waitForURL(u => u.pathname === '/player/otkazy/2');
      // Return the way a learner does, so the program shows 2/6 with step 03 current.
      await page.getByRole('button', { name: T(locale, 'Leave learning path', 'Выйти из программы'), exact: true }).click();
      await page.getByRole('dialog').getByRole('button', { name: T(locale, 'Back to path', 'К программе'), exact: true }).click();
      await page.waitForURL(u => u.pathname === '/trajectory/otkazy');
      await page.waitForTimeout(400);
      await page.mouse.move(viewport[0] - 4, 4).catch(() => {});
      return page.evaluate(() => {
        const main = document.querySelector('main');
        const heading = [...main.querySelectorAll('h2,h3')].find(h => /Path curriculum|Состав программы/.test(h.textContent));
        let list = heading; while (list.parentElement && list.parentElement.getBoundingClientRect().height < list.getBoundingClientRect().height + 900 && !list.parentElement.matches('main')) { list = list.parentElement; if (list.querySelectorAll('a,button').length > 5) break; }
        const top = (main.querySelector('nav') ?? main.querySelector('h1')).getBoundingClientRect();
        const m = main.getBoundingClientRect(), l = list.getBoundingClientRect();
        const aside = main.querySelector('aside')?.getBoundingClientRect();
        return { x: m.x, y: top.y + scrollY - 20, right: m.right, bottom: Math.max(l.bottom, aside && aside.x > l.x ? aside.bottom : 0) + scrollY + 24 };
      });
    } });
  }
}

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ args: ['--hide-scrollbars', '--force-color-profile=srgb'] });
const manifest = [];
for (const job of jobs.filter(j => !filter || j.id.includes(filter))) {
  const [width, height] = job.viewport;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, hasTouch: !!job.touch, isMobile: !!job.touch, locale: job.id.includes('-ru') ? 'ru-RU' : 'en-US', timezoneId: 'Europe/Moscow', reducedMotion: 'reduce' });
  const page = await context.newPage();
  try {
    const crop = await job.run(page);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const clip = { x: Math.max(0, Math.round(crop.x)), y: Math.max(0, Math.round(crop.y)) };
    clip.width = Math.round(Math.min(crop.right, width) - clip.x);
    clip.height = Math.round(crop.bottom - clip.y);
    const file = `${out}/${job.id}.png`;
    await page.screenshot({ path: file, clip, fullPage: true, animations: 'disabled' });
    const meta = await sharp(file).metadata();
    manifest.push({ id: job.id, url: page.url(), viewport: job.viewport, dpr: 2, clipCss: clip, pixels: [meta.width, meta.height], note: crop.note ?? '' });
    console.log(job.id, `${meta.width}×${meta.height}`, crop.note ?? '');
  } catch (error) {
    console.log(job.id, 'FAILED', error.message.split('\n')[0]);
  }
  await context.close();
}
await browser.close();
await writeFile(`${out}/stills-manifest${filter ? '-' + filter : ''}.json`, JSON.stringify(manifest, null, 2));
