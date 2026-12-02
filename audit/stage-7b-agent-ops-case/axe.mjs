// Stage 7B · axe-core WCAG 2.x A/AA on the Agent Ops case and Home (review runtime).
// node axe.mjs <baseURL> <outJson>   (PLAYWRIGHT_FROM -> node_modules with playwright and axe-core)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const require = createRequire(process.env.PLAYWRIGHT_FROM + '/');
const { chromium } = require('playwright');
const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const [base, out] = process.argv.slice(2);
const browser = await chromium.launch();
const rows = [];
for (const route of ['/work/agent-ops-console/', '/ru/work/agent-ops-console/', '/', '/ru/']) {
  for (const width of [1440, 360]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(base + route, { waitUntil: 'networkidle' });
    await page.addScriptTag({ content: axe });
    const result = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }));
    rows.push({ route, width, violations: result.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => n.target.join(' ')) })), passes: result.passes.length });
    await page.close();
  }
}
await browser.close();
writeFileSync(out, JSON.stringify(rows, null, 2));
for (const r of rows) console.log(r.route, r.width, 'violations=' + r.violations.length, r.violations.map(v => v.id + ':' + v.nodes.length).join(' '), 'passes=' + r.passes);
