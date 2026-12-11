// @ts-check
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import customMedia from 'postcss-custom-media';
import breakpoints from './scripts/postcss-breakpoints.mjs';
import retiredVideos from './src/data/retired-portfolio-videos.json' with { type: 'json' };
import { readCandidateMedia, reviewMediaMetadata, serveReviewMedia, writeCandidateMedia } from './scripts/portfolio-review.mjs';

/** @returns {import('astro').AstroIntegration} */
function portfolioIntegration() {
  let assets = new Map();
  return {
    name: 'portfolio-candidate',
    hooks: {
      'astro:config:setup'({ command, updateConfig, injectRoute }) {
        const dev = command === 'dev';
        if (dev || command === 'build') assets = readCandidateMedia();

        updateConfig({
          vite: {
            define: { __portfolioMedia: JSON.stringify(reviewMediaMetadata(assets)) },
            ...(dev ? { server: { host: '127.0.0.1' }, plugins: [serveReviewMedia(assets)] } : {}),
          },
          ...(dev ? { server: { host: '127.0.0.1' }, devToolbar: { enabled: false } } : {}),
        });
        if (dev && process.env.PORTFOLIO_LOCAL_REVIEW === '1') {
          for (const pattern of ['/_review/', '/ru/_review/']) {
            injectRoute({ pattern, entrypoint: './src/review/Specimen.astro' });
          }
        }
      },
      async 'astro:build:done'({ dir }) {
        writeCandidateMedia(assets, dir);

        // These files have no consumer on the retained routes. Keep the originals
        // in their source archives and omit them only from the published build.
        await Promise.all(retiredVideos.map(file => rm(new URL(file, dir), { force: true })));

        // The embedded Learn export is regenerated from its product repository.
        // Set the portfolio's indexing policy on the emitted HTML.
        const learn = new URL('prototypes/learn/', dir);
        const files = await readdir(learn, { recursive: true });
        await Promise.all(files.filter(file => file.endsWith('.html')).map(async file => {
          const page = new URL(file.replaceAll('\\', '/'), learn);
          const html = await readFile(page, 'utf8');
          let head = '<head>\n    <meta name="robots" content="noindex" />';
          if (file === 'index.html') {
            // The product router's basename includes the trailing slash.
            head += `\n    <script>
      if (location.pathname === '/prototypes/learn' || location.pathname === '/prototypes/learn/index.html') {
        location.replace('/prototypes/learn/' + location.search + location.hash);
      }
    </script>`;
          }
          await writeFile(page, html.replace('<head>', head));
        }));
      },
    },
  };
}

// Статическая сборка под Vercel. Адаптер не нужен: маршрутов SSR нет,
// весь продукт — префрендер (ds/motion-concept.md §2).
export default defineConfig({
  site: 'https://kanarev.com',
  output: 'static',
  // Static previews use Astro's redirect pages. Vercel sends HTTP 308.
  redirects: {
    '/work/agent-ops-console': { status: 308, destination: '/work/agent-ops/' },
    '/ru/work/agent-ops-console': { status: 308, destination: '/ru/work/agent-ops/' },
  },
  integrations: [portfolioIntegration()],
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
