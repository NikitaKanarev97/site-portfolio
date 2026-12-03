# Stage 10 · Кандидат для независимого ревью

**Статус: PARTIAL.** Обязательные правки сделаны и проверены. Закрыть этап мешают история B02, где нужно решение владельца, и непрерывный просмотр роликов человеком. Это не приёмка.

## Git

| Что | Значение |
| --- | --- |
| Репозиторий | `NikitaKanarev97/site-portfolio` |
| Ветка | `claude/stage-10-portfolio-quality-recovery` (Vercel для ветки выключен в `vercel.json`) |
| База | `b5bf23c1` = runtime Codex 9.3 `f943f090` + два документа 9.3/9.3.1. `dist` базы побайтово совпал с локальным стендом владельца на 4593 (1 065/1 065 файлов) |
| Коммиты | `b7942713` Vercel off · `f62ee60c` аудит 10.0 · `252348bc` реализация 10.1/10.2 · `5e723111` типографика, переснятые телефонные дубли, QA · следующий коммит — отчёты |
| Рабочая копия | `D:/Claude-projects/Site-portfolio-stage-10` |
| Codex | Ветки и рабочие копии Codex не трогал. 9.3.1 у Codex — OWNER ACTION REQUIRED (вход в Cloudflare), 9.4 PENDING, 9.5 NOT AUTHORIZED. В main ничего не сливал, на production не выкладывал |

## Медиа

Публичный Git медиа не содержит. Сборка берёт их из закрытого архива, как и на Stage 9:

| Что | Значение |
| --- | --- |
| Архив | `D:/Claude-private/Stage-10-evidence/STAGE-10-MEDIA.zip`, 41 022 104 B, SHA-256 `90d739eb1d16b9b951d29a17b1b9e8f21c8ce0d1e347c7d61cde69418011ae3f`, 82 файла (24 ролика, 24 постера, 34 кадра) |
| Бандл сборки | `STAGE-10-BUNDLE.zip`, 41 021 448 B, SHA-256 `7f3d98e1d1a10dcf7a31139187b45691277428f333a6a8f802128f6b5531c0cf` (записан в `src/data/portfolio-media.json`) |
| Медиа Learn | 24 файла Stage 8B в `public/media/case-learn-8b/` остаются в Git, как и были; страницы их больше не показывают (prebuild всё ещё сверяет их хеши) |
| Исторические кадры B02 | `.tmp/owner-review-media/` + `.tmp/owner-review-media.json` (в `.gitignore`). Попадают только в сборку с `STAGE10_OWNER_REVIEW=1`. В публичном `dist` — 0 файлов и 0 ссылок |

## Риски интеграции с веткой Codex

1. **Объём бандла.** 41,0 МБ против 14,7 МБ у Stage 9.3. План 9.3.1 кладёт бандл одним значением Cloudflare KV, лимит Free — 25 MiB. Варианты: разбить бандл на два ключа, хранить ролики в R2 или снизить битрейт (CRF 20 → 24 даёт около −35 %, нужна повторная проверка резкости). Решение за владельцем и Codex.
2. **Lock-файл заменён целиком.** В `portfolio-media.json` теперь один архив `stage10`. Прежняя команда `bootstrap … --portal … --agent …` для этой ветки не подходит, нужна `--stage10`. Мержить вручную, а не автоматически.
3. **Токен ДС.** `--portfolio-media-radius` изменён с 4 на 8 px в `ds/tokens.css` и в зеркале. `ds/components.md` (каталог) под новые карточку, плеер и просмотрщик не обновлял — это бэклог.

## Как воспроизвести

```
git fetch origin claude/stage-10-portfolio-quality-recovery
git worktree add ../sp-s10 origin/claude/stage-10-portfolio-quality-recovery
cd ../sp-s10 && npm ci
python scripts/bootstrap-portfolio-media.py --stage10 <путь>/STAGE-10-MEDIA.zip
npm run check && npm run build && npm run check:css && npm run check:content
node scripts/stage-10/static-server.mjs dist 4611      # http://127.0.0.1:4611/
node scripts/stage-10/interaction-qa.mjs http://127.0.0.1:4611
```

Сборка для владельца с историческими кадрами (только локально): положить `.tmp/owner-review-media*` из закрытого пакета, затем `STAGE10_OWNER_REVIEW=1 npx astro build --outDir .tmp/owner-dist` и `node scripts/stage-10/static-server.mjs .tmp/owner-dist 4612`.

Пересъёмка: поднять три продукта с принятых коммитов (VIDEO-QA §Как записано), затем `node scripts/stage-10/scenes-pp.mjs all all all`, `scenes-ao.mjs all all all`, `scenes-learn.mjs all all`, `stills.mjs`, `deliver-media.mjs`.

## Стенды, открытые сейчас

| URL | Что |
| --- | --- |
| `http://127.0.0.1:4611/` | AFTER, публичная сборка `5e723111` |
| `http://127.0.0.1:4612/` | AFTER для владельца — те же страницы, плюс исторические кадры B02 |
| `http://127.0.0.1:4610/` | BEFORE — замороженный `f943f090` |
| `http://127.0.0.1:4593/` | исходный стенд Codex (не трогал) |
