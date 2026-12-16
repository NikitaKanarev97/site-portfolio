// Stage 14.4: axe-core (WCAG 2.x A/AA, contrast included) on the ten public pages at 1440 and 390,
// with motion on (after scroll-through, so reveal animations have finished) and with reduced motion;
// then a keyboard walk: Tab through the whole page, every stop must be visible on screen and show a focus ring.
// Usage: node scripts/stage-14-4/a11y.mjs <dist> <outdir>
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const repo = process.env.PLAYWRIGHT_REPO ?? 'D:/Claude-projects/b2b-dssl';
const require = createRequire(path.resolve(repo, 'package.json'));
const { chromium } = require('playwright');
const axeSource = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
const [dist = 'dist', out = 'D:/Claude-private/Stage-14-4-qa/a11y'] = process.argv.slice(2);
const port = 4641;
const origin = `http://127.0.0.1:${port}`;
const pages = { home: '/', 'ru-home': '/ru/', about: '/about/', 'ru-about': '/ru/about/', pp: '/work/partner-portal/', 'ru-pp': '/ru/work/partner-portal/', learn: '/work/learn/', 'ru-learn': '/ru/work/learn/', ao: '/work/agent-ops/', 'ru-ao': '/ru/work/agent-ops/' };

const server = spawn(process.execPath, ['scripts/stage-10/static-server.mjs', dist, String(port)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const report = { axe: [], keyboard: [] };
try {
  for (const [name, route] of Object.entries(pages)) {
    for (const width of [1440, 390]) {
      for (const motion of ['reduce', 'no-preference']) {
        const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: motion });
        await page.goto(origin + route, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } scrollTo(0, 0); });
        await page.waitForTimeout(1500);
        await page.addScriptTag({ content: axeSource });
        const res = await page.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }));
        for (const v of res.violations) report.axe.push({ page: name, width, motion, id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target.join(' '), summary: n.failureSummary?.split('\n').slice(0, 3).join(' ') })) });
        report.axe.push({ page: name, width, motion, passes: res.passes.length, incomplete: res.incomplete.map(i => `${i.id}×${i.nodes.length}`) });

        if (motion === 'reduce') {
          // Keyboard walk.
          const stops = [];
          const seen = new Set();
          await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); });
          for (let i = 0; i < 300; i++) {
            await page.keyboard.press('Tab');
            const info = await page.evaluate(() => {
              const el = document.activeElement;
              if (!el || el === document.body) return null;
              const r = el.getBoundingClientRect();
              const cs = getComputedStyle(el);
              const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none');
              // A parent may draw the ring (e.g. :has(:focus-visible)); check up to three ancestors.
              let parentRing = false, p = el.parentElement;
              for (let k = 0; k < 3 && p; k++, p = p.parentElement) { const s = getComputedStyle(p); if (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) parentRing = true; }
              const key = el.outerHTML.slice(0, 160) + Math.round(r.top + scrollY);
              const inView = r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
              return { key, tag: el.tagName.toLowerCase(), text: (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50), ring: ring || parentRing, inView, w: r.width, h: r.height };
            });
            if (!info) { if (stops.length) break; else continue; }
            if (seen.has(info.key)) break;
            seen.add(info.key);
            stops.push(info);
          }
          const noRing = stops.filter(s => !s.ring);
          const hidden = stops.filter(s => !s.inView);
          const small = stops.filter(s => s.w < 24 || s.h < 24);
          report.keyboard.push({ page: name, width, stops: stops.length, first: stops[0]?.text, noRing: noRing.map(s => `${s.tag} «${s.text}»`), offscreen: hidden.map(s => `${s.tag} «${s.text}»`), under24: small.map(s => `${s.tag} «${s.text}» ${Math.round(s.w)}×${Math.round(s.h)}`) });
        }
        await page.close();
      }
    }
  }
} finally { await browser.close(); server.kill(); }
await writeFile(`${out}/report.json`, JSON.stringify(report, null, 2));
const violations = report.axe.filter(a => a.id);
console.log(`axe: ${violations.length} violation groups`);
for (const v of violations) console.log(` ${v.page}@${v.width}/${v.motion} ${v.id} (${v.impact}) ×${v.nodes.length}: ${v.nodes[0].target}`);
for (const k of report.keyboard) console.log(`kbd ${k.page}@${k.width}: ${k.stops} stops, first «${k.first}», noRing ${k.noRing.length}, offscreen ${k.offscreen.length}, <24px ${k.under24.length}`);
