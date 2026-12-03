# Stage 10.4.1 · Кандидат для независимого ревью

**Статус: PARTIAL — готово к независимому ревью, кроме двух открытых пунктов.**

- B02 ждёт письменного решения владельца.
- Ролики не просмотрены человеком при 1×.

Это не приёмка.

## Git

| Что | Значение |
| --- | --- |
| Репозиторий | `NikitaKanarev97/site-portfolio` |
| Ветка | `claude/stage-10-4-1-targeted-closure`. Preview Vercel для неё выключен в `vercel.json` |
| База | `ffd128c9e40b74b224e3b53fabbfe624879368d7` (Stage 10 head), runtime `5e723111ff62ebe3b0a426801d70e17cc54a9435` |
| Коммиты | `848e113ec0894e1fb3d97343655bd104392feaf8` — код, lock, скрипты, `vercel.json`, заметка в `ds/components.md`. `dcb62a2165ddeebb16a7f7249d0030bdc9d58204` — пара Learn без растяжения и неразрывные «365 px», «4 MP», «24 pcs». Следующий коммит — документы этого каталога (его SHA — в ответе исполнителя и в `git log`) |
| Рабочая копия | `D:/Claude-projects/Site-portfolio-stage-10-4-1` |
| Чего не делал | main, merge, production deploy, Cloudflare, DNS, ветки Codex, Figma (только чтение) |

## Как воспроизвести

```
git fetch origin claude/stage-10-4-1-targeted-closure
git worktree add ../sp-s1041 origin/claude/stage-10-4-1-targeted-closure
cd ../sp-s1041 && npm ci
python scripts/bootstrap-portfolio-media.py --stage10 <path>/STAGE-10-4-1-MEDIA.zip
npm run check && npm run build && npm run check:css && npm run check:content && git diff --check
node scripts/stage-10/static-server.mjs dist 4613
node scripts/stage-10-4-1/interaction-qa.mjs http://127.0.0.1:4613 <out.json> chromium   # также firefox, webkit
node scripts/stage-10-4-1/axe-qa.mjs http://127.0.0.1:4613 <out.json>
node scripts/stage-10-4-1/capture-pages.mjs http://127.0.0.1:4613 <dir> 320,360,390,768,900,1024,1100,1280,1440
node scripts/stage-10-4-1/typography-probe.mjs http://127.0.0.1:4613 <out.json>
node scripts/stage-10-4-1/reading-time.mjs dist
node scripts/stage-10-4-1/learn-pair-check.mjs http://127.0.0.1:4613 <out.json>
```

Сборка владельца с тремя поколениями работает только локально. Сначала положить `.tmp/owner-review-media*` из закрытого пакета, затем:

```
STAGE10_OWNER_REVIEW=1 npx astro build --outDir .tmp/owner-dist
node scripts/stage-10/static-server.mjs .tmp/owner-dist 4614
```

Медиа — [MEDIA-HANDOFF](MEDIA-HANDOFF.md).

## Стенды

| URL | Что |
| --- | --- |
| `http://127.0.0.1:4613/` | AFTER, публичная сборка этой ветки |
| `http://127.0.0.1:4614/` | Сборка владельца: то же плюс «Три поколения» (`/work/partner-portal/#generations`, `/ru/work/partner-portal/#generations`) |
| `http://127.0.0.1:5491/` | Прототип Agent Ops `1f18f04`, нужен только для съёмки вариантов обложки |
| 4610–4612, 4593 | Чужие стенды Stage 10 и Codex — не трогал |

## Что смотреть ревьюеру в первую очередь

1. Плеер (C01) на 1440 и 390: кнопка под постером, данные постера не закрыты.
2. Обложка Agent Ops на Home (C02): достаточно ли читается мелкий текст варианта B. Запасной вариант A лежит в `cover-variants/`.
3. Partner Portal: два новых «почему» и короче этап 2 (C03, C04).
4. Плейлист `D:/Claude-private/Stage-10-4-1-evidence/VIDEO-REVIEW-INDEX.html` — все 24 ролика при 1×, отметки в [VIDEO-REVIEW-CHECKLIST](VIDEO-REVIEW-CHECKLIST.md).
5. Владельцу — блок «Три поколения» на 4614 и решение B02.
