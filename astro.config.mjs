// @ts-check
import { defineConfig } from 'astro/config';
import customMedia from 'postcss-custom-media';
import breakpoints from './scripts/postcss-breakpoints.mjs';
import { readReviewMedia, reviewMediaMetadata, serveReviewMedia } from './scripts/portfolio-review.mjs';

// Статическая сборка под Vercel. Адаптер не нужен: маршрутов SSR нет,
// весь продукт — префрендер (ds/motion-concept.md §2).
export default defineConfig({
  site: 'https://kanarev.com',
  output: 'static',
  integrations: [{
    name: 'portfolio-local-review',
    hooks: {
      'astro:config:setup'({ command, updateConfig, injectRoute }) {
        const review = command === 'dev' && process.env.PORTFOLIO_LOCAL_REVIEW === '1';
        const assets = review ? readReviewMedia(process.env.PORTFOLIO_MEDIA_MANIFEST) : new Map();

        updateConfig({
          vite: {
            define: {
              __portfolioReview: JSON.stringify(review),
              __portfolioMedia: JSON.stringify(reviewMediaMetadata(assets)),
            },
            ...(review ? { server: { host: '127.0.0.1' }, plugins: [serveReviewMedia(assets)] } : {}),
          },
          ...(review ? { server: { host: '127.0.0.1' }, devToolbar: { enabled: false } } : {}),
        });

        if (review) {
          const entrypoint = './src/review/Specimen.astro';
          injectRoute({ pattern: '/_review/', entrypoint });
          injectRoute({ pattern: '/ru/_review/', entrypoint });
          // Stage 7B · Agent Ops case, local review only.
          const agentOps = './src/review/AgentOpsCase.astro';
          injectRoute({ pattern: '/work/agent-ops-console/', entrypoint: agentOps });
          injectRoute({ pattern: '/ru/work/agent-ops-console/', entrypoint: agentOps });
        }
      },
    },
  }],
  build: {
    // 404 и 500 отдаются хостингом настоящими HTTP-кодами (TECH-06).
    format: 'directory',
    // Стили страницы приходят вместе с HTML: при пяти мелких CSS-файлах
    // каждый был отдельным запросом до первой отрисовки, а на медленном
    // мобильном это полсекунды (замер 06.10.2026). Вся CSS страницы — ~11 КБ.
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },

  // Условия медиазапросов одним источником — брейкпоинты и --can-hover.
  // @media не читает var(), поэтому условия запросов живут в ds/tokens.css
  // блоком @custom-media, а сюда приходят через зеркало src/styles/tokens.css — тем же путём и по той же причине,
  // что и в src/lib/tokens.ts: в бандле исходников ds/ нет.
  //
  // breakpoints раздаёт объявления во все файлы, включая scoped <style>
  // внутри .astro: postcss обрабатывает каждый блок отдельно и объявления
  // из соседнего файла сам не видит. customMedia разворачивает их в числа.
  // Порядок плагинов обязателен: сначала раздать, потом развернуть.
  // Почему не готовый postcss-global-data — в шапке плагина.
  vite: {
    css: {
      postcss: {
        plugins: [
          breakpoints(),
          customMedia(),
        ],
      },
    },
  },
});
