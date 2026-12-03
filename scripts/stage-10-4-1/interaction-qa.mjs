// Stage 10.4.1: the Stage 10 behaviour checks (H01 cards, H03 viewer, players) plus C01: the launch control sits
// below the picture and never overlaps it at 1440/390/360/320, its target is at least 44×44, the poster and the
// keyboard start playback. Engine: chromium (default), firefox or webkit — Playwright builds, not real Safari.
// Usage: node scripts/stage-10-4-1/interaction-qa.mjs <baseUrl> <out.json> [engine]
import * as pw from 'file:///D:/Claude-projects/Agent-ops-console-g71/node_modules/playwright/index.mjs';
import { writeFile } from 'node:fs/promises';

const base = process.argv[2] ?? 'http://127.0.0.1:4611';
const out = process.argv[3];
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok: !!ok, detail }); console.log(ok ? 'PASS' : 'FAIL', name, detail); };
const engine = process.argv[4] ?? 'chromium';
const browser = await pw[engine].launch();
const mobile = engine !== 'firefox'; // Firefox has no isMobile emulation in Playwright
const geometry = player => player.evaluate(p => {
  const v = p.querySelector('video').getBoundingClientRect(), b = p.querySelector('[data-video-play]').getBoundingClientRect();
  return { videoBottom: Math.round(v.bottom), buttonTop: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), inside: b.left >= v.left - 1 && b.right <= v.right + 1 };
});

for (const locale of ['en', 'ru']) {
  const prefix = locale === 'ru' ? '/ru' : '';
  // H01 · desktop cards
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${base}${prefix}/`, { waitUntil: 'networkidle' });
    const cards = page.locator('[data-case-card]');
    check(`${locale} home: three case cards`, await cards.count() === 3, String(await cards.count()));
    check(`${locale} home: every card has a cover`, await page.locator('[data-case-card] .case-card__cover img').count() === 3);
    check(`${locale} home: no viewer trigger on Home`, await page.locator('[data-image-open]').count() === 0);
    check(`${locale} home: one link per card, no nested interactive`, await page.evaluate(() => [...document.querySelectorAll('[data-case-card]')].every(c => c.querySelectorAll('a,button').length === 1)));
    for (const img of await page.locator('[data-case-card] .case-card__cover img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(i => i.complete && i.naturalWidth ? null : new Promise(r => { i.onload = r; i.onerror = r; }));
    }
    const covers = await page.locator('[data-case-card] .case-card__cover img').evaluateAll(imgs => imgs.map(i => ({ ok: i.complete && i.naturalWidth > 0, density: +(i.naturalWidth / i.getBoundingClientRect().width).toFixed(2) })));
    check(`${locale} home: covers loaded`, covers.every(c => c.ok), JSON.stringify(covers));
    for (const [index, expect] of [[0, '/work/partner-portal/'], [1, '/work/agent-ops/'], [2, '/work/learn/']]) {
      await page.goto(`${base}${prefix}/`, { waitUntil: 'networkidle' });
      const cover = cards.nth(index).locator('.case-card__cover');
      await cover.scrollIntoViewIfNeeded();
      await cover.click({ position: { x: 40, y: 40 } });
      await page.waitForLoadState('networkidle');
      check(`${locale} home: click on cover ${index} opens the case`, new URL(page.url()).pathname === prefix + expect, page.url());
    }
    await page.goto(`${base}${prefix}/`, { waitUntil: 'networkidle' });
    const lead = cards.nth(1).locator('.case-card__lead');
    await lead.scrollIntoViewIfNeeded();
    const box = await lead.boundingBox();
    await page.mouse.move(box.x + 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.6, box.y + box.height / 2, { steps: 12 });
    await page.waitForTimeout(250);
    await page.mouse.up();
    await page.waitForTimeout(500);
    check(`${locale} home: selecting card text does not navigate`, new URL(page.url()).pathname === prefix + '/', `selection="${(await page.evaluate(() => String(getSelection()))).slice(0, 30)}"`);
    const [popup] = await Promise.all([
      context.waitForEvent('page', { timeout: 4000 }).catch(() => null),
      cards.nth(2).locator('.case-card__cover').click({ modifiers: ['Control'], position: { x: 30, y: 30 } }),
    ]);
    check(`${locale} home: Ctrl+click opens the case in a new tab`, popup && /\/work\/learn\//.test(popup.url()), popup?.url() ?? 'no tab');
    await popup?.close();
    await page.goto(`${base}${prefix}/`, { waitUntil: 'networkidle' });
    await page.locator('[data-case-link]').first().focus();
    const ring = await page.locator('[data-case-card]').first().evaluate(c => getComputedStyle(c).outlineStyle);
    check(`${locale} home: keyboard focus is visible on the card`, ring !== 'none', ring);
    await page.keyboard.press('Enter');
    await page.waitForURL(/partner-portal/, { timeout: 5000 }).catch(() => {});
    check(`${locale} home: Enter on the card link opens the case`, /partner-portal/.test(page.url()));
    await context.close();
  }
  // H01 · touch
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: mobile, deviceScaleFactor: 2 });
    const page = await context.newPage();
    await page.goto(`${base}${prefix}/`, { waitUntil: 'networkidle' });
    const cover = page.locator('[data-case-card]').nth(1).locator('.case-card__cover');
    await cover.scrollIntoViewIfNeeded();
    const b = await cover.boundingBox();
    await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForURL(/agent-ops/, { timeout: 5000 }).catch(() => {});
    check(`${locale} 390: tap on the Agent Ops cover opens the case`, /agent-ops/.test(page.url()), page.url());
    const covers = await page.goto(`${base}${prefix}/`, { waitUntil: 'networkidle' }).then(() => page.locator('[data-case-card] .case-card__cover img').evaluateAll(imgs => imgs.map(i => +(i.naturalWidth / i.getBoundingClientRect().width).toFixed(2))));
    check(`${locale} 390: phone covers are 2× (density ≥ 1.9)`, covers.every(d => d >= 1.9), JSON.stringify(covers));
    await context.close();
  }
  // H03 · viewer
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${base}${prefix}/work/partner-portal/`, { waitUntil: 'networkidle' });
    check(`${locale} portal: no “actual size” control anywhere`, await page.locator('[data-image-size]').count() === 0 && !(await page.content()).includes('Исходный размер'));
    const open = page.locator('[data-image-open]').first();
    await open.scrollIntoViewIfNeeded();
    await open.click();
    const dialog = page.locator('dialog[open]');
    await dialog.waitFor();
    await page.waitForFunction(() => { const i = document.querySelector('dialog[open] img'); return i && i.complete && i.naturalWidth; });
    const fit = await page.evaluate(() => { const i = document.querySelector('dialog[open] img').getBoundingClientRect(); return { w: Math.round(i.width), h: Math.round(i.height), vw: innerWidth, vh: innerHeight, inside: i.top >= 0 && i.bottom <= innerHeight && i.left >= 0 && i.right <= innerWidth }; });
    check(`${locale} viewer: image fits the screen without cropping`, fit.inside && (fit.w >= fit.vw * 0.85 || fit.h >= fit.vh * 0.6), JSON.stringify(fit));
    const close = dialog.locator('button');
    check(`${locale} viewer: single compact close with aria-label`, await close.count() === 1 && !!(await close.getAttribute('aria-label')), await close.getAttribute('aria-label'));
    check(`${locale} viewer: page scroll is locked`, await page.evaluate(() => getComputedStyle(document.documentElement).overflow === 'hidden'));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    check(`${locale} viewer: Esc closes and focus returns to the trigger`, await page.locator('dialog[open]').count() === 0 && await open.evaluate(e => e === document.activeElement));
    await open.click();
    await dialog.waitFor();
    await page.mouse.click(8, 450);
    await page.waitForTimeout(200);
    check(`${locale} viewer: click on the dimmed area closes`, await page.locator('dialog[open]').count() === 0);
    await page.locator('[data-image-open]').first().evaluate(a => a.closest('portfolio-image').querySelector('.portfolio-image__frame').click());
    check(`${locale} viewer: the frame itself opens the viewer`, await page.locator('dialog[open]').count() === 1);
    await page.keyboard.press('Escape');
    await context.close();
  }
  // Players · desktop and phone
  for (const [label, viewport, touch] of [['1440', { width: 1440, height: 900 }, false], ['390', { width: 390, height: 844 }, true]]) {
    const context = await browser.newContext({ viewport, hasTouch: touch, isMobile: touch && mobile });
    const page = await context.newPage();
    for (const route of ['/work/partner-portal/', '/work/agent-ops/', '/work/learn/']) {
      await page.goto(`${base}${prefix}${route}`, { waitUntil: 'networkidle' });
      const players = page.locator('portfolio-player:visible');
      const count = await players.count();
      const rows = [];
      for (let i = 0; i < count; i++) {
        const player = players.nth(i);
        await player.scrollIntoViewIfNeeded();
        const autoplay = await player.locator('video').evaluate(v => v.autoplay || !v.paused);
        const geo = await geometry(player);
        check(`${locale} ${label} ${route} #${i}: C01 control is below the picture, target ≥ 44×44`, geo.buttonTop >= geo.videoBottom && geo.h >= 44 && geo.w >= 44 && geo.inside, JSON.stringify(geo));
        const text = await player.locator('[data-video-play]').innerText();
        await player.locator('[data-video-play]').click();
        await page.waitForFunction(el => { const v = el.querySelector('video'); return v.currentTime > 0.6; }, await player.elementHandle(), { timeout: 10000 }).catch(() => {});
        const state = await player.locator('video').evaluate(v => ({ t: +v.currentTime.toFixed(2), d: +v.duration.toFixed(2), muted: v.muted, controls: v.controls, w: v.videoWidth, src: v.currentSrc.split('/').pop() }));
        const mmss = text.match(/(\d+):(\d\d)/);
        const labelSeconds = mmss ? +mmss[1] * 60 + +mmss[2] : NaN;
        rows.push({ ...state, autoplay, label: text.replace(/\s+/g, ' ').trim(), durationMatches: Math.abs(labelSeconds - state.d) <= 0.6 });
        await player.locator('video').evaluate(v => v.pause());
      }
      // C01: the poster itself and the keyboard also start playback (checked on reload, first player).
      await page.goto(`${base}${prefix}${route}`, { waitUntil: 'networkidle' });
      const first = page.locator('portfolio-player:visible').first();
      await first.scrollIntoViewIfNeeded();
      await first.locator('video').click();
      await page.waitForFunction(el => el.querySelector('video').currentTime > 0.3, await first.elementHandle(), { timeout: 10000 }).catch(() => {});
      check(`${locale} ${label} ${route}: click on the poster starts playback`, await first.locator('video').evaluate(v => v.currentTime > 0.3 && v.controls));
      await page.goto(`${base}${prefix}${route}`, { waitUntil: 'networkidle' });
      const kb = page.locator('portfolio-player:visible').first();
      await kb.locator('[data-video-play]').focus();
      const focusVisible = await kb.locator('[data-video-play]').evaluate(b => b.matches(':focus-visible') || getComputedStyle(b).outlineStyle !== 'none');
      await page.keyboard.press('Enter');
      await page.waitForFunction(el => el.querySelector('video').currentTime > 0.3, await kb.elementHandle(), { timeout: 10000 }).catch(() => {});
      check(`${locale} ${label} ${route}: Enter on the focused control starts playback, focus moves to the video`, await kb.locator('video').evaluate(v => v.currentTime > 0.3 && document.activeElement === v), `focusVisible=${focusVisible}`);
      const ok = rows.length > 0 && rows.every(r => r.t > 0.5 && r.muted && r.controls && !r.autoplay && r.durationMatches);
      const deviceOk = rows.every(r => (touch ? /mobile/.test(r.src) : /desktop/.test(r.src)));
      check(`${locale} ${label} ${route}: ${rows.length} players start on request, muted, native controls, label = file length`, ok, JSON.stringify(rows.map(r => `${r.src} ${r.t}/${r.d}s ${r.label}`)));
      check(`${locale} ${label} ${route}: ${touch ? 'phone' : 'desktop'} recording is served`, deviceOk);
    }
    await context.close();
  }
  // C01 · narrow phones: the control never overlaps the picture
  for (const width of [360, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 760 }, hasTouch: true, isMobile: mobile });
    const page = await context.newPage();
    for (const route of ['/work/partner-portal/', '/work/agent-ops/', '/work/learn/']) {
      await page.goto(`${base}${prefix}${route}`, { waitUntil: 'networkidle' });
      const geos = [];
      for (const player of await page.locator('portfolio-player:visible').all()) geos.push(await geometry(player));
      check(`${locale} ${width} ${route}: C01 ${geos.length} controls below the picture, ≥ 44×44`, geos.length > 0 && geos.every(g => g.buttonTop >= g.videoBottom && g.h >= 44 && g.w >= 44 && g.inside), JSON.stringify(geos));
    }
    await context.close();
  }
}
await browser.close();
const failed = results.filter(r => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
if (out) await writeFile(out, JSON.stringify({ base, engine, results }, null, 2));
