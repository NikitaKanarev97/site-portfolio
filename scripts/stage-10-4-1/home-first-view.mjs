// Probe: is the flagship cover painted in the first 1440×900 viewport after load?
import { createRequire } from 'node:module';
const require = createRequire('D:/Claude-projects/Agent-ops-console-g71/package.json');
const pw = require('playwright');
const base = process.argv[2] ?? 'http://127.0.0.1:4613';
const engines = (process.argv[3] ?? 'chromium').split(',');
for (const engine of engines) {
  const browser = await pw[engine].launch();
  for (let run = 0; run < 3; run++) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    const samples = [];
    for (const t of [0, 600, 1200, 2500]) {
      if (t) await page.waitForTimeout(t - (samples.at(-1)?.t ?? 0));
      samples.push({ t, ...(await page.evaluate(() => {
        const img = document.querySelector('main img');
        const fig = img?.closest('[data-motion]');
        const cs = el => el ? getComputedStyle(el) : null;
        return { src: img?.currentSrc.split('/').pop(), complete: img?.complete, nw: img?.naturalWidth, loading: img?.loading,
          imgOpacity: cs(img)?.opacity, motion: fig?.dataset.motion, figOpacity: cs(fig)?.opacity, top: Math.round(img?.getBoundingClientRect().top) };
      })) });
    }
    console.log(engine, run, JSON.stringify(samples));
    await page.close();
  }
  await browser.close();
}
