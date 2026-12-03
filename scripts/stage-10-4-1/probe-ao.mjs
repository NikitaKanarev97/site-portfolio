import { chromium } from 'file:///D:/Claude-projects/Agent-ops-console-g71/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +(process.argv[3]||1280), height: 800 } });
await p.goto(process.argv[2], { waitUntil: 'networkidle' });
console.log(JSON.stringify(await p.evaluate(() => {
  const out = []; const walk = (el, d) => { if (d > 5) return; for (const c of el.children) { const r = c.getBoundingClientRect(); if (r.height > 40) out.push([d, c.tagName, c.className.toString().slice(0, 40), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height), c.textContent.trim().slice(0, 40)]); walk(c, d + 1); } };
  walk(document.querySelector('main'), 0); return out; })).replace(/\],\[/g, ']\n['));
await b.close();
