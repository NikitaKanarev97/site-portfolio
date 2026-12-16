// Stage 14.4: the ten public pages in Chromium, Firefox and WebKit (iPhone 13 emulation and desktop).
// Per engine: horizontal overflow at seven widths, console and page errors, full-page shots at 1440 and 390,
// and on Home and the three cases every image viewer (open, full frame, Escape, focus return) and every clip.
// Usage: node scripts/stage-14-4/cross-browser.mjs <dist> <outdir>
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const require = createRequire(path.resolve(process.env.PLAYWRIGHT_REPO ?? 'D:/Claude-projects/b2b-dssl', 'package.json'));
const pw = require('playwright');
const [dist = 'dist', out = 'D:/Claude-private/Stage-14-4-qa/browsers'] = process.argv.slice(2);
const port = 4640;
const origin = `http://127.0.0.1:${port}`;
const pages = { home: '/', 'ru-home': '/ru/', about: '/about/', 'ru-about': '/ru/about/', pp: '/work/partner-portal/', 'ru-pp': '/ru/work/partner-portal/', learn: '/work/learn/', 'ru-learn': '/ru/work/learn/', ao: '/work/agent-ops/', 'ru-ao': '/ru/work/agent-ops/' };
const interactive = ['home', 'ru-home', 'pp', 'ru-pp', 'learn', 'ru-learn', 'ao', 'ru-ao'];
const widths = [360, 390, 768, 1024, 1280, 1440, 1920];
const iPhone = pw.devices['iPhone 13'];

// engine → list of [label, context options]
const runs = {
  chromium: widths.map(w => [`${w}`, { viewport: { width: w, height: 900 } }]),
  firefox: widths.map(w => [`${w}`, { viewport: { width: w, height: 900 } }]),
  webkit: [['iphone13', iPhone], ['1440', { viewport: { width: 1440, height: 900 } }]],
};

async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } scrollTo(0, 0); });
  await page.waitForTimeout(500);
}

async function interact(page, tag, report) {
  const opens = page.locator('[data-image-open]:visible');
  for (let i = 0; i < await opens.count(); i++) {
    const open = opens.nth(i);
    try {
      await open.scrollIntoViewIfNeeded();
      await open.focus();
      await page.keyboard.press('Enter');
      const dialog = page.locator('dialog.portfolio-image__dialog[open]');
      await dialog.waitFor({ timeout: 4000 });
      await page.waitForFunction(() => { const img = document.querySelector('dialog[open] [data-image-full]'); return img?.complete && img.naturalWidth > 0; }, null, { timeout: 8000 });
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'detached', timeout: 4000 }).catch(() => dialog.waitFor({ state: 'hidden', timeout: 4000 }));
      if (!await open.evaluate(el => document.activeElement === el)) report.failures.push(`${tag} viewer ${i}: focus not returned`);
      report.viewers++;
    } catch (e) { report.failures.push(`${tag} viewer ${i}: ${e.message.split('\n')[0]}`); }
  }
  const plays = await page.locator('[data-video-play]:visible').elementHandles();
  for (const [i, play] of plays.entries()) {
    try {
      await play.scrollIntoViewIfNeeded();
      const video = await play.evaluateHandle(el => el.closest('[data-src]')?.querySelector('video') ?? el.closest('figure, li, div').querySelector('dialog video') ?? el.closest('figure, div').parentElement.querySelector('video'));
      await play.click();
      await page.waitForFunction(v => v && v.currentTime > 0.5 && !v.error, video, { timeout: 12000 });
      const error = await play.evaluate(el => el.closest('figure')?.querySelector('[data-video-error]:not([hidden])')?.textContent?.trim());
      if (error) report.failures.push(`${tag} clip ${i}: ${error}`);
      await video.evaluate(v => v.pause());
      if (await video.evaluate(v => !!v.closest('dialog')?.open)) await page.keyboard.press('Escape');
      report.clips++;
    } catch (e) { report.failures.push(`${tag} clip ${i}: ${e.message.split('\n')[0]}`); }
  }
}

const server = spawn(process.execPath, ['scripts/stage-10/static-server.mjs', dist, String(port)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const summary = {};
try {
  for (const [engine, list] of Object.entries(runs)) {
    if (process.env.ENGINES && !process.env.ENGINES.split(',').includes(engine)) continue;
    const browser = await pw[engine].launch();
    const report = summary[engine] = { version: browser.version(), overflow: [], errors: [], viewers: 0, clips: 0, failures: [] };
    await mkdir(`${out}/${engine}`, { recursive: true });
    for (const [label, options] of list) {
      for (const [name, route] of Object.entries(pages)) {
        const context = await browser.newContext({ ...options, reducedMotion: 'reduce' });
        const page = await context.newPage();
        const tag = `${name}@${label}`;
        page.on('pageerror', e => report.errors.push(`${tag}: ${e.message}`));
        page.on('console', m => { if (m.type() === 'error') report.errors.push(`${tag}: ${m.text()}`); });
        await page.goto(origin + route, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (over > 0) report.overflow.push({ tag, over });
        if (['1440', '390', 'iphone13'].includes(label)) {
          await settle(page);
          await page.screenshot({ path: `${out}/${engine}/${name}-${label}.png`, fullPage: true, scale: 'css' }).catch(e => report.failures.push(`${tag} screenshot: ${e.message.split('\n')[0]}`));
          if (interactive.includes(name)) await interact(page, tag, report);
        }
        await context.close();
      }
    }
    await browser.close();
    console.log(`${engine} ${report.version}: overflow ${report.overflow.length}, errors ${report.errors.length}, viewers ${report.viewers}, clips ${report.clips}, failures ${report.failures.length}`);
  }
} finally { server.kill(); }
await writeFile(`${out}/report${process.env.ENGINES ? '-' + process.env.ENGINES : ''}.json`, JSON.stringify(summary, null, 2));
for (const [engine, r] of Object.entries(summary)) for (const line of [...r.overflow.map(o => `overflow ${o.tag} +${o.over}`), ...r.errors, ...r.failures]) console.log(` ${engine}: ${line}`);
