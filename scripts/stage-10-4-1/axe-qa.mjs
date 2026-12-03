// Stage 10.4.1: axe-core (WCAG 2.0/2.1 A and AA rules) on every public portfolio route, EN/RU, 1440 and 390.
// Usage: node scripts/stage-10-4-1/axe-qa.mjs <baseUrl> <out.json>
import { chromium } from 'file:///D:/Claude-projects/Agent-ops-console-g71/node_modules/playwright/index.mjs';
import { readFile, writeFile } from 'node:fs/promises';

const base = process.argv[2] ?? 'http://127.0.0.1:4613';
const axe = await readFile('D:/Claude-projects/Agent-ops-console-g71/node_modules/axe-core/axe.min.js', 'utf8');
const routes = ['/', '/work/partner-portal/', '/work/agent-ops/', '/work/learn/', '/about/'];
const browser = await chromium.launch();
const report = [];
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage();
  for (const locale of ['en', 'ru']) for (const route of routes) {
    const url = base + (locale === 'ru' ? '/ru' : '') + route;
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
    await page.waitForTimeout(800);
    await page.addScriptTag({ content: axe });
    const r = await page.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }));
    const v = r.violations.map(x => ({ id: x.id, impact: x.impact, nodes: x.nodes.length, sample: x.nodes.slice(0, 2).map(n => n.target.join(' ')) }));
    report.push({ url, width: w, violations: v, passes: r.passes.length, incomplete: r.incomplete.map(x => x.id) });
    console.log(w, url.replace(base, ''), v.length ? JSON.stringify(v) : 'no violations', '· needs review:', r.incomplete.map(x => x.id).join(',') || '—');
  }
}
await browser.close();
if (process.argv[3]) await writeFile(process.argv[3], JSON.stringify(report, null, 2));
