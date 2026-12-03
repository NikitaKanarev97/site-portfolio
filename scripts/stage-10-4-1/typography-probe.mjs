// Stage 10.4.1: the Stage 10 probe, plus: a short word that closes a clause (followed by : ; ! ? …) is not
// hanging — «задавал не я: / система» is a correct break. Usage as before.
// Usage: node scripts/stage-10/typography-probe.mjs <baseUrl> <out.json>
import { chromium } from 'file:///D:/Claude-projects/Agent-ops-console-g71/node_modules/playwright/index.mjs';
import { writeFile } from 'node:fs/promises';

const base = process.argv[2] ?? 'http://127.0.0.1:4610';
const out = process.argv[3];
const routes = ['/', '/work/partner-portal/', '/work/agent-ops/', '/work/learn/', '/about/'];
const widths = [1440, 1280, 1180, 1024, 900, 768, 600, 480, 414, 390, 375, 360, 340, 320];
const browser = await chromium.launch();
const findings = [];
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const locale of ['en', 'ru']) for (const route of routes) {
    const url = base + (locale === 'ru' ? '/ru' : '') + route;
    await page.goto(url, { waitUntil: 'networkidle' });
    const found = await page.evaluate(locale => {
      const short = /^(а|в|во|и|к|ко|о|об|с|со|у|я|на|по|за|из|от|до|не|ни|но|же|ли|для|при|без|над|под|про|что|как|или|то)$/i;
      const blocks = [...document.querySelectorAll('main h1,main h2,main h3,main p,main a,main dt,main dd,main li,main figcaption,main summary,main button,footer p,footer a,header a')]
        .filter(el => el.getBoundingClientRect().width > 0 && !el.closest('[hidden]') && getComputedStyle(el).visibility !== 'hidden');
      const result = [];
      for (const el of blocks) {
        // Words with their per-character line tops, in reading order.
        const words = [];
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
          if (node.parentElement.closest('svg')) continue;
          for (const m of node.textContent.matchAll(/[\p{L}\p{N}][\p{L}\p{N}'’.,-]*/gu)) {
            const range = document.createRange();
            const tops = [];
            for (let k = m.index; k < m.index + m[0].length; k++) {
              range.setStart(node, k); range.setEnd(node, k + 1);
              const rect = range.getClientRects()[0];
              if (rect && rect.width) tops.push(Math.round(rect.top));
            }
            if (tops.length) words.push({ text: m[0], first: tops[0], last: tops.at(-1), split: new Set(tops).size > 1, after: node.textContent[m.index + m[0].length] ?? '' });
          }
        }
        for (let i = 0; i < words.length; i++) {
          const w = words[i];
          const label = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 70);
          if (w.split) result.push({ kind: 'split-word', word: w.text, tag: el.tagName, text: label });
          const next = words[i + 1];
          const bare = w.text.replace(/[.,]$/, '');
          if (locale === 'ru' && next && next.first > w.last + 2 && short.test(bare) && bare === w.text && !/[:;!?…]/.test(w.after))
            result.push({ kind: 'hanging-short-word', word: w.text, before: next.text, tag: el.tagName, text: label });
        }
      }
      return result;
    }, locale);
    // Deduplicate nested blocks (a inside p).
    const seen = new Set();
    for (const f of found) {
      const key = f.kind + f.word + (f.before ?? '') + f.text.slice(0, 30);
      if (seen.has(key)) continue;
      seen.add(key);
      findings.push({ width, url: url.replace(base, ''), ...f });
    }
  }
  await page.close();
}
await browser.close();
const summary = {};
for (const f of findings) summary[f.kind] = (summary[f.kind] ?? 0) + 1;
console.log(summary);
for (const f of findings.filter(f => f.kind === 'split-word')) console.log(f.width, f.url, f.word, '|', f.text);
if (out) await writeFile(out, JSON.stringify({ summary, findings }, null, 2));
