// Stage 14.4: Lighthouse (mobile and desktop presets) on the ten public pages served from a local dist.
// Local server = no CDN and no compression, so performance is a floor, not the production number.
// Usage: node scripts/stage-14-4/lighthouse.mjs <dist> <outdir>
// Env: LIGHTHOUSE_BIN (lighthouse cli.js), CHROME_PATH (Chromium binary).
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const [dist = 'dist', out = 'D:/Claude-private/Stage-14-4-qa/lighthouse'] = process.argv.slice(2);
const port = 4642;
const pages = { home: '/', 'ru-home': '/ru/', about: '/about/', 'ru-about': '/ru/about/', pp: '/work/partner-portal/', 'ru-pp': '/ru/work/partner-portal/', learn: '/work/learn/', 'ru-learn': '/ru/work/learn/', ao: '/work/agent-ops/', 'ru-ao': '/ru/work/agent-ops/' };
mkdirSync(out, { recursive: true });
const server = spawn(process.execPath, ['scripts/stage-10/static-server.mjs', dist, String(port)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const rows = [];
try {
  for (const preset of ['mobile', 'desktop']) {
    for (const [name, route] of Object.entries(pages)) {
      const file = `${out}/${name}-${preset}.json`;
      const args = [process.env.LIGHTHOUSE_BIN, `http://127.0.0.1:${port}${route}`, '--output=json', `--output-path=${file}`, '--quiet', '--chrome-flags=--headless=new --no-sandbox', '--only-categories=performance,accessibility,best-practices,seo'];
      if (preset === 'desktop') args.push('--preset=desktop');
      try { execFileSync(process.execPath, args, { stdio: 'pipe', timeout: 180000 }); } catch (e) { rows.push({ name, preset, error: String(e.stderr ?? e.message).slice(0, 200) }); continue; }
      const r = JSON.parse(readFileSync(file, 'utf8'));
      const a = r.audits;
      const row = { name, preset, perf: Math.round(r.categories.performance.score * 100), a11y: Math.round(r.categories.accessibility.score * 100), bp: Math.round(r.categories['best-practices'].score * 100), seo: Math.round(r.categories.seo.score * 100), lcp: a['largest-contentful-paint'].displayValue, cls: a['cumulative-layout-shift'].displayValue, tbt: a['total-blocking-time'].displayValue, fcp: a['first-contentful-paint'].displayValue, failed: Object.values(r.categories).flatMap(c => c.auditRefs).map(x => a[x.id]).filter(x => x && x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative' && x.scoreDisplayMode !== 'notApplicable' && x.scoreDisplayMode !== 'manual').map(x => x.id) };
      rows.push(row);
      console.log(`${name} ${preset}: perf ${row.perf} a11y ${row.a11y} bp ${row.bp} seo ${row.seo} · LCP ${row.lcp} CLS ${row.cls} TBT ${row.tbt} · below 0.9: ${[...new Set(row.failed)].join(', ') || '-'}`);
    }
  }
} finally { server.kill(); }
writeFileSync(`${out}/summary.json`, JSON.stringify(rows, null, 2));
