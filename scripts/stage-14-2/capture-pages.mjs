// Stage 14.2: full-page screenshots of the Learn and Agent Ops cases (EN/RU, 1440 and 390), horizontal overflow
// at eight widths and the visible word count of the case article. Serves a built dist with the Stage 10 static server.
// Usage: node scripts/stage-14-2/capture-pages.mjs <dist> <label>   → D:/Claude-private/Stage-14-2-learn-ao/screens/<label>/
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const require = createRequire(path.resolve(process.env.PLAYWRIGHT_REPO ?? 'D:/Claude-projects/b2b-dssl', 'package.json'));
const { chromium } = require('playwright');
const [dist = 'dist', label = 'after'] = process.argv.slice(2);
const port = 4620 + (label === 'before' ? 0 : 1);
const origin = `http://127.0.0.1:${port}`;
const out = `D:/Claude-private/Stage-14-2-learn-ao/screens/${label}`;
const pages = { learn: '/work/learn/', 'ru-learn': '/ru/work/learn/', ao: '/work/agent-ops/', 'ru-ao': '/ru/work/agent-ops/' };
const widths = [360, 390, 430, 768, 1024, 1280, 1440, 1920];

const server = spawn(process.execPath, ['scripts/stage-10/static-server.mjs', dist, String(port)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const report = { overflow: [], words: {}, errors: [] };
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
      if (width === 1440) {
        report.words[name] = await page.evaluate(() => {
          const article = document.querySelector('main article');
          const clone = article.cloneNode(true);
          // Count what a reader sees: no viewer dialogs, no closed <details> body, no visually hidden helpers.
          const live = [...article.querySelectorAll('*')];
          [...clone.querySelectorAll('*')].forEach((node, i) => {
            const el = live[i];
            const cs = getComputedStyle(el);
            if (el.closest('dialog') || cs.display === 'none' || (el.closest('details:not([open])') && el.tagName !== 'SUMMARY' && !el.closest('summary'))
              || (cs.position === 'absolute' && el.getBoundingClientRect().width <= 1)) node.setAttribute('data-skip', '');
          });
          clone.querySelectorAll('[data-skip]').forEach(n => n.remove());
          const text = clone.textContent.replace(/\s+/g, ' ').trim();
          return { words: text.split(' ').filter(w => /[\p{L}\p{N}]/u.test(w)).length, h2: article.querySelectorAll('h2').length };
        });
      }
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
