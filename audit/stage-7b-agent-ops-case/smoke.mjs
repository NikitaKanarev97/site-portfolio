// Stage 7B · targeted interaction smoke for the Agent Ops case (review runtime).
// node smoke.mjs <baseURL> <outJson>   (PLAYWRIGHT_FROM -> node_modules with playwright)
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';

const require = createRequire(process.env.PLAYWRIGHT_FROM + '/');
const { chromium } = require('playwright');
const [base, outFile] = process.argv.slice(2);
const results = [];
const check = (scope, name, pass, detail = '') => { results.push({ scope, name, pass: !!pass, detail }); };

const browser = await chromium.launch();
for (const locale of ['en', 'ru']) {
  const prefix = locale === 'ru' ? '/ru' : '';
  const route = prefix + '/work/agent-ops-console/';
  for (const vp of [{ w: 1440, h: 900 }, { w: 360, h: 800 }]) {
    for (const reduced of vp.w === 360 ? [false, true] : [false]) {
      const scope = `${locale} ${vp.w}${reduced ? ' reduced-motion' : ''}`;
      const context = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, reducedMotion: reduced ? 'reduce' : 'no-preference', hasTouch: vp.w === 360 });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push(String(e)));
      page.on('console', m => m.type() === 'error' && errors.push(m.text()));

      // Entry from Home supporting work.
      await page.goto(base + prefix + '/', { waitUntil: 'networkidle' });
      const entry = page.locator(`.portfolio-support a[href="${route}"]`);
      check(scope, 'home links to the case', await entry.count() === 1);
      await entry.click();
      await page.waitForURL('**' + route);
      check(scope, 'entry lands on the case', page.url().endsWith(route));

      // No autoplay: every video idle, no source, muted.
      const idle = await page.$$eval('portfolio-player video', vs => vs.map(v => ({ paused: v.paused, src: v.getAttribute('src'), muted: v.muted, preload: v.preload })));
      check(scope, 'videos idle on load (no src, paused, muted, preload none)', idle.length === 2 && idle.every(v => v.paused && !v.src && v.muted && v.preload === 'none'), JSON.stringify(idle));

      // Play button: keyboard Enter, target size, plays muted with controls.
      const play = page.locator('#evidence [data-video-play]');
      const box = await play.boundingBox();
      check(scope, 'play control ≥ 24px tall (WCAG 2.5.8)', box && box.height >= 24, box ? `${Math.round(box.width)}×${Math.round(box.height)}` : 'none');
      await play.focus();
      const ring = await play.evaluate(el => getComputedStyle(el).outlineStyle);
      check(scope, 'play control shows a focus outline', ring !== 'none', ring);
      await page.keyboard.press('Enter');
      const video = page.locator('#evidence portfolio-player video');
      const playing = await video.evaluate(v => new Promise(resolve => {
        const t = setTimeout(() => resolve({ ok: false, time: v.currentTime }), 8000);
        const done = () => { if (v.currentTime > 0.3) { clearTimeout(t); resolve({ ok: true, time: v.currentTime }); } };
        v.addEventListener('timeupdate', done);
      }));
      const state = await video.evaluate(v => ({ controls: v.controls, muted: v.muted, focused: document.activeElement === v, duration: v.duration }));
      check(scope, 'clip 5 plays after Enter', playing.ok, `t=${playing.time.toFixed(2)} duration=${state.duration?.toFixed(2)}`);
      check(scope, 'clip plays muted with native controls and takes focus', state.controls && state.muted && state.focused, JSON.stringify(state));
      await video.evaluate(v => v.pause());
      check(scope, 'clip pauses', await video.evaluate(v => v.paused));
      await video.evaluate(v => v.play());
      await page.evaluate(() => document.querySelector('#decisions').scrollIntoView());
      await page.waitForTimeout(600);
      check(scope, 'clip pauses when scrolled out of view', await video.evaluate(v => v.paused));
      const fullscreen = page.locator('#evidence [data-video-fullscreen]');
      if (vp.w === 360) check(scope, 'full-screen control offered on phone', await fullscreen.isVisible());

      // Clip 6 loads too (manual play).
      await page.locator('#decision [data-video-play]').click();
      const clip6 = await page.locator('#decision portfolio-player video').evaluate(v => new Promise(r => {
        const t = setTimeout(() => r(v.readyState), 8000);
        v.addEventListener('loadeddata', () => { clearTimeout(t); r(v.readyState); });
        if (v.readyState >= 2) { clearTimeout(t); r(v.readyState); }
      }));
      check(scope, 'clip 6 loads on manual play', clip6 >= 2, 'readyState ' + clip6);

      // Image viewer: open, full size, Escape, focus returns.
      await page.evaluate(() => scrollTo(0, 0));
      const open = page.locator('.oversight__opening [data-image-open]');
      await open.click();
      const dialog = page.locator('.oversight__opening dialog');
      const full = await dialog.locator('[data-image-full]').evaluate(img => new Promise(r => img.complete && img.naturalWidth ? r(img.naturalWidth) : img.addEventListener('load', () => r(img.naturalWidth))));
      check(scope, 'viewer opens the full-page Run Detail', await dialog.evaluate(d => d.open) && full === 2880, 'naturalWidth ' + full);
      await dialog.locator('[data-image-size]').click();
      check(scope, 'viewer full-size toggle', await dialog.locator('[data-image-size]').getAttribute('aria-pressed') === 'true');
      await page.keyboard.press('Escape');
      check(scope, 'Escape closes viewer and returns focus', !(await dialog.evaluate(d => d.open)) && await open.evaluate(el => document.activeElement === el));

      // Horizontal overflow and keyboard reachability of every link/button in the article.
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      check(scope, 'no horizontal overflow after interaction', !overflow);
      const reach = await page.$$eval('article a[href], article button:not([hidden])', els => els.filter(e => e.offsetParent !== null).filter(e => e.tabIndex < 0).length);
      check(scope, 'all visible article controls are tabbable', reach === 0, 'untabbable ' + reach);

      // Navigation: locale switch keeps the case, back to work, next case.
      const other = locale === 'ru' ? 'en' : 'ru';
      const switchHref = await page.locator(`[data-portfolio-language][hreflang="${other}"]`).getAttribute('href');
      // A site script rewrites the switch to an absolute URL; compare the path only.
      check(scope, 'language switch points at the same case', new URL(switchHref, base).pathname === (other === 'ru' ? '/ru' : '') + '/work/agent-ops-console/', switchHref);
      const back = await page.locator('.portfolio-back').getAttribute('href');
      check(scope, 'All work returns to the portfolio', back === prefix + '/#work', back);
      await page.locator('.oversight__closing a[href$="/work/learn/"]').click();
      await page.waitForURL('**/work/learn/');
      check(scope, 'Next case opens Learn', page.url().endsWith(prefix + '/work/learn/'));
      await page.goBack();
      await page.locator('.portfolio-back').click();
      await page.waitForURL('**/#work');
      check(scope, 'back link opens portfolio #work', page.url().endsWith(prefix + '/#work'));

      check(scope, 'no console/page errors', errors.length === 0, errors.join(' | '));
      await context.close();
    }
  }
}
await browser.close();
writeFileSync(outFile, JSON.stringify(results, null, 2));
const failed = results.filter(r => !r.pass);
for (const r of results) console.log(r.pass ? 'PASS' : 'FAIL', r.scope, '·', r.name, r.detail ? '· ' + r.detail : '');
console.log(`${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
