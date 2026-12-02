import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [origin, output, playwrightPath, axePath] = process.argv.slice(2);
const agentRuOnly = process.env.STAGE9_MATRIX_ONLY === 'agent-ru';
const { chromium } = await import(pathToFileURL(resolve(playwrightPath)).href);
const browser = await chromium.launch({ channel: 'chrome' });
const lock = JSON.parse(await readFile('src/data/portfolio-media.json', 'utf8'));
const learn = JSON.parse(await readFile('audit/stage-8b-learn-case-closure/MEDIA-MANIFEST.json', 'utf8'));
const cases = { home: '/', portal: '/work/partner-portal/', agent: '/work/agent-ops/', learn: '/work/learn/', about: '/about/' };
const next = { portal: 'agent', agent: 'learn', learn: 'portal' };
const language = ['en', 'ru'];
const shots = [[1440, 900], [390, 844]];
const route = (locale, page) => (locale === 'ru' ? '/ru' : '') + cases[page];
const result = { browser: browser.version(), origin, matrix: [], playback: [], media: [], links: [], failures: [] };
const hashes = new Map(learn.assets.map(asset => [asset.destinationPath.slice('public'.length), asset.sha256]));
for (const [id, asset] of Object.entries(lock.assets)) {
  hashes.set(`/__portfolio-media/${id}.${asset.member.split('.').at(-1)}`, asset.sha256);
}
await mkdir(`${output}/frames`, { recursive: true });
const hash = data => createHash('sha256').update(data).digest('hex');

async function check(group, name, test) {
  try { result[group].push({ name, ...await test() }); }
  catch (error) {
    result.failures.push({ group, name, error: error.message });
    console.error(error.message);
  }
  console.log(`${group} ${name} ${result.failures.some(f => f.name === name && f.group === group) ? 'FAIL' : 'OK'}`);
}

async function visit(locale, kind, width, height, work) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce', isMobile: width <= 390, hasTouch: width <= 390 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', item => { if (item.type() === 'error') errors.push(item.text()); });
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  page.on('requestfailed', request => { if (request.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(request.url()); });
  try {
    assert.equal((await page.goto(origin + route(locale, kind))).status(), 200);
    await page.evaluate(() => document.fonts.ready);
    const data = await work(page);
    assert.deepEqual(errors, [], 'Browser console and network');
    return data;
  } finally { await page.close(); }
}

const center = element => element.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
async function loadImagesByScrolling(page) {
  const images = page.locator('main img:not([data-image-full]):visible');
  await page.mouse.move(8, 200);
  let position = await page.evaluate(() => scrollY);
  while (await page.evaluate(() => scrollY + innerHeight < document.documentElement.scrollHeight - 1)) {
    await page.mouse.wheel(0, Math.floor(page.viewportSize().height * 0.7));
    await page.waitForFunction(previous => scrollY > previous, position);
    position = await page.evaluate(() => scrollY);
    await images.evaluateAll(nodes => Promise.all(nodes.filter(img => {
      const { top, bottom } = img.getBoundingClientRect();
      return top < innerHeight && bottom > 0;
    }).map(img => img.decode())));
  }
  await images.evaluateAll(nodes => Promise.all(nodes.map(img => img.decode())));
  await page.evaluate(async () => {
    scrollTo({ top: 0, behavior: 'instant' });
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

async function snapshot(locale, kind, width, height, capture) {
  return visit(locale, kind, width, height, async page => {
    const name = `${kind}-${locale}-${width}`;
    await loadImagesByScrolling(page);
    const state = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      view: innerWidth,
      overflow: document.documentElement.scrollWidth - innerWidth,
      h1: [...document.querySelectorAll('h1')].map(e => e.textContent.trim()),
      font: getComputedStyle(document.querySelector('h1')).fontFamily,
      canonical: document.querySelector('link[rel=canonical]')?.href,
      alt: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(e => [e.hreflang, e.href]),
      og: document.querySelector('meta[property="og:image"]')?.content,
      ogLocale: document.querySelector('meta[property="og:locale"]')?.content,
      fallback: document.querySelectorAll('.portfolio-media-unavailable, .portfolio-player__missing').length,
      header: [...document.querySelectorAll('.portfolio-nav a')].filter(a => a.checkVisibility()).map(a => [a.textContent.trim(), Math.round(a.getBoundingClientRect().height)]),
      motion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      article: document.querySelector('[data-composition]')?.dataset.composition,
      words: document.querySelector('[data-composition]')?.innerText.trim().split(/\s+/).length,
    }));
    assert.equal(state.lang, locale);
    assert.equal(state.view, width);
    assert.equal(state.overflow, 0);
    assert.equal(state.h1.length, 1);
    assert.match(state.font, /Onest/i);
    assert.equal(state.fallback, 0);
    assert.ok(state.motion);
    assert.ok(state.header.length >= 5 && state.header.every(([, height]) => height >= 44), JSON.stringify(state.header));
    assert.equal(state.canonical, 'https://kanarev.com' + route(locale, kind));
    assert.deepEqual(state.alt, [['en', 'https://kanarev.com' + route('en', kind)], ['ru', 'https://kanarev.com' + route('ru', kind)], ['x-default', 'https://kanarev.com' + route('en', kind)]]);
    assert.equal(state.ogLocale, locale === 'ru' ? 'ru_RU' : 'en_US');
    assert.ok((await page.request.get(origin + new URL(state.og).pathname)).ok());
    const opposite = locale === 'en' ? 'ru' : 'en';
    const switchHref = await page.locator(`[data-portfolio-language][hreflang=${opposite}]`).getAttribute('href');
    assert.equal(new URL(switchHref, origin).pathname, route(opposite, kind));
    if (kind === 'home') {
      assert.deepEqual(await page.locator('main a[href*="/work/"]').evaluateAll(links => links.map(a => a.getAttribute('href'))), ['portal', 'agent', 'learn'].map(k => route(locale, k)));
    }
    if (next[kind]) assert.equal(await page.locator(`main a[href="${route(locale, next[kind])}"]`).count(), 1);
    if (capture) {
      for (const [label, fullPage] of [['fold', false], ['full', true]]) {
        await page.screenshot({ path: `${output}/frames/${name}-${label}.jpg`, fullPage, type: 'jpeg', quality: 90, animations: 'disabled' });
      }
      if (axePath) {
        await page.addScriptTag({ path: axePath });
        state.axe = await page.evaluate(async () => {
          const { violations, incomplete } = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } });
          const summarize = items => items.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) }));
          return { violations: summarize(violations), incomplete: summarize(incomplete) };
        });
        assert.equal(state.axe.violations.length, 0, JSON.stringify(state.axe.violations));
      }
    }
    return { ...state, width, height };
  });
}

try {
  for (const locale of agentRuOnly ? ['ru'] : language) {
    for (const kind of agentRuOnly ? ['agent'] : Object.keys(cases)) {
      for (const [width, height] of shots) {
        await check('matrix', `${kind}-${locale}-${width}`, () => snapshot(locale, kind, width, height, true));
      }
      if (kind !== 'about') {
        for (const [width, height] of [[360, 800], [768, 900], [320, 760]]) {
          await check('matrix', `${kind}-${locale}-${width}`, () => snapshot(locale, kind, width, height, false));
        }
      }
    }
  }
  if (!agentRuOnly) {
    await Promise.all(language.flatMap(locale => shots.map(([width, height]) => (async () => {
      for (const kind of ['portal', 'agent', 'learn']) {
        await check('playback', `${kind}-${locale}-${width}`, () => visit(locale, kind, width, height, async page => {
          const players = await page.locator('portfolio-player:visible').all();
          assert.equal(players.length, { portal: 3, agent: 2, learn: 1 }[kind]);
          const clips = [];
          for (const [index, player] of players.entries()) {
            const video = player.locator('video');
            const play = player.locator('[data-video-play]');
            const path = await player.getAttribute('data-src');
            const poster = await video.getAttribute('poster');
            const expected = {
              portal: ['catalog', 'resolution', 'purchase'].map(id => `/__portfolio-media/${id}-video${locale === 'ru' ? '-ru' : ''}.mp4`),
              agent: [5, 6].map(id => `/__portfolio-media/agent-clip-${id}-${locale}-${width === 390 ? 'mobile' : 'desktop'}.mp4`),
              learn: [`/media/case-learn-8b/clip-4-${locale}-${width}.mp4`],
            }[kind][index];
            assert.equal(path, expected);
            const posterSize = await video.evaluate(async element => {
              if (element.autoplay || element.controls || element.getAttribute('src') || !element.paused) throw new Error('Video started before explicit play');
              const image = new Image(); image.src = element.poster; await image.decode();
              return [image.naturalWidth, image.naturalHeight];
            });
            const posterResponse = await page.request.get(origin + poster);
            assert.equal(hash(await posterResponse.body()), hashes.get(poster));
            await center(video);
            await play.press('Enter');
            await page.waitForFunction(element => element.currentTime > 0.1 && !element.paused, await video.elementHandle());
            assert.equal(await video.evaluate(element => element === document.activeElement), true);
            await video.press('Space');
            await page.waitForFunction(element => element.paused, await video.elementHandle());
            if (width === 390) {
              await player.locator('[data-video-fullscreen]').click();
              await page.waitForFunction(() => document.fullscreenElement?.tagName === 'VIDEO');
              await page.evaluate(() => document.exitFullscreen());
              await page.waitForFunction(() => !document.fullscreenElement);
            }
            await center(video);
            const metadata = await video.evaluate(element => ({ dimensions: [element.videoWidth, element.videoHeight], declared: [element.width, element.height], duration: element.duration, rate: element.playbackRate, controls: element.controls }));
            assert.deepEqual(metadata.dimensions, metadata.declared);
            assert.equal(metadata.rate, 1);
            assert.ok(metadata.controls);
            const range = await page.request.get(origin + path, { headers: { Range: 'bytes=0-31' } });
            assert.equal(range.status(), 206);
            assert.ok(range.headers()['content-range']?.startsWith('bytes 0-31/'));
            if (kind !== 'portal') {
              await video.press('Space');
              await page.waitForFunction(element => element.ended, await video.elementHandle(), { timeout: 24000 });
            }
            clips.push({ path, poster, posterSize, ...metadata, ended: await video.evaluate(element => element.ended) });
          }
          return { clips };
        }));
      }
    })())));
    for (const locale of language) {
      for (const kind of Object.keys(cases)) {
        await check('links', `${kind}-${locale}`, () => visit(locale, kind, 390, 844, async page => {
          await page.keyboard.press('Tab');
          assert.equal(await page.locator(':focus').getAttribute('href'), '#main');
          await page.keyboard.press('Enter');
          await page.waitForFunction(() => document.activeElement === document.getElementById('main'));
          const anchors = await page.locator('a[href]').evaluateAll(links => [...new Set(links.map(a => a.getAttribute('href')))]);
          for (const href of anchors.filter(href => href.startsWith('#'))) assert.equal(await page.locator(`[id="${href.slice(1)}"]`).count(), 1, href);
          const viewer = page.locator('[data-image-open]:visible').first();
          if (await viewer.count()) {
            await viewer.press('Enter');
            const dialog = page.locator('dialog[open]');
            assert.equal(await dialog.count(), 1);
            await dialog.locator('[data-image-full]').evaluate(image => image.decode());
            await dialog.locator('[data-image-size]').press('Enter');
            assert.equal(await dialog.locator('[data-image-size]').getAttribute('aria-pressed'), 'true');
            await page.keyboard.press('Escape');
            await page.waitForFunction(() => document.activeElement?.hasAttribute('data-image-open'));
          }
          const id = { home: 'work', portal: 'decision', agent: 'evidence', learn: 'material', about: 'approach' }[kind];
          await page.evaluate(id => { location.hash = id; }, id);
          const opposite = locale === 'en' ? 'ru' : 'en';
          const toggle = page.locator(`[data-portfolio-language][hreflang=${opposite}]`);
          await page.waitForFunction(({ opposite, id }) => document.querySelector(`[data-portfolio-language][hreflang=${opposite}]`).hash === '#' + id, { opposite, id });
          await toggle.press('Enter');
          await page.waitForURL(origin + route(opposite, kind) + '#' + id);
          await page.waitForFunction(id => document.activeElement?.id === id, id);
          return { viewer: await viewer.count() > 0, anchor: id, internal: anchors.filter(h => h.startsWith('/')) };
        }));
      }
    }
    const request = await browser.newContext();
    for (const [path, expected] of hashes) {
      const response = await request.request.get(origin + path);
      await response.body().then(body => {
        if (!response.ok() || hash(body) !== expected) result.failures.push({ group: 'media', path, status: response.status() });
        else result.media.push({ path, sha256: expected, bytes: body.length });
      });
    }
    const urls = new Set(result.links.flatMap(item => item.internal));
    for (const locale of language) for (const slug of ['pawly', 'vet-clinic']) urls.add(`${locale === 'ru' ? '/ru' : ''}/work/${slug}/`);
    for (const href of urls) {
      const response = await request.request.get(origin + href);
      if (!response.ok()) result.failures.push({ group: 'internal link', href, status: response.status() });
    }
    await request.close();
  }
} finally {
  await browser.close();
  await writeFile(`${output}/browser.json`, JSON.stringify(result, null, 2) + '\n');
}
console.log(`Completed ${result.matrix.length} viewports, ${result.playback.length} player combinations, ${result.media.length} verified media, ${result.links.length} navigation checks, ${result.failures.length} failures`);
process.exitCode = Number(result.failures.length > 0);
