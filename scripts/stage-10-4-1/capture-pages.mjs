// Stage 10.4.1: the Stage 10 capture, plus About and the intermediate widths 900 and 1100.
// Usage: node scripts/stage-10/capture-pages.mjs <baseUrl> <outDir> [widths=1440,1280,1024,768,390,360,320]
import { chromium } from 'file:///D:/Claude-projects/Agent-ops-console-g71/node_modules/playwright/index.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const base = process.argv[2] ?? 'http://127.0.0.1:4610';
const out = process.argv[3] ?? 'audit/stage-10-portfolio-quality-recovery/before';
const widths = (process.argv[4] ?? '1440,1280,1024,768,390,360,320').split(',').map(Number);
const only = process.argv[5]?.split(',');
const routes = [
  ['home', '/'], ['portal', '/work/partner-portal/'], ['agent', '/work/agent-ops/'], ['learn', '/work/learn/'], ['about', '/about/'],
].filter(([id]) => !only || only.includes(id));
const heights = { 1440: 900, 1280: 800, 1100: 800, 1024: 768, 900: 900, 768: 1024, 390: 844, 360: 800, 320: 640 };

const browser = await chromium.launch();
const report = [];
await mkdir(out, { recursive: true });
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: heights[width] ?? 900 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
  for (const locale of ['en', 'ru']) {
    for (const [id, path] of routes) {
      const page = await context.newPage();
      const failed = [];
      page.on('response', r => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
      const consoleErrors = [];
      page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });
      const url = base + (locale === 'ru' ? '/ru' : '') + path;
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.waitForTimeout(1200);
      const name = `${id}-${locale}-${width}`;
      await page.screenshot({ path: join(out, `${name}-viewport.png`) });
      // Walk the page so lazy media and scroll reveals settle, then return to top.
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += Math.round((heights[width] ?? 900) * 0.7)) {
        await page.evaluate(top => window.scrollTo(0, top), y);
        await page.waitForTimeout(220);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(600);
      await page.waitForLoadState('networkidle');
      const metrics = await page.evaluate(() => {
        const doc = document.documentElement;
        const overflow = doc.scrollWidth - doc.clientWidth;
        const wide = [...document.querySelectorAll('body *')].filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.right > doc.clientWidth + 1 && getComputedStyle(el).position !== 'fixed';
        }).slice(0, 8).map(el => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')} right=${Math.round(el.getBoundingClientRect().right)}`);
        const images = [...document.images].filter(img => img.getBoundingClientRect().width > 0).map(img => {
          const r = img.getBoundingClientRect();
          return {
            src: (img.currentSrc || img.src).replace(location.origin, ''), complete: img.complete, natural: [img.naturalWidth, img.naturalHeight],
            rendered: [Math.round(r.width), Math.round(r.height)], density: img.naturalWidth ? +(img.naturalWidth / r.width).toFixed(2) : 0,
          };
        });
        const videos = [...document.querySelectorAll('video')].map(v => ({ poster: v.poster.replace(location.origin, ''), rendered: Math.round(v.getBoundingClientRect().width), visible: v.getBoundingClientRect().width > 0 }));
        return { overflow, wide, images, videos, height: doc.scrollHeight };
      });
      await page.screenshot({ path: join(out, `${name}-full.png`), fullPage: true });
      report.push({ name, url, width, ...metrics, failed, consoleErrors });
      await page.close();
      console.log(name, 'overflow', metrics.overflow, 'imgs', metrics.images.length, 'failed', failed.length);
    }
  }
  await context.close();
}
await browser.close();
await writeFile(join(out, 'metrics.json'), JSON.stringify(report, null, 2));
