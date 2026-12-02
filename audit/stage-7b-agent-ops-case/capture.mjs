// Stage 7B · real-browser BEFORE/AFTER captures and layout probes for the Agent Ops case.
// node capture.mjs <baseURL> <label> <outDir> [routes...]
// PLAYWRIGHT_FROM points at a node_modules that has playwright (not a site dependency).
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const require = createRequire(process.env.PLAYWRIGHT_FROM + '/');
const { chromium } = require('playwright');
const [base, label, out, ...routeArgs] = process.argv.slice(2);
const routes = routeArgs.length ? routeArgs : ['/work/agent-ops-console/', '/ru/work/agent-ops-console/'];
const viewports = [
  { name: '1440', width: 1440, height: 900, dsf: 1 },
  { name: '768', width: 768, height: 1024, dsf: 1, foldOnly: true },
  { name: '390', width: 390, height: 844, dsf: 2 },
  { name: '360', width: 360, height: 800, dsf: 2 },
];
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const log = [];
for (const route of routes) {
  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.dsf });
    const page = await context.newPage();
    const errors = [];
    page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', e => errors.push(String(e)));
    const response = await page.goto(base + route, { waitUntil: 'networkidle' });
    const slug = route.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'home';
    const file = `${label}-${slug}-${vp.name}`;
    await page.screenshot({ path: join(out, file + '-fold.png') });
    // Walk the page so lazy media load before the full-page capture.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += vp.height / 2) {
      await page.evaluate(top => scrollTo(0, top), y);
      await page.waitForTimeout(120);
    }
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => Promise.race([
      Promise.all([...document.images].map(i => i.complete ? null : new Promise(r => { i.addEventListener('load', r); i.addEventListener('error', r); }))),
      new Promise(r => setTimeout(r, 8000)),
    ]));
    await page.evaluate(() => scrollTo(0, 0));
    const probe = await page.evaluate(() => {
      const doc = document.documentElement;
      const images = [...document.querySelectorAll('img[data-portfolio-image]')].map(img => ({
        src: img.currentSrc.split('/').pop(), ok: img.complete && img.naturalWidth > 0,
        shownWidth: Math.round(img.getBoundingClientRect().width),
      }));
      const clipped = [...document.querySelectorAll('main *')].filter(el => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > doc.clientWidth + 1 || r.left < -1);
      }).map(el => el.tagName + '.' + el.className).slice(0, 5);
      return {
        title: document.title, h1: document.querySelector('h1')?.textContent?.trim(),
        overflowX: doc.scrollWidth > doc.clientWidth, scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth,
        height: doc.scrollHeight, images, clipped,
        players: document.querySelectorAll('portfolio-player').length,
      };
    });
    if (!vp.foldOnly) await page.screenshot({ path: join(out, file + '-full.png'), fullPage: true });
    // One readable phone detail per key media pattern of the case.
    if (vp.name === '390' && route.includes('agent-ops')) {
      const details = { hero: '.oversight__opening portfolio-image', steps: '#evidence .oversight__watch',
        strip: '#decision portfolio-image', dialog: '#approvals .oversight__check portfolio-image' };
      for (const [name, selector] of Object.entries(details)) {
        const el = page.locator(selector).first();
        if (await el.count()) await el.screenshot({ path: join(out, `${file}-detail-${name}.png`) });
      }
    }
    log.push({ route, viewport: vp.name, status: response?.status(), errors, ...probe });
    await context.close();
  }
}
await browser.close();
writeFileSync(join(out, label + '-probe.json'), JSON.stringify(log, null, 2));
for (const r of log) {
  console.log(r.status, r.route, r.viewport, 'overflowX=' + r.overflowX, 'imgs=' + r.images.filter(i => i.ok).length + '/' + r.images.length,
    'players=' + r.players, 'errors=' + r.errors.length, r.clipped.length ? 'CLIPPED ' + r.clipped.join(',') : '');
}
