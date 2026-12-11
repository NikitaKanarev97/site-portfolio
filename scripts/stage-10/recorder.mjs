// Stage 10: continuous browser capture of a real app with a visible, capture-only pointer.
//
// How it stays honest:
// - Frames come from the Chrome DevTools screencast of the live page: every composited frame is written with
//   its own timestamp and encoded at constant frame rate. Nothing is staged with screenshots or DOM swaps.
// - All input goes through Playwright mouse/touchscreen/keyboard, so the app receives real events.
// - The drawn pointer only listens to those events (pointermove/pointerdown/pointerup) and never handles input.
import { chromium } from 'file:///D:/Claude-projects/Agent-ops-console/node_modules/playwright/index.mjs';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const pointerScript = ({ touch }) => {
  const mount = () => {
    if (document.getElementById('__capture-pointer')) return;
    const host = document.createElement('div');
    host.id = '__capture-pointer';
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none;';
    const shadow = host.attachShadow({ mode: 'closed' });
    shadow.innerHTML = `
      <style>
        .p { position: fixed; left: 0; top: 0; pointer-events: none; will-change: transform; opacity: 0; transition: opacity 120ms; }
        .p.on { opacity: 1; }
        .arrow svg { display: block; filter: drop-shadow(0 1px 1.5px rgb(0 0 0 / .35)); transition: transform 90ms ease-out; transform-origin: 2px 2px; }
        .arrow.down svg { transform: scale(.86); }
        .ring { position: fixed; left: 0; top: 0; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%;
          border: 2px solid rgb(37 99 235 / .9); background: rgb(37 99 235 / .14); opacity: 0; transform: scale(.4); pointer-events: none; }
        .ring.go { animation: ring 420ms cubic-bezier(.2,.7,.3,1) forwards; }
        @keyframes ring { 0% { opacity: .95; transform: scale(.4); } 100% { opacity: 0; transform: scale(1.25); } }
        .finger { width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; background: rgb(17 24 39 / .22);
          border: 2px solid rgb(255 255 255 / .9); box-shadow: 0 1px 4px rgb(0 0 0 / .3); transition: opacity 160ms, transform 160ms; transform: scale(.7); }
        .finger.on { transform: scale(1); }
      </style>
      <div class="p arrow"><svg width="22" height="28" viewBox="0 0 22 28"><path d="M2 2 L2 22 L7.5 17 L11.2 25.5 L14.6 24 L10.9 15.7 L18 15.7 Z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></div>
      <div class="p finger"></div>
      <div class="ring"></div>`;
    document.documentElement.append(host);
    const arrow = shadow.querySelector('.arrow');
    const finger = shadow.querySelector('.finger');
    const ring = shadow.querySelector('.ring');
    const place = (el, x, y) => { el.style.transform = `translate(${x}px, ${y}px)`; };
    const saved = JSON.parse(sessionStorage.getItem('__capture-pointer') || 'null');
    if (saved && !touch) { place(arrow, saved.x, saved.y); arrow.classList.add('on'); }
    const remember = (x, y) => sessionStorage.setItem('__capture-pointer', JSON.stringify({ x, y }));
    const pulse = (x, y) => { place(ring, x, y); ring.classList.remove('go'); void ring.offsetWidth; ring.classList.add('go'); };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') { place(finger, e.clientX, e.clientY); return; }
      if (touch) return;
      place(arrow, e.clientX, e.clientY); arrow.classList.add('on'); remember(e.clientX, e.clientY);
    }, true);
    addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') { place(finger, e.clientX, e.clientY); finger.classList.add('on'); pulse(e.clientX, e.clientY); return; }
      if (touch) return;
      arrow.classList.add('down'); pulse(e.clientX, e.clientY);
    }, true);
    addEventListener('pointerup', e => {
      if (e.pointerType === 'touch') { setTimeout(() => finger.classList.remove('on'), 140); return; }
      arrow.classList.remove('down');
    }, true);
    addEventListener('pointercancel', () => finger.classList.remove('on'), true);
  };
  if (document.documentElement) mount(); else addEventListener('DOMContentLoaded', mount);
  addEventListener('DOMContentLoaded', mount);
};

const sleep = ms => new Promise(r => setTimeout(r, ms));
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export async function record({ name, url, viewport, dpr = 1.5, touch = false, locale = 'en-US', outDir, scenario, setup, fps = 30, trimStart = 0 }) {
  const raw = join(outDir, 'raw', name);
  await rm(raw, { recursive: true, force: true });
  await mkdir(join(raw, 'frames'), { recursive: true });
  // The flag makes the screencast deliver device pixels; the context density alone yields CSS-size frames.
  const browser = await chromium.launch({ args: ['--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none', `--force-device-scale-factor=${dpr}`] });
  const context = await browser.newContext({
    viewport, deviceScaleFactor: dpr, hasTouch: touch, isMobile: touch, locale, reducedMotion: 'no-preference',
    timezoneId: 'Europe/Moscow', colorScheme: 'light',
  });
  await context.addInitScript(pointerScript, { touch });
  const page = await context.newPage();
  if (setup) await setup(page, context);
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await sleep(600);

  const cdp = await context.newCDPSession(page);
  const frames = [];
  let t0 = null;
  cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
    const ts = metadata.timestamp;
    if (t0 === null) t0 = ts;
    const index = frames.length;
    frames.push(ts - t0);
    writeFile(join(raw, 'frames', `${String(index).padStart(5, '0')}.jpg`), Buffer.from(data, 'base64'));
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  const log = [];
  const started = Date.now();
  const mark = (action, detail = '') => log.push({ t: +((Date.now() - started) / 1000).toFixed(2), action, detail });

  // Pointer state lives here so every move starts where the last one ended.
  const pos = { x: viewport.width * 0.62, y: viewport.height * 0.72 };
  const api = {
    page, mark, sleep,
    async hold(ms, why = '') { mark('hold', `${ms} ms ${why}`); await sleep(ms); },
    async moveTo(x, y, { duration } = {}) {
      const dx = x - pos.x, dy = y - pos.y, dist = Math.hypot(dx, dy);
      const time = duration ?? Math.min(900, Math.max(260, 220 + dist * 0.9));
      const steps = Math.max(8, Math.round(time / 16));
      // Slight arc, like a hand: control point offset perpendicular to the path.
      const bend = Math.min(40, dist * 0.08) * (dx > 0 ? 1 : -1);
      const cx = pos.x + dx / 2 - (dy / (dist || 1)) * bend, cy = pos.y + dy / 2 + (dx / (dist || 1)) * bend;
      const from = { ...pos };
      for (let i = 1; i <= steps; i++) {
        const tick = Date.now();
        const t = ease(i / steps), u = 1 - t;
        const px = u * u * from.x + 2 * u * t * cx + t * t * x, py = u * u * from.y + 2 * u * t * cy + t * t * y;
        await page.mouse.move(px, py);
        const left = time / steps - (Date.now() - tick);
        if (left > 0) await sleep(left);
      }
      pos.x = x; pos.y = y;
    },
    async box(target) {
      const locator = typeof target === 'string' ? page.locator(target).first() : target;
      await locator.waitFor({ state: 'visible', timeout: 15000 });
      return locator.boundingBox();
    },
    async ensureVisible(target, { margin = 120 } = {}) {
      const b = await api.box(target);
      const vh = viewport.height;
      if (b.y >= margin && b.y + b.height <= vh - margin) return;
      const delta = b.y < margin ? b.y - margin : b.y + b.height - (vh - margin);
      const clean = await api.cleanDelta(delta, b);
      if (clean) await api.scroll(clean);
    },
    // Stage 13.1: a scroll never stops with a line of text under the frame's top edge (and, if it can,
    // the bottom edge). Picks the nearest delta within ±160 px that leaves a clear gap at the edge while
    // the target stays inside the frame.
    async cleanDelta(delta, b) {
      const vh = viewport.height;
      const { lines, y, max } = await page.evaluate(() => {
        const out = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        const pinned = el => { for (let e = el; e; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') return true; } return false; };
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          if (!n.textContent.trim() || !n.parentElement || pinned(n.parentElement)) continue;
          range.selectNodeContents(n);
          for (const r of range.getClientRects()) if (r.width > 1 && r.height > 1) out.push([r.top, r.bottom]);
        }
        return { lines: out, y: scrollY, max: document.documentElement.scrollHeight - innerHeight };
      });
      const gapTop = touch ? 6 : 3, gapBottom = touch ? 4 : 2, keep = 16;
      const cuts = (edge, gap) => lines.filter(([t, bt]) => t < edge + gap && bt > edge - gap).length;
      let best = { d: delta, cost: Infinity };
      for (let d = Math.round(delta) - 160; d <= Math.round(delta) + 160; d++) {
        if (y + d < 0 || y + d > max) continue;
        if (b.y - d < keep || b.y + b.height - d > vh - keep) continue;
        const cost = cuts(d, gapTop) * 1000 + cuts(d + vh, gapBottom) * 200 + Math.abs(d - delta);
        if (cost < best.cost) best = { d, cost };
      }
      if (best.cost >= 1000) mark('note', `no clean top edge near ${Math.round(delta)} px`);
      return best.cost === Infinity ? delta : best.d;
    },
    async hover(target, { dx = 0.5, dy = 0.5, pause = 220, label = '', margin } = {}) {
      await api.ensureVisible(target, { margin });
      // Phones have no hover: keep the beat (reading time) without moving a mouse.
      if (touch) { mark('read', label || String(target)); await sleep(pause); return; }
      const b = await api.box(target);
      await api.moveTo(b.x + b.width * dx, b.y + b.height * dy);
      mark('hover', label || String(target));
      await sleep(pause);
    },
    async click(target, { dx = 0.5, dy = 0.5, pause = 260, label = '', margin } = {}) {
      if (touch) return api.tap(target, { dx, dy, pause, label, margin });
      await api.hover(target, { dx, dy, pause: 200, label, margin });
      await page.mouse.down(); await sleep(95); await page.mouse.up();
      mark('click', label || String(target));
      await sleep(pause);
    },
    async tap(target, { dx = 0.5, dy = 0.5, pause = 300, label = '', margin } = {}) {
      await api.ensureVisible(target, { margin });
      // Wait until touch scrolling (including momentum) has settled before tapping.
      let b = await api.box(target);
      for (let i = 0; i < 20; i++) {
        await sleep(80);
        const next = await api.box(target);
        if (Math.abs(next.y - b.y) < 0.5) break;
        b = next;
      }
      const x = b.x + b.width * dx, y = b.y + b.height * dy;
      await sleep(180);
      await page.touchscreen.tap(x, y);
      pos.x = x; pos.y = y;
      mark('tap', label || String(target));
      await sleep(pause);
    },
    async type(text, { delay = 75 } = {}) {
      mark('type', text);
      await page.keyboard.type(text, { delay });
    },
    async press(key) { mark('key', key); await page.keyboard.press(key); },
    async scroll(delta, { duration } = {}) {
      const time = duration ?? Math.min(1400, Math.max(450, Math.abs(delta) * 1.1));
      mark('scroll', `${Math.round(delta)} px`);
      if (touch) {
        // Thumb drags through real touch events (touchStart → touchMove → touchEnd after a pause, so no fling).
        // Measured in Chromium: the page moves by the drag distance minus ~15 px of touch slop, so add it back.
        const goal = (await page.evaluate(() => scrollY)) + delta;
        for (let i = 0; i < 6; i++) {
          const left = goal - (await page.evaluate(() => scrollY));
          if (Math.abs(left) < 8) break;
          const stroke = Math.sign(left) * Math.min(Math.abs(left) + 15, viewport.height * 0.62);
          const x = Math.round(viewport.width * 0.64), y0 = Math.round(stroke > 0 ? viewport.height * 0.78 : viewport.height * 0.22);
          const steps = Math.max(14, Math.round(Math.abs(stroke) / 14));
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: y0 }] });
          for (let k = 1; k <= steps; k++) {
            const t = ease(k / steps);
            await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y0 - stroke * t }] });
            await sleep(16);
          }
          await sleep(110);
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
          await sleep(180);
          // The page did not move (the target lives in a fixed sheet or the page end is reached): stop dragging.
          if (Math.abs(goal - (await page.evaluate(() => scrollY)) - left) < 4) break;
        }
        // Stage 13.1: the drags stop within 8 px of the goal; a wheel tick (real input, invisible on a phone)
        // lands the last pixels, so the stop chosen by cleanDelta holds exactly.
        const rest = Math.round(goal - (await page.evaluate(() => scrollY)));
        if (rest && Math.abs(rest) < 8) { await page.mouse.wheel(0, rest); await sleep(120); }
        return;
      }
      const steps = Math.max(10, Math.round(time / 16));
      let done = 0;
      for (let i = 1; i <= steps; i++) {
        const tick = Date.now();
        const target = Math.round(delta * ease(i / steps));
        await page.mouse.wheel(0, target - done);
        done = target;
        const left = time / steps - (Date.now() - tick);
        if (left > 0) await sleep(left);
      }
      await sleep(120);
    },
    // Move the pointer off the result so the system response is not covered.
    async rest(dx, dy) { if (!touch) { mark('rest'); await api.moveTo(pos.x + dx, pos.y + dy, { duration: 420 }); } },
    async placePointer(x, y) { pos.x = x; pos.y = y; if (!touch) await page.mouse.move(x, y); },
  };

  await api.placePointer(pos.x, pos.y);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, everyNthFrame: 1,
    maxWidth: Math.round(viewport.width * dpr), maxHeight: Math.round(viewport.height * dpr) });
  await sleep(500);
  mark('start');
  await scenario(api);
  mark('end');
  await sleep(300);
  // Static holds produce no new frames, so the end comes from the clock (CDP timestamps are epoch seconds).
  const end = Date.now() / 1000 - t0;
  await cdp.send('Page.stopScreencast');
  await sleep(400);
  await browser.close();

  // Constant-rate encode from real frame timestamps (concat demuxer with per-frame durations).
  const lines = ['ffconcat version 1.0'];
  frames.forEach((ts, i) => {
    const next = i + 1 < frames.length ? frames[i + 1] : end;
    lines.push(`file 'frames/${String(i).padStart(5, '0')}.jpg'`, `duration ${Math.max(0.001, next - ts).toFixed(4)}`);
  });
  lines.push(`file 'frames/${String(frames.length - 1).padStart(5, '0')}.jpg'`);
  await writeFile(join(raw, 'frames.ffconcat'), lines.join('\n'));
  await writeFile(join(raw, 'actions.json'), JSON.stringify({ name, url, viewport, dpr, touch, locale, frames: frames.length, seconds: end, log }, null, 2));
  const rawMp4 = join(raw, `${name}-raw.mp4`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(raw, 'frames.ffconcat'), '-t', end.toFixed(3),
    '-vf', `fps=${fps},scale=trunc(iw/2)*2:trunc(ih/2)*2`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p', rawMp4]);
  const intervals = frames.slice(1).map((t, i) => t - frames[i]);
  const busy = intervals.filter(v => v < 0.2);
  console.log(name, `frames=${frames.length}`, `seconds=${end.toFixed(2)}`, `median gap while moving=${(busy.sort((a, b) => a - b)[Math.floor(busy.length / 2)] * 1000 || 0).toFixed(1)} ms`);
  return { raw, rawMp4, log, seconds: end, frames: frames.length };
}

// Final delivery: honest trim only (start/end), web-friendly H.264, poster from the same file.
export function deliver({ rawMp4, out, start = 0, end, posterAt, posterOut, width }) {
  const args = ['-v', 'error', '-y', '-ss', String(start), '-i', rawMp4];
  if (end) args.push('-t', String(end - start));
  const vf = width ? [`scale=${width}:-2:flags=lanczos`] : [];
  args.push(...(vf.length ? ['-vf', vf.join(',')] : []), '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', out);
  execFileSync('ffmpeg', args);
  if (posterOut) {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(posterAt), '-i', out, '-frames:v', '1', '-q:v', '2', posterOut]);
  }
}
