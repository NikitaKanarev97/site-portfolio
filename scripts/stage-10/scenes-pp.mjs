// Stage 10: Partner Portal recordings from the accepted G7.2 runtime (b2b-dssl 9d031b4, Vite live-review mode).
// Usage: node scripts/stage-10/scenes-pp.mjs <clip: catalog|resolution|purchase|all> <locale: en|ru|all> [device: desktop|mobile|all]
import { record } from './recorder.mjs';

const base = process.env.PP_BASE ?? 'http://127.0.0.1:5489/b2b/live-review';
const outDir = 'D:/Claude-private/Stage-10-evidence/video/pp';
const L = (locale, en, ru) => (locale === 'ru' ? ru : en);
const path = (locale, p) => `${base}${locale === 'ru' ? '/ru' : ''}/specification-record/${p}`;
const devices = {
  desktop: { viewport: { width: 1280, height: 800 }, dpr: 1.5, touch: false },
  mobile: { viewport: { width: 390, height: 844 }, dpr: 2, touch: true },
};

const scenes = {
  // Intent: narrow the camera list by resolution, then buy two units straight from the row.
  catalog: (locale, device) => ({
    url: path(locale, 'catalog?category=ip-cameras&sort=availability'),
    async scenario(a) {
      const { page } = a;
      await a.hold(1300, 'context: IP cameras, 8 products');
      if (device === 'mobile') {
        await a.click(page.getByRole('button', { name: L(locale, /^Filters/, /^Фильтры/) }), { label: 'open filters' });
        await a.hold(500);
      }
      const facet = page.locator('label:visible', { hasText: new RegExp('^' + L(locale, '4 MP', '4 Мп') + '$') }).first();
      await a.click(facet, { dx: 0.25, label: 'facet 4 MP' });
      await a.hold(1500, 'five of eight remain');
      if (device === 'mobile') {
        await a.click(page.getByRole('button', { name: L(locale, /^Show|^Apply/, /^Показать|^Применить/) }).first(), { label: 'show results' });
        await a.hold(700);
      }
      const plus = page.getByRole('button', { name: L(locale, 'Increase quantity', 'Увеличить количество') }).first();
      await a.click(plus, { label: 'quantity +1' });
      await a.hold(700, 'quantity 2');
      const add = page.getByRole('button', { name: L(locale, /^Add .* to cart$/, /^Добавить в корзину/) }).first();
      await a.click(add, { label: 'add to cart' });
      await a.hold(500);
      await a.rest(-170, 110);
      await a.hold(2400, 'toast and In cart: 2');
    },
  }),
  // Intent: settle the one ambiguous specification line, keep the two-unit quantity, and move all four lines to the cart.
  // Locators follow the accepted G7.2 journey (audit/portfolio-first/b4-b5-scenario-integration/checks/journey.mjs).
  resolution: (locale) => ({
    url: path(locale, 'xls-import/parse-result'),
    async scenario(a) {
      const { page } = a;
      const source = page.locator('[data-slot="resolution-row"]').filter({ hasText: 'nvr 8ch poe' });
      const decision = page.locator('[data-slot="decision-panel"]');
      await a.hold(1600, 'parse result: 3 exact, 1 ambiguous');
      await a.click(page.getByRole('button', { name: /Review 1 line|Разобрать 1 строку/i }), { label: 'review 1 line' });
      await a.hold(1300, 'line 19 · nvr 8ch poe · 2 pcs');
      await a.click(source.getByRole('button').first(), { label: 'choose candidates' });
      await a.hold(1000, 'two recorders side by side');
      await a.hover(decision.getByText(/Object detection on all channels|Распознавание на всех каналах/i).first(), { label: 'read Detection', pause: 1100 });
      await a.click(decision.getByRole('radio', { name: /KX-7608NXI-K2/ }), { label: 'select KX-7608NXI-K2' });
      await a.hold(1300, 'checked candidate before Apply');
      await a.click(decision.getByRole('button', { name: /Apply to line 19|Применить к строке 19/i }), { label: 'apply to line 19' });
      await page.waitForURL(/all-resolved$/);
      await a.rest(-160, 60);
      await a.hold(1700, 'confirmed register, 4 of 4');
      await a.click(page.locator('#review-readiness-bar').getByRole('button', { name: /Continue to cart|Перейти в корзину/i }), { label: 'continue to cart' });
      await page.waitForURL(/\/cart$/);
      await a.rest(-200, 140);
      await a.hold(2600, 'cart: four lines and subtotal');
    },
  }),
  // Intent: open a camera from the filtered catalog, quote three units and see the same quote in the cart.
  purchase: (locale) => ({
    url: path(locale, 'catalog?category=ip-cameras&sort=availability&resolution=4-mp'),
    async scenario(a) {
      const { page } = a;
      await a.hold(1000, 'filtered catalog');
      await a.click(page.locator('[data-slot="product-row-name"]').first(), { label: 'open product details' });
      await page.waitForURL(/catalog\/product\?sku=/);
      await a.hold(1500, 'product details, quote for one unit');
      const plus = page.locator('.prr-rail').getByRole('button', { name: /Increase quantity|Увеличить количество/i }).first();
      await a.click(plus, { label: 'quantity 2' });
      await a.hold(400);
      await a.click(plus, { label: 'quantity 3', pause: 200 });
      await a.rest(-150, 70);
      await a.hold(1500, 'line total for three');
      await a.click(page.locator('.prr-cta'), { label: 'add to cart' });
      await a.rest(-150, 70);
      await a.hold(1400, 'added: the action turns into the way to the cart');
      await a.click(page.locator('.prr-cta'), { label: 'open cart' });
      await page.waitForURL(/\/cart$/);
      await a.rest(-220, 120);
      await a.hold(2600, 'cart line: three units, same total');
    },
  }),
};

const [clipArg = 'all', localeArg = 'all', deviceArg = 'desktop'] = process.argv.slice(2);
for (const clip of clipArg === 'all' ? Object.keys(scenes) : clipArg.split(',')) {
  for (const locale of localeArg === 'all' ? ['en', 'ru'] : [localeArg]) {
    for (const device of deviceArg === 'all' ? ['desktop', 'mobile'] : [deviceArg]) {
      const scene = scenes[clip](locale, device);
      await record({ name: `pp-${clip}-${locale}-${device}`, outDir, locale: locale === 'ru' ? 'ru-RU' : 'en-US', ...devices[device], ...scene });
    }
  }
}
