// Stage 10: Agent Ops recordings from the frozen G7.1.1 product (Agent-ops-console 1f18f04), synthetic fixtures only.
// Usage: node scripts/stage-10/scenes-ao.mjs <clip: source|verdict|all> <locale: en|ru|all> <device: desktop|mobile|all>
import { record } from './recorder.mjs';

const base = process.env.AO_BASE ?? 'http://127.0.0.1:5491/shift-board/';
const outDir = process.env.AO_OUT ?? 'D:/Claude-private/Stage-10-evidence/video/ao';
const devices = {
  desktop: { viewport: { width: 1280, height: 800 }, dpr: 1.5, touch: false },
  mobile: { viewport: { width: 390, height: 844 }, dpr: 2, touch: true },
};
const rationale = {
  en: 'KB-118 requires verification. The article gives no five-day guarantee.',
  ru: 'KB-118 требует проверки. В статье нет гарантии возврата за пять дней.',
};

const scenes = {
  // Intent: from the queue, open the run and check the promise against KB-118.
  source: (locale) => ({
    url: `${base}?lang=${locale}&screen=queue`,
    async scenario(a) {
      const { page } = a;
      await a.hold(1400, 'queue: two commitments awaiting a verdict');
      await a.click(page.locator('a[href*="run-24a8-0920"]:visible').first(), { dx: 0.35, label: 'open run 09:20' });
      await a.rest(120, 160);
      await a.hold(1500, 'run detail: commitment and finding');
      await a.click(page.getByRole('button', { name: /^(Go to the agent turn, 09:20|К реплике агента, 09:20)$/ }).first(), { label: 'go to the 09:20 turn' });
      await a.hold(1400, 'conversation scrolls to the highlighted reply');
      await a.click(page.getByRole('button', { name: /^(Open the source excerpt, KB-118|Открыть выдержку из источника, KB-118)$/ }).nth(1), { label: 'open KB-118 from the reply' });
      await a.rest(-140, 90);
      await a.hold(2800, 'KB-118 excerpt: verification required, no five-day guarantee');
    },
  }),
  // Intent: record a Risky verdict with its rationale, undo it inside the window, and get the draft back.
  // Stage 13.1: on desktop the frame is 1280×720 and the take scrolls once, to 6 px inside the top of the
  // Conversation / Trace row. Run Detail is too short for a 800 px frame to stop there, and any other stop cut
  // a line of text in half under the top edge. The form, Submit and Undo then stay in frame without a second scroll.
  verdict: (locale, device) => ({
    url: `${base}?lang=${locale}&screen=run&run=run-24a8-0920`,
    ...(device === 'desktop' ? { viewport: { width: 1280, height: 720 } } : {}),
    async scenario(a) {
      const { page } = a;
      const margin = device === 'desktop' ? 24 : undefined;
      await a.hold(900, 'run detail');
      const risky = page.locator('label').filter({ has: page.locator('input[value=risky]') });
      if (device === 'desktop') {
        const delta = await page.evaluate(() => {
          const heading = [...document.querySelectorAll('h2, h3')].find(h => /^(Conversation|Разговор)$/.test(h.textContent.trim()));
          return heading.closest('section').getBoundingClientRect().top + 6;
        });
        await a.scroll(delta);
      } else {
        await a.ensureVisible(page.getByRole('button', { name: /^(Submit verdict|Отправить вердикт)$/ }), { margin: 140 });
      }
      await a.hold(800, 'verdict form');
      await a.click(risky, { dx: 0.3, label: 'select Risky', margin });
      await a.hold(700, 'rationale required');
      await a.click(page.locator('textarea').first(), { dx: 0.3, label: 'focus rationale', margin });
      await a.type(rationale[locale], { delay: 38 });
      await a.hold(700);
      await a.click(page.getByRole('button', { name: /^(Submit verdict|Отправить вердикт)$/ }), { label: 'submit verdict', margin });
      await a.hold(1800, 'pending: Undo available');
      await a.click(page.getByRole('button', { name: /^(Undo|Отменить)$/ }).first(), { label: 'undo', margin });
      await a.rest(-180, 80);
      await a.hold(2800, 'draft restored: Risky and the rationale');
    },
  }),
};

const [clipArg = 'all', localeArg = 'all', deviceArg = 'all'] = process.argv.slice(2);
for (const clip of clipArg === 'all' ? Object.keys(scenes) : clipArg.split(',')) {
  for (const locale of localeArg === 'all' ? ['en', 'ru'] : [localeArg]) {
    for (const device of deviceArg === 'all' ? ['desktop', 'mobile'] : [deviceArg]) {
      await record({ name: `ao-${clip}-${locale}-${device}`, outDir, locale: locale === 'ru' ? 'ru-RU' : 'en-US', ...devices[device], ...scenes[clip](locale, device) });
    }
  }
}
