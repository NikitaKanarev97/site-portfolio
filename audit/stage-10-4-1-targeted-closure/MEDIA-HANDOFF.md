# Stage 10.4.1 · Передача медиа для Codex

Это только описание того, что изменилось в закрытых медиа этой ветки. Доставку, Cloudflare и release path 9.3.x ведёт Codex. В этой ветке я их не трогал, задач не ставлю.

## Архивы

| Файл | Где | Размер, B | SHA-256 | Состав |
| --- | --- | --- | --- | --- |
| `STAGE-10-4-1-MEDIA.zip` | `D:/Claude-private/Stage-10-4-1-evidence/` | 40 889 939 | `fd101bf387eb7719f9be6b14bc04c6b6c2a682762294274245fb9e6aa481112b` | 78 файлов: 24 MP4, 24 постера JPG, 30 кадров WebP |
| `STAGE-10-4-1-BUNDLE.zip` | там же | 40 889 315 | `440806de234ac34c9d91b96e6c1bec56f6f86f15a309dccb223e43ec16c5ac2e` | 78 файлов с именами `<asset id>.<ext>`, детерминированная сборка |

Оба значения записаны в `src/data/portfolio-media.json`: `archives.stage10` и `bundle`. Бандл проверен тем же способом, что и удалённый prebuild в `scripts/check-portfolio-media.mjs`: размер, SHA-256, 78 файлов по хешам из lock, лишних файлов нет.

Манифест с размерами и хешами каждого файла — `D:/Claude-private/Stage-10-4-1-evidence/final-manifest.json`.

## Команды

```
python scripts/bootstrap-portfolio-media.py --stage10 <path>/STAGE-10-4-1-MEDIA.zip
python scripts/bootstrap-portfolio-media.py --stage10 <path>/STAGE-10-4-1-MEDIA.zip --bundle <out>/STAGE-10-4-1-BUNDLE.zip
npm run build        # prebuild сверяет 78 файлов + 24 файла Learn 8B
```

Первая команда раскладывает файлы в `.tmp/portfolio-media/`. Вторая дополнительно собирает бандл и печатает его SHA-256. Для этой ветки ожидается `440806de…5ac2e`.

## Отличия от Stage 10 (`ffd128c9`, архив `90d739eb…`)

| Что | ID | Почему |
| --- | --- | --- |
| Без изменений, 50 файлов | 24 MP4 `s10-*-{desktop,mobile}` и 26 кадров | Ролики не переснимались |
| Заменены, 24 файла | `s10-<scene>-<locale>-<device>-poster` для всех шести сцен | C01: постер — кадр того же ролика в момент задуманной паузы (`scripts/stage-10-4-1/posters.mjs`) |
| Удалены, 4 файла | `s10-ao-cover-{en,ru}`, `s10-ao-cover-{en,ru}-mobile` | C02: обложка-очередь заменена |
| Добавлены, 4 файла | `s10-ao-cover-run-{en,ru}`, `s10-ao-cover-run-{en,ru}-mobile` | C02: обложка — Run Detail (вариант B, `scripts/stage-10-4-1/ao-cover-variants.mjs`) |
| Удалены, 4 файла | `s10-pp-line19-{en,ru}-{desktop,mobile}` | C03: дубль постера ролика `pp-resolution` |

## Изменённые файлы кода

`src/components/portfolio/PortfolioPlayer.astro`, `PortfolioPortal.astro`, `PortfolioHome.astro`, `src/copy/partner-portal-flagship.ts`, `src/copy/agent-ops-case.ts`, `src/data/portfolio-media.json`, `ds/components.md`, скрипты `scripts/stage-10-4-1/`.

В `vercel.json` добавлена только эта ветка в список с выключенными preview, как у Stage 10. `scripts/check-portfolio-media.mjs`, `scripts/bootstrap-portfolio-media.py`, конфигурацию Cloudflare и production я не менял.

## Риск, который остаётся у владельца и Codex

Бандл весит 40,9 МБ. Лимит одного значения Cloudflare KV на Free — 25 MiB, поэтому риск из Stage 10 (FINAL-CANDIDATE, риск 1) остаётся. Снижать качество роликов ради лимита постановка запрещает, и я этого не делал. Выбор пути доставки — за владельцем и Codex.

## Что в архиве не лежит

Исторических кадров B02 нет ни в архиве, ни в бандле, ни в lock. Они только в `.tmp/owner-review-media*`, которые в `.gitignore`.
