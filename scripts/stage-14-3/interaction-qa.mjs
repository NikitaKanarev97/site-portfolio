// Stage 14.3: on Home and the three cases (EN/RU, 1440 and 390) every image viewer opens, loads its full frame,
// closes on Escape and returns focus to its trigger; every walkthrough plays (time advances, no error).
// Usage: (npx astro preview --port 4322) ; node scripts/stage-14-3/interaction-qa.mjs
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(path.resolve(process.env.PLAYWRIGHT_REPO ?? 'D:/Claude-projects/b2b-dssl', 'package.json'));
const { chromium } = require('playwright');
const origin = process.env.PORTFOLIO_ORIGIN ?? 'http://127.0.0.1:4322';
const routes = ['/', '/ru/', '/work/partner-portal/', '/ru/work/partner-portal/', '/work/learn/', '/ru/work/learn/', '/work/agent-ops/', '/ru/work/agent-ops/'];
const browser = await chromium.launch();
const failures = [];
let viewers = 0, clips = 0;
for (const route of routes) {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await page.goto(origin + route, { waitUntil: 'networkidle' });
    const opens = page.locator('[data-image-open]:visible');
    for (let i = 0; i < await opens.count(); i++) {
      const open = opens.nth(i);
      await open.scrollIntoViewIfNeeded();
      await open.focus();
      await page.keyboard.press('Enter');
      const dialog = page.locator('dialog.portfolio-image__dialog[open]');
      try {
        await dialog.waitFor({ timeout: 4000 });
        await page.waitForFunction(() => { const img = document.querySelector('dialog[open] [data-image-full]'); return img?.complete && img.naturalWidth > 0; }, null, { timeout: 8000 });
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'detached', timeout: 4000 }).catch(() => dialog.waitFor({ state: 'hidden', timeout: 4000 }));
        const back = await open.evaluate(el => document.activeElement === el);
        if (!back) failures.push(`${route}@${width} viewer ${i}: focus not returned`);
        viewers++;
      } catch (error) { failures.push(`${route}@${width} viewer ${i}: ${error.message.split('\n')[0]}`); }
    }
    // Handles, not a :visible locator: a started clip hides its own button.
    const plays = await page.locator('[data-video-play]:visible').elementHandles();
    for (const [i, play] of plays.entries()) {
      await play.scrollIntoViewIfNeeded();
      const video = await play.evaluateHandle(el => el.closest('[data-src]')?.querySelector('video') ?? el.closest('figure, li, div').querySelector('dialog video') ?? el.closest('figure, div').parentElement.querySelector('video'));
      await play.click();
      try {
        await page.waitForFunction(v => v && v.currentTime > 0.5 && !v.error, video, { timeout: 10000 });
        const error = await play.evaluate(el => el.closest('figure')?.querySelector('[data-video-error]')?.textContent?.trim());
        if (error) failures.push(`${route}@${width} clip ${i}: ${error}`);
        await video.evaluate(v => v.pause());
        // Creative work plays in a dialog (Home): close it so the next card is reachable.
        if (await video.evaluate(v => !!v.closest('dialog')?.open)) await page.keyboard.press('Escape');
        clips++;
      } catch (error) { failures.push(`${route}@${width} clip ${i}: ${error.message.split('\n')[0]}`); }
    }
    await page.close();
  }
}
await browser.close();
console.log(`${viewers} viewers opened, loaded, closed with focus return; ${clips} clips played; ${failures.length} failures`);
for (const f of failures) console.log(' -', f);
process.exitCode = failures.length ? 1 : 0;
