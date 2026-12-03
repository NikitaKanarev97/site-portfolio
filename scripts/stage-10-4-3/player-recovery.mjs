import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import axe from 'axe-core';
import { chromium, firefox, webkit } from 'playwright';
import { serveBuild } from './serve-build.mjs';

const [dist = 'dist', output = '.tmp/player-recovery', ...options] = process.argv.slice(2);
const baseline = options.includes('--baseline');
const pairs = options.includes('--pairs');
const selectedEngine = options.find(option => !option.startsWith('--'));
const engines = { chromium, firefox, webkit };
const locales = ['en', 'ru'];
const widths = [1440, 390];
const pairWidths = [1440, 1280, 1100, 1024, 900, 768, 390, 360, 320];
const labels = {
  en: { play: 'Play walkthrough', retry: 'Retry playback', loading: 'Loading video…', error: 'The video could not load.' },
  ru: { play: 'Смотреть видео', retry: 'Повторить запуск', loading: 'Загрузка видео…', error: 'Не удалось загрузить видео.' },
};
const server = await serveBuild(dist);
const route = locale => server.url + (locale === 'ru' ? '/ru' : '') + '/work/learn/';
const playerResults = [];
const pairResults = [];
const axes = [];

await mkdir(output, { recursive: true });

async function assertFocus(locator) {
  await locator.evaluate(element => {
    if (document.activeElement !== element) {
      throw new Error(`Expected focus on ${element.outerHTML.slice(0, 150)}, got ${document.activeElement?.outerHTML.slice(0, 150)}`);
    }
  });
}

async function readPlayer(player) {
  return player.evaluate(element => {
    const video = element.querySelector('video');
    const error = element.querySelector('[data-video-error]');
    const status = element.querySelector('[data-video-status]');
    const button = element.querySelector('[data-video-play]');
    return {
      action: button.getClientRects().length ? button.innerText.trim().replace(/\s+/g, ' ') : '',
      error: error.getClientRects().length ? error.textContent.trim() : '',
      status: status.textContent.trim(),
      focus: document.activeElement?.tagName,
      source: video.getAttribute('src'),
      controls: video.controls,
      decodedWidth: video.videoWidth,
      time: video.currentTime,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
}

async function waitForPlayback(player) {
  const video = player.locator('video');
  await video.page().waitForFunction(element =>
    element.controls && !element.paused && element.videoWidth > 0 && element.currentTime > 0.3,
  await video.elementHandle());
  return readPlayer(player);
}

async function clickPoster(video) {
  await video.scrollIntoViewIfNeeded();
  const box = await video.boundingBox();
  assert.ok(box);
  // Hit-test a point inside the image. The visible button itself is below the picture.
  await video.page().mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

async function checkAxe(page, identity, state) {
  const result = await page.evaluate(() => window.axe.run(document, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
  }));
  const findings = results => results.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }));
  const row = { ...identity, state, violations: findings(result.violations), incomplete: findings(result.incomplete), passes: result.passes.length };
  axes.push(row);
  assert.deepEqual(row.violations, [], 'axe violations');
}

async function observePlayer(newPage, identity) {
  const { engine, locale, width } = identity;
  const consoleErrors = [];
  const media404Diagnostics = [];
  const pageErrors = [];
  let asset;
  let page;
  const requestStart = server.requests.length;
  const capture = async (player, state) => {
    if (engine !== 'chromium') return;
    const name = `${locale}-${width}-${state}`;
    await player.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.screenshot({ path: join(output, `${name}-viewport.png`) });
    await player.screenshot({ path: join(output, `${name}.png`) });
  };
  const open = async () => {
    // Separate independent scenarios so a decoded video from the normal run cannot satisfy the 404 run.
    await page?.close();
    page = await newPage();
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('console', message => {
      if (message.type() !== 'error') return;
      const diagnostic = message.text();
      const isInjected = asset && (message.location().url.endsWith(asset) || diagnostic.includes(asset))
        && /404|load failed/i.test(diagnostic);
      (isInjected ? media404Diagnostics : consoleErrors).push(diagnostic);
    });
    assert.equal((await page.goto(route(locale))).status(), 200);
    const player = page.locator('portfolio-player:visible').first();
    await player.locator('[data-video-play]').waitFor();
    await player.locator('video').scrollIntoViewIfNeeded();
    return player;
  };
  const copy = labels[locale];
  let player = await open();
  asset = await player.getAttribute('data-src');
  assert.ok(asset?.endsWith('.mp4'));
  const initial = await readPlayer(player);
  assert.ok(initial.action.startsWith(copy.play));
  assert.equal(initial.source, null);
  assert.equal(server.requests.length, requestStart);

  server.setFault(asset, false);
  await player.locator('[data-video-play]').focus();
  await page.keyboard.press('Enter');
  const normal = await waitForPlayback(player);
  assert.equal(normal.source, asset);
  assert.equal(normal.error, '');
  await capture(player, 'normal');

  player = await open();
  const action = player.locator('[data-video-play]');
  const video = player.locator('video');
  const next = page.locator('details.learning__comparison summary');
  const error = player.locator('[data-video-error]');
  const status = player.locator('[data-video-status]');
  const waitForError = async () => {
    try {
      await page.waitForFunction(
        ({ element, expected }) => element.getClientRects().length && element.textContent.trim().replace(/\s+/g, ' ').startsWith(expected),
        { element: await page.locator('portfolio-player:visible [data-video-error]').elementHandle(), expected: copy.error },
      );
    } catch (error) {
      throw new Error(JSON.stringify({ state: await readPlayer(player), requests: server.requests.slice(requestStart) }), { cause: error });
    }
  };
  const waitForAction = () => action.waitFor({ state: 'visible' });

  server.setFault(asset, true);
  await action.focus();
  await page.keyboard.press('Enter');
  await waitForError();
  const firstError = await readPlayer(player);
  assert.equal(firstError.source, null);
  assert.equal(firstError.controls, false);
  assert.ok(server.requests.slice(requestStart).some(entry => entry.pathname === asset && entry.status === 404));
  await capture(player, 'error');

  if (baseline) {
    assert.equal(firstError.action, '');
    await assertFocus(error);
    await page.keyboard.press('Tab');
    await assertFocus(next);
    server.setFault(asset, false);
    await clickPoster(video);
    const recovered = await waitForPlayback(player);
    assert.equal(recovered.source, asset);
    assert.equal(recovered.error, firstError.error);
    await capture(player, 'recovered');
    return { initial, normal, firstError, recovered, requests: server.requests.slice(requestStart), pageErrors, consoleErrors, media404Diagnostics };
  }

  await waitForAction();
  assert.equal(firstError.error, copy.error);
  assert.ok(firstError.action.startsWith(copy.retry));
  await assertFocus(action);
  await page.keyboard.press('Tab');
  await assertFocus(next);
  await page.keyboard.press('Shift+Tab');
  await assertFocus(action);
  await page.keyboard.press('Shift+Tab');
  const unexpectedFocus = await player.evaluate(element =>
    element.contains(document.activeElement) ? document.activeElement.outerHTML.slice(0, 200) : null,
  );
  assert.equal(unexpectedFocus, null, 'Reverse navigation must leave the player from its first action');
  await action.focus();
  await page.addScriptTag({ content: axe.source });
  await checkAxe(page, identity, 'error');

  // Hold real network responses at the server to observe loading before the browser can play.
  const secondRequest = server.requests.length;
  const releaseFailure = server.hold(asset, true);
  let retryLoading;
  try {
    await page.keyboard.press('Enter');
    const loading = await readPlayer(player);
    assert.equal(loading.status, copy.loading);
    assert.equal(loading.error, copy.error);
    assert.equal(loading.action, '');
    assert.equal(loading.controls, false);
    await assertFocus(status);
    await capture(player, 'loading');
    await page.keyboard.press('Tab');
    await assertFocus(next);
    retryLoading = loading;
  } finally {
    releaseFailure();
  }
  await waitForAction();
  const repeatedError = await readPlayer(player);
  assert.equal(repeatedError.error, copy.error);
  assert.equal(repeatedError.source, null);
  assert.ok(server.requests.slice(secondRequest).some(entry => entry.pathname === asset && entry.status === 404));
  await assertFocus(next);
  await page.keyboard.press('Shift+Tab');
  await assertFocus(action);

  const recoveryRequest = server.requests.length;
  const releaseRecovery = server.hold(asset, false);
  try {
    await clickPoster(video);
    const loading = await readPlayer(player);
    assert.equal(loading.error, copy.error);
    assert.equal(loading.status, copy.loading);
    assert.equal(loading.controls, false);
    await assertFocus(status);
  } finally {
    releaseRecovery();
  }
  const recovered = await waitForPlayback(player);
  assert.equal(recovered.source, asset);
  assert.equal(recovered.error, '');
  assert.equal(recovered.status, '');
  assert.equal(recovered.action, '');
  await assertFocus(video);
  await capture(player, 'recovered');
  assert.ok(server.requests.slice(recoveryRequest).some(entry => entry.pathname === asset && [200, 206].includes(entry.status)));
  await checkAxe(page, identity, 'playing');

  // Successful recovery also works with the keyboard, without using the poster.
  player = await open();
  server.setFault(asset, true);
  await player.locator('[data-video-play]').focus();
  await page.keyboard.press('Enter');
  await waitForError();
  server.setFault(asset, false);
  await assertFocus(player.locator('[data-video-play]'));
  await page.keyboard.press('Enter');
  const keyboardRecovery = await waitForPlayback(player);
  assert.equal(keyboardRecovery.source, asset);
  assert.equal(keyboardRecovery.error, '');
  await assertFocus(player.locator('video'));

  for (const state of [initial, normal, firstError, retryLoading, repeatedError, recovered, keyboardRecovery]) {
    assert.equal(state.overflow, 0);
  }
  assert.deepEqual(pageErrors, []);
  assert.deepEqual(consoleErrors, []);
  return {
    initial, normal, firstError, retryLoading, repeatedError, recovered, keyboardRecovery,
    requests: server.requests.slice(requestStart), pageErrors, consoleErrors, media404Diagnostics,
  };
}

async function observePair(newPage, identity) {
  const page = await newPage();
  const { engine, locale, width } = identity;
  assert.equal((await page.goto(route(locale))).status(), 200);
  const details = page.locator('details.learning__comparison');
  await details.locator('summary').click();
  for (const image of await details.locator('.learning__pair img').all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(element => element.decode());
  }
  const data = await details.evaluate(element => ({
    expanded: element.open,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    images: [...element.querySelectorAll('.learning__pair img')].map(image => ({
      asset: new URL(image.currentSrc).pathname.split('/').pop(),
      naturalWidth: image.naturalWidth,
      renderedWidth: image.getBoundingClientRect().width,
      density: image.naturalWidth / image.getBoundingClientRect().width,
    })),
  }));
  const ok = data.expanded && data.overflow === 0 && data.images.length === 2
    && data.images.every(image => image.renderedWidth > 0 && image.density >= 1);
  if (engine === 'chromium' && widths.includes(width)) {
    await details.screenshot({ path: join(output, `learn-pair-${locale}-${width}.png`) });
  }
  assert.ok(ok, JSON.stringify(data));
  return { ...data, ok };
}

try {
  for (const [engine, type] of Object.entries(engines)) {
    if (selectedEngine && selectedEngine !== engine) continue;
    const browser = await type.launch();
    try {
      const checks = [[observePlayer, widths, playerResults]];
      if (pairs) checks.push([observePair, pairWidths, pairResults]);
      for (const [check, dimensions, results] of checks) {
        for (const locale of locales) for (const width of dimensions) {
          const identity = { engine, version: browser.version(), locale, width };
          const pages = [];
          const newPage = async () => {
            const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 }, reducedMotion: 'reduce' });
            page.setDefaultTimeout(7000);
            pages.push(page);
            return page;
          };
          try {
            results.push({ ...identity, ...await check(newPage, identity), pass: true });
          } catch (error) {
            results.push({ ...identity, failure: error.stack, pass: false });
            console.error(`${engine} ${locale} ${width} ${check.name}: ${error.message}`);
            process.exitCode = 1;
          } finally {
            await Promise.all(pages.filter(page => !page.isClosed()).map(page => page.close()));
          }
        }
      }
      console.log(`${engine} ${browser.version()}: player ${playerResults.filter(row => row.engine === engine && row.pass).length}/4`);
      await writeFile(join(output, 'player-observations.json'), JSON.stringify(playerResults, null, 2));
      if (!baseline) await writeFile(join(output, 'axe.json'), JSON.stringify(axes, null, 2));
      if (pairs) await writeFile(join(output, 'learn-pair-check.json'), JSON.stringify(pairResults, null, 2));
    } finally {
      await browser.close();
    }
  }
} finally {
  await server.close();
}
