// Stage 14.4: full-page Chromium shots of the ten public pages at 1440 and 390 for the review packet.
// Usage: node scripts/stage-14-4/capture.mjs <dist> <outdir> [port]
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const require = createRequire(path.resolve(process.env.PLAYWRIGHT_REPO ?? 'D:/Claude-projects/b2b-dssl', 'package.json'));
const { chromium } = require('playwright');
const [dist, out, port = '4643'] = process.argv.slice(2);
const pages = { home: '/', 'ru-home': '/ru/', about: '/about/', 'ru-about': '/ru/about/', pp: '/work/partner-portal/', 'ru-pp': '/ru/work/partner-portal/', learn: '/work/learn/', 'ru-learn': '/ru/work/learn/', ao: '/work/agent-ops/', 'ru-ao': '/ru/work/agent-ops/' };
const server = spawn(process.execPath, ['scripts/stage-10/static-server.mjs', dist, port], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
try {
  for (const [name, route] of Object.entries(pages)) for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await page.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${out}/${name}-${width}.png`, fullPage: true });
    await page.close();
  }
} finally { await browser.close(); server.kill(); }
console.log('done', out);
