// Stage 10.4.1 (C02): two real browser captures for the Agent Ops Home cover, from the frozen G7.1.1 runtime
// (Agent-ops-console 1f18f04a on 127.0.0.1:5491, synthetic fixtures). Crops follow DOM boundaries only.
// A = the review queue, captured narrower so the queue card fills a 2:1 cover.
// B = Run Detail: the commitment, the finding, the conversation with the 09:20 reply and the trace with KB-118.
// Usage: node scripts/stage-10-4-1/ao-cover-variants.mjs [A|B]   → D:/Claude-private/Stage-10-4-1-evidence/cover-variants/
import { chromium } from 'file:///D:/Claude-projects/Agent-ops-console-g71/node_modules/playwright/index.mjs';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const AO = 'http://127.0.0.1:5491/shift-board/';
const out = 'D:/Claude-private/Stage-10-4-1-evidence/cover-variants';
await mkdir(out, { recursive: true });
const only = process.argv[2];
const browser = await chromium.launch();

async function shoot(id, viewport, url, crop, touch = false) {
  const context = await browser.newContext({ viewport: { width: viewport[0], height: viewport[1] }, deviceScaleFactor: 2, hasTouch: touch, isMobile: touch, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.mouse.move(viewport[0] - 2, 2).catch(() => {});
  const r = await page.evaluate(crop);
  const shot = await page.screenshot({ fullPage: true });
  const box = { left: Math.round(r.x * 2), top: Math.round(r.y * 2), width: Math.round((r.right - r.x) * 2), height: Math.round((r.bottom - r.y) * 2) };
  await sharp(shot).extract(box).png().toFile(`${out}/${id}.png`);
  console.log(id, box.width, '×', box.height, (box.width / box.height).toFixed(2));
  await context.close();
}

for (const locale of ['en', 'ru']) {
  if (!only || only === 'A') {
    await shoot(`A-queue-${locale}`, [760, 640], `${AO}?lang=${locale}&screen=queue`, () => {
      // The queue card itself (header, shift tile, both rows) with the page field around it.
      const r = document.querySelector('main .sb-rq').getBoundingClientRect(), pad = Math.min(12, r.x);
      return { x: r.x - pad, y: r.y + scrollY - pad, right: r.right + pad, bottom: r.bottom + scrollY + pad };
    });
  }
  if (!only || only === 'B') {
    await shoot(`B-run-${locale}`, [1280, 800], `${AO}?lang=${locale}&screen=run&run=run-24a8-0920`, () => {
      // From the commitment to the end of the conversation and trace lanes: whole blocks, no verdict form.
      const body = document.querySelector('main .sb-run-body').getBoundingClientRect();
      const conv = document.querySelector('main .sb-conversation').getBoundingClientRect();
      return { x: body.x + 1, y: body.y + scrollY, right: body.right - 1, bottom: conv.bottom + scrollY };
    });
    // Phone: the commitment and the finding — the same subject, legible at full width, cut on the card's own lines.
    await shoot(`B-run-${locale}-mobile`, [390, 844], `${AO}?lang=${locale}&screen=run&run=run-24a8-0920`, () => {
      const commitment = document.querySelector('main .sb-commitment').getBoundingClientRect();
      const finding = document.querySelector('main .sb-finding').getBoundingClientRect();
      return { x: commitment.x + 1, y: commitment.y + scrollY, right: commitment.right - 1, bottom: finding.bottom + scrollY - 1 };
    }, true);
  }
}
await browser.close();
