// Stage 14.3: full-page screenshots of all ten public pages (EN/RU, 1440 and 390), horizontal overflow
// at eight widths and console errors. Serves a built dist with the Stage 10 static server.
// Usage: node scripts/stage-14-3/capture-pages.mjs <dist> <label>   → D:/Claude-private/Stage-14-3-cross/screens/<label>/
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const require = createRequire(path.resolve(process.env.PLAYWRIGHT_REPO ?? 'D:/Claude-projects/b2b-dssl', 'package.json'));
const { chromium } = require('playwright');
const [dist = 'dist', label = 'after'] = process.argv.slice(2);
const port = 4630 + (label === 'before' ? 0 : 1);
const origin = `http://127.0.0.1:${port}`;
const out = `D:/Claude-private/Stage-14-3-cross/screens/${label}`;
const pages = { home: '/', 'ru-home': '/ru/', about: '/about/', 'ru-about': '/ru/about/', pp: '/work/partner-portal/', 'ru-pp': '/ru/work/partner-portal/', learn: '/work/learn/', 'ru-learn': '/ru/work/learn/', ao: '/work/agent-ops/', 'ru-ao': '/ru/work/agent-ops/' };
const widths = [360, 390, 430, 768, 1024, 1280, 1440, 1920];

const server = spawn(process.execPath, ['scripts/stage-10/static-server.mjs', dist, String(port)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const report = { overflow: [], errors: [] };
try {
  for (const [name, route] of Object.entries(pages)) {
    for (const width of widths) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      page.on('pageerror', e => report.errors.push(`${name}@${width}: ${e.message}`));
      page.on('console', m => { if (m.type() === 'error') report.errors.push(`${name}@${width}: ${m.text()}`); });
      await page.goto(origin + route, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 0) report.overflow.push({ name, width, over });
      if (width === 1440 || width === 390) {
        // Scroll through once so lazy media load, then shoot the whole page.
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
        await page.waitForTimeout(600);
        await page.screenshot({ path: `${out}/${name}-${width}.png`, fullPage: true });
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
  server.kill();
}
await writeFile(`${out}/report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1));
