// Stage 13.2 · Agent Ops stills for the restored case page (owner permit 11.12.2026: all Shift Board materials).
// Source: Shift Board at Agent-ops-console 1f18f04 (G7.1.1), synthetic fixtures, Chromium, DPR 2, reduced motion.
//   (in the 1f18f04 checkout) npx vite --host 127.0.0.1 --port 5181 --strictPort
//   node scripts/stage-13-2/capture-agent-ops.mjs <path to the 1f18f04 checkout>
// Writes public/media/stage-13-2-ao/*.webp and prints a manifest for src/data/agent-ops-media.json.
import { createRequire } from 'node:module'
import { mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const product = resolve(process.argv[2] ?? 'D:/Codex-private/Stage-13.1-L/ao')
const require = createRequire(join(product, 'package.json'))
const { chromium } = require('playwright')
const sharp = createRequire(import.meta.url)('sharp')
const base = process.env.SCREEN_BASE_URL ?? 'http://127.0.0.1:5181'
const out = resolve('public/media/stage-13-2-ao')
await mkdir(out, { recursive: true })

const browser = await chromium.launch()
const manifest = {}
const sizes = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } }

async function open(kind, lang, query) {
  const mobile = kind === 'mobile'
  const page = await browser.newPage({
    viewport: sizes[kind], deviceScaleFactor: 2, reducedMotion: 'reduce',
    hasTouch: mobile, isMobile: mobile, locale: lang === 'ru' ? 'ru-RU' : 'en-US',
  })
  await page.goto(`${base}/shift-board/?${query}&lang=${lang}`)
  await page.locator('h1').first().waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(200)
  return page
}

// Crop to the content: from the top of the page to the lowest product surface plus one gutter.
async function save(page, name, { bottom, full = false } = {}) {
  const edge = await page.evaluate((selector) => {
    // The local audit log is a review aid under the product surface: the frame ends above it.
    const log = document.querySelector('.sb-log')
    const logTop = log ? log.getBoundingClientRect().top + scrollY : Infinity
    const nodes = [...document.querySelectorAll(selector)].filter((n) => !n.closest('.sb-log') && !n.contains(log))
    const bottomEdge = Math.max(...nodes.map((n) => n.getBoundingClientRect().bottom + scrollY))
    return Math.ceil(Math.min(bottomEdge + 24, logTop - 4))
  }, bottom)
  const width = page.viewportSize().width
  const png = await page.screenshot({ fullPage: full, animations: 'disabled', caret: 'hide',
    clip: { x: 0, y: 0, width, height: Math.min(edge, full ? 99999 : page.viewportSize().height) } })
  const file = `${name}.webp`
  // The log sits close under the sheet: extend the page field so the frame keeps a 24 px margin below the product.
  const { data } = await sharp(png).extract({ left: 0, top: (await sharp(png).metadata()).height - 1, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true })
  const field = { r: data[0], g: data[1], b: data[2], alpha: 1 }
  const info = await sharp(png).extend({ bottom: 40, background: field }).webp({ quality: 90 }).toFile(join(out, file))
  manifest[name] = { src: `/media/stage-13-2-ao/${file}`, width: info.width, height: info.height }
}

for (const lang of ['en', 'ru']) {
  for (const kind of ['desktop', 'mobile']) {
    const full = kind === 'mobile'
    let page = await open(kind, lang, 'screen=queue&review-fixture=expanded')
    await save(page, `ao-queue-${lang}-${kind}`, { bottom: '.sb-rq', full })
    await page.close()

    page = await open(kind, lang, 'screen=approvals')
    await save(page, `ao-approvals-${lang}-${kind}`, { bottom: 'main *', full })
    const review = page.locator('main button').filter({ hasText: /\$1,450|1\s450/ }).last()
    await review.scrollIntoViewIfNeeded()
    await review.click()
    const dialog = page.getByRole('dialog')
    await dialog.waitFor()
    await page.waitForTimeout(200)
    const box = await dialog.locator(':scope > *').first().boundingBox()
    const png = await page.screenshot({ animations: 'disabled', caret: 'hide',
      clip: kind === 'desktop'
        ? { x: box.x - 48, y: box.y - 48, width: box.width + 96, height: box.height + 96 }
        : { x: 0, y: 0, width: 390, height: 844 } })
    const name = `ao-final-check-${lang}-${kind}`
    const info = await sharp(png).webp({ quality: 90 }).toFile(join(out, `${name}.webp`))
    manifest[name] = { src: `/media/stage-13-2-ao/${name}.webp`, width: info.width, height: info.height }
    await page.close()
  }
}
await browser.close()
await writeFile(resolve('src/data/agent-ops-media.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(JSON.stringify(manifest, null, 1))
