// Firefox: phone cover density on Home at 390 after scrolling each lazy cover into view.
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
const require = createRequire('D:/Claude-projects/Agent-ops-console-g71/package.json');
const { firefox } = require('playwright');
const base = process.argv[2] ?? 'http://127.0.0.1:4613';
const browser = await firefox.launch();
const results = [];
for (const locale of ['en', 'ru']) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await page.goto(base + (locale === 'ru' ? '/ru/' : '/'), { waitUntil: 'networkidle' });
  for (const img of await page.locator('main img').all()) { await img.scrollIntoViewIfNeeded(); await page.waitForTimeout(300); }
  await page.waitForLoadState('networkidle');
  const covers = await page.evaluate(() => [...document.querySelectorAll('main img')].slice(0, 3).map(i => ({ src: i.currentSrc.split('/').pop(), density: +(i.naturalWidth / i.getBoundingClientRect().width).toFixed(2) })));
  results.push({ locale, covers, ok: covers.every(c => c.density >= 1.9) });
  await page.close();
}
await browser.close();
console.log(JSON.stringify(results));
if (process.argv[3]) await writeFile(process.argv[3], JSON.stringify(results, null, 2));
