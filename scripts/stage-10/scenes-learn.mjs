// Stage 10: TRASSIR Learn recording from the Stage 8A product (learn e31fb26), demo account and fixtures.
// Setup mirrors the 8A record script: sign in, complete units 01–02 before capture; then the capture starts at unit 03.
// Usage: node scripts/stage-10/scenes-learn.mjs <locale: en|ru|all> <device: desktop|mobile|all>
import { record } from './recorder.mjs';

const base = process.env.LEARN_BASE ?? 'http://127.0.0.1:4388';
const outDir = 'D:/Claude-private/Stage-10-evidence/video/learn';
const program = '/trajectory/otkazy';
const devices = {
  desktop: { viewport: { width: 1280, height: 800 }, dpr: 1.5, touch: false },
  mobile: { viewport: { width: 390, height: 844 }, dpr: 2, touch: true },
};
const T = (locale, en, ru) => (locale === 'ru' ? ru : en);

async function prepare(page, locale) {
  await page.goto(`${base}/login?returnTo=${encodeURIComponent(program)}&lang=${locale}`, { waitUntil: 'load' });
  await page.locator('main form input').fill('marina.k@integrator-nw.ru');
  await page.locator('main form button[type=submit]').click();
  await page.getByRole('radiogroup').waitFor();
  await page.locator('main form button[type=submit]').click();
  await page.locator('main form input[inputmode=numeric]').fill('123456');
  await page.locator('main form button[type=submit]').click();
  await page.waitForURL(u => u.pathname === program);
  await page.locator('[role=status] button').click();
  await page.locator('main aside button').first().click();
  const complete = page.getByRole('button', { name: T(locale, 'Complete and continue', 'Завершить и далее'), exact: true });
  for (const index of [0, 1]) {
    await page.waitForURL(u => u.pathname === `/player/otkazy/${index}`);
    await complete.click();
  }
  await page.waitForURL(u => u.pathname === '/player/otkazy/2');
}

const scene = (locale) => ({
  url: `${base}/player/otkazy/2?lang=${locale}`,
  setup: page => prepare(page, locale),
  // Intent: finish unit 03, land on unit 04, then go back to the program and see 3 of 6 completed.
  async scenario(a) {
    const { page } = a;
    await a.hold(1500, 'unit 03, program 2/6');
    const complete = page.getByRole('button', { name: T(locale, 'Complete and continue', 'Завершить и далее'), exact: true });
    await a.ensureVisible(complete, { margin: 160 });
    await a.hold(900, 'end of unit: only Complete counts');
    await a.click(complete, { label: 'complete and continue' });
    await page.waitForURL(u => u.pathname === '/player/otkazy/3');
    await a.rest(-160, 80);
    await a.hold(1800, 'unit 04, program 3/6');
    await a.click(page.getByRole('button', { name: T(locale, 'Leave learning path', 'Выйти из программы'), exact: true }), { label: 'leave learning path' });
    const dialog = page.getByRole('dialog');
    await dialog.waitFor();
    await a.hold(1000, 'dialog: completed units are saved');
    await a.click(dialog.getByRole('button', { name: T(locale, 'Back to path', 'К программе'), exact: true }), { label: 'back to path' });
    await page.waitForURL(u => u.pathname === program);
    // End on the result, not on a list row (a row hover would compete with the current step).
    await a.hover(page.locator('main aside').getByText('3 / 6', { exact: true }), { pause: 200, label: 'program counter 3 / 6' });
    await a.hold(2800, 'program: 3/6, current step 04');
  },
});

const [localeArg = 'all', deviceArg = 'all'] = process.argv.slice(2);
for (const locale of localeArg === 'all' ? ['en', 'ru'] : [localeArg]) {
  for (const device of deviceArg === 'all' ? ['desktop', 'mobile'] : [deviceArg]) {
    await record({ name: `learn-complete-${locale}-${device}`, outDir, locale: locale === 'ru' ? 'ru-RU' : 'en-US', ...devices[device], ...scene(locale) });
  }
}
