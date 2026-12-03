// Learn before/after pair: open the details and measure image density and overflow in three engines.
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
const require = createRequire('D:/Claude-projects/Agent-ops-console-g71/package.json');
const pw = require('playwright');
const base = process.argv[2] ?? 'http://127.0.0.1:4613';
const results = [];
for (const engine of ['chromium', 'webkit', 'firefox']) {
  const browser = await pw[engine].launch();
  for (const width of [1440, 1280, 1100, 1024, 900, 768, 390, 360, 320]) for (const locale of ['en', 'ru']) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(base + (locale === 'ru' ? '/ru' : '') + '/work/learn/', { waitUntil: 'networkidle' });
    await page.locator('details.learning__comparison summary').click();
    await page.waitForTimeout(700);
    const r = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      density: [...document.querySelectorAll('.learning__pair img')].map(i => +(i.naturalWidth / i.getBoundingClientRect().width).toFixed(2)),
    }));
    results.push({ engine, width, locale, ...r, ok: r.overflow <= 0 && r.density.every(d => d >= 1) });
    await page.close();
  }
  await browser.close();
}
console.log(`${results.filter(r => r.ok).length}/${results.length} not upscaled, no overflow`);
if (process.argv[3]) await writeFile(process.argv[3], JSON.stringify(results, null, 2));
