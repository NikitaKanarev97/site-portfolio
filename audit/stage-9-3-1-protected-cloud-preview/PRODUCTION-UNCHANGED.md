# Сверка Production

**02.12.2026 · Состояние до Git Preview.**

| Источник | Наблюдение |
| --- | --- |
| GitHub, `git ls-remote --refs` | `refs/heads/main` → `368fcd71cd87345ec41071973647dd89e35a1d9a`. Ветка Stage 9.3 отсутствует. |
| Vercel API по `kanarev.com` и по ID | Оба ответа указывают на `dpl_4JawhnfNNjAZZrJrpWGJmBxXxWMg`, production, READY. |
| Vercel API списка Production | Тот же deployment, SHA `368fcd71cd87345ec41071973647dd89e35a1d9a`, Git ref `main`, `isRollbackCandidate: true`. |
| Vercel API списка параметров проекта | 0 переменных проекта по запросу метаданных. |
| Vercel API списка деплоев ветки | 0. |

Облачная проверка после push ожидает запуска. После READY повторить запросы к GitHub, production-алиасу, rollback deployment и метаданным Production environment и сопоставить с таблицей. [Активный deployment в Vercel](https://vercel.com/nikita-fd80/site-portfolio/4JawhnfNNjAZZrJrpWGJmBxXxWMg)
