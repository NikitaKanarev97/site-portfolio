# Stage 9.3 · Квитанция релиза

**02.12.2026 · OWNER ACTION REQUIRED.** Локальный runtime `f943f090311a49627d7c8052e518099ad958127f`, замороженная база `f2c28bdcf3c3cc0b32205891005417876571fc38`. [Отчёт и результаты](REPORT.md)

## Решение владельца

1. Утвердить точный публичный состав. Предлагается исключить `portal-shipped-stock.png`, сохранить тексты о коммерческом релизе 2025 и отдельной переработке 2026, разрешить оставшийся комплект по предлагаемому манифесту. Локальный ZIP на 73 оригинала Partner Portal и Agent Ops, 14 684 671 байт, SHA-256 `0b16dd94ad0fb3c29a0d078b60bb109f60d562e3899c59b7c77d16eb61cab713`. Полный SHA-256 файла `src/data/portfolio-media.json` в рабочей копии — `f24d2309094c09ac5aebf8f8aad2762793196a96bd001ddecff83396819be0e8`. Ещё 24 оригинала Learn в Git. Все применённые материалы относятся к закрытому ревью до утверждения публичного состава.
2. Указать существующий закрытый HTTPS endpoint или разрешить подготовить один источник по схеме ниже. В проекте Vercel разрешить две закрытые переменные сборки: `PORTFOLIO_MEDIA_URL` и `PORTFOLIO_MEDIA_TOKEN`, обе в **Preview только для `codex/stage-9-3-final-release-closure`**. Значения передаются через настройки среды или одобренное хранилище секретов.
3. Разрешить **защищённый Cloud Preview и push этой ветки, который запускает его**, после проверки состава и настройки источника. Локальный commit и использование существующего закрытого Drive для доказательств покрыты постановкой задачи. Публикация, конфигурация Vercel, push, Preview и Production ожидают отдельных разрешений. Production — отдельный этап после Stage 9.4.

## Закрытый origin и параметры сборки

Метаданные Vercel подтвердили ноль переменных проекта, ноль скрытых переменных Production и пустой список Preview для ветки. В списке Vercel Drives ноль объектов, API интеграций ограничен HTTP 403, API проектных connectors вернул 404. Существующий закрытый Google Drive владельца подтверждён как канал доказательств. Постоянный прямой GET с отдельным доступом для процесса Vercel не подтверждён. Ссылка просмотра Drive и ZIP Stage 9.1.1 служат для ревью. `portfolio-media-proposed.zip` собирается из проверенных оригиналов и хранится локально.

Если готового подходящего origin нет, предлагается **Cloudflare Workers KV Free в аккаунте владельца** с отдельным Worker на `workers.dev`. После разрешения:

1. Завести приватный namespace KV с binding `BUNDLES`. Загрузить согласованные байты под ключом SHA-256 без срока жизни, например штатным `wrangler kv key put --binding BUNDLES <sha256> --path <approved.zip> --remote`. Хранить новое содержимое под новым ключом. Лимит KV Free на значение — 25 MiB, предложенный ZIP помещается.
2. Настроить один маршрут `GET /bundles/<sha256>.zip` для этого ключа. Worker проверяет одноцелевой Bearer из Worker Secret и выдаёт поток из KV с `Cache-Control: no-store`. Без доступа возвращает 401/403, для других ключей 404, без редиректов и API записи. Токен открывает чтение одного объекта. Доступ администратора KV хранится отдельно от Bearer сборки.
3. В чистом окружении с авторизованным доступом проверить отказ без токена и с неверным токеном, прямой GET 200 с правильным, размер, SHA-256 архива и его элементы. Передать URL и Bearer в закрытые настройки разрешённой ветки Preview. Production настраивается после отдельной команды. [Лимиты Workers KV](https://developers.cloudflare.com/kv/platform/limits/) · [Команда загрузки KV](https://developers.cloudflare.com/kv/reference/kv-commands/) · [Переменные Vercel](https://vercel.com/docs/environment-variables)

Загрузчик `scripts/check-portfolio-media.mjs` принимает HTTPS URL без встроенных credentials, посылает `Authorization: Bearer`, запрещает редиректы и проверяет точные размер, SHA-256 ZIP и SHA-256 каждого файла. При `VERCEL=1` отсутствие любой переменной завершает prebuild ошибкой до чтения локального кэша. Сетевая ошибка и несовпадение хеша также прерывают сборку. Это проверено по исходнику; Stage 9.1 отдельно проверял отрицательные ветки на своём локальном HTTPS origin. Доступ к реальному origin ещё не подтверждён.

## Vercel и откат

| Проверка | Фактическое состояние |
| --- | --- |
| Обычная Astro-сборка | **PASS**, штатный bootstrap из проверенных закрытых оригиналов и 27 страниц. |
| Локальная сборка с настройками Vercel и подлинным HTTPS origin | **BLOCKED**. Нет утверждённого источника и двух переменных. Vercel build не запускался. |
| Облачный Preview Stage 9.3 | **NOT RUN**. API показал 0 deployments ветки, build ID отсутствует. Проект Astro, Node 24.x, SSO `all_except_custom_domains`. Для защиты использовать стандартный Preview URL Vercel без custom alias, подтвердить авторизацию до передачи ссылки. В `vercel.json` ветка 9.3 не исключена из `git.deploymentEnabled`, для неуказанной ветки Vercel использует true. Push может запустить Git Preview. [Правило Vercel для веток](https://vercel.com/docs/project-configuration/git-configuration) |
| Активный Production | API по алиасу и по ID совпали. `kanarev.com` → `dpl_4JawhnfNNjAZZrJrpWGJmBxXxWMg`, READY, SHA `368fcd71cd87345ec41071973647dd89e35a1d9a`. Обычный список production-деплоев подтвердил `isRollbackCandidate: true`. [Деплой](https://vercel.com/nikita-fd80/site-portfolio/4JawhnfNNjAZZrJrpWGJmBxXxWMg) |

После разрешения использовать реальный Preview scope для локального `vercel build --scope nikita-fd80`, затем запустить штатный облачный Git build на точном, проверенном SHA. В Preview подтвердить SHA, READY, защиту, лог prebuild, точечный smoke и HTTP 404 по исключённому пути. Значения переменных не входят в квитанцию.

Если отдельно разрешённая будущая выкладка приведёт к P0/P1, сверить перед откатом production-историю проекта и выполнить `vercel rollback dpl_4JawhnfNNjAZZrJrpWGJmBxXxWMg --scope nikita-fd80`. Затем `vercel rollback status site-portfolio --scope nikita-fd80` и smoke на `kanarev.com`. Впоследствии восстановление назначения доменов через `vercel promote <ready-production-deployment-id> --scope nikita-fd80` — после проверки и согласования. Действия отката и переключения алиасов на Stage 9.3 не выполнялись. [Instant Rollback](https://vercel.com/docs/instant-rollback) · [CLI rollback](https://vercel.com/docs/cli/rollback)

## Канонические видео

Проверены SHA-256, длительности и размеры 18 файлов в локальном `dist`. Длительности взяты из видеопотока через `ffprobe`. Для Portal в таблице указан исходный Git handoff Stage 5, байты поставлены из Stage 6.2. Для Agent Ops указан runtime из манифеста 7B, для Learn — source commit 8A. Бинарные файлы и URL в сборке совпадают со Stage 9.1.1. Новый playback не требовался для этого изменения. Непрерывный независимый просмотр при 1× остаётся **PENDING** до Stage 9.4.

- Шесть неизменённых Portal MP4 с контрольными суммами. Закрытый ZIP SHA-256 `b9993d69990802ed3e81daaf2a084782864fa6b1b00f56932ee91f32af8e85ab`, Drive подтвердил разрешение только владельцу. [MP4 Partner Portal](https://drive.google.com/file/d/1bVcHcQ4cbXRYc52W9wnwOg0l_X6vFv6-/view?usp=drivesdk)
- Восемь Agent Ops и четыре Learn. В существующем ZIP Stage 8B совпали все 12 SHA-256. SHA-256 ZIP `da8339a8488ce5ae32a8da3b267ca5f06afcf0316d75faec4a7c4fa466ecf4a0`. Drive подтвердил разрешение только владельцу. [MP4 Agent Ops и Learn](https://drive.google.com/file/d/136cBleXb-R_Cbc-WC2gBijSeV2MRgtko/view?usp=drivesdk)

| Кейс | Оригинальный MP4 | Имя в сборке | Локаль | Viewport захвата | Кадр MP4 | Секунды | Исходный SHA | SHA-256 MP4 | Путь в закрытом ZIP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Partner Portal | `v01-en.mp4` | `catalog-video.mp4` | EN | 1440×900, общий файл для 1440 и 390 | 1440×900 | 13.040 | `5861977d799e28e46728f583322aa2f431bb31cf` | `6cafe7aafa77a7a97f6f8609acb2b7937c367b3855e06977a40bb038a36f2061` | `motion/v01-en.mp4` |
| Partner Portal | `v01-ru.mp4` | `catalog-video-ru.mp4` | RU | 1440×900, общий файл для 1440 и 390 | 1440×900 | 10.960 | `5861977d799e28e46728f583322aa2f431bb31cf` | `5b656673b295134074fcd06caeeca70ddfa2850cfa1fcf864b4e434dfb6ad5a4` | `motion/v01-ru.mp4` |
| Partner Portal | `v03-en.mp4` | `purchase-video.mp4` | EN | 1440×900, общий файл для 1440 и 390 | 1440×900 | 13.320 | `5861977d799e28e46728f583322aa2f431bb31cf` | `4f0b4a3352f47705c35ed39ac6708143caa84c67d93f23bc9d1a730d43d030ec` | `motion/v03-en.mp4` |
| Partner Portal | `v03-ru.mp4` | `purchase-video-ru.mp4` | RU | 1440×900, общий файл для 1440 и 390 | 1440×900 | 12.280 | `5861977d799e28e46728f583322aa2f431bb31cf` | `79a8243bfde5dcaf7c1cb47706f1ac8d0cffcaf3751e758cebf216956c00f55d` | `motion/v03-ru.mp4` |
| Partner Portal | `v02-en.mp4` | `resolution-video.mp4` | EN | 1440×900, общий файл для 1440 и 390 | 1440×900 | 24.040 | `5861977d799e28e46728f583322aa2f431bb31cf` | `92d0b9e39a11087de123c05299724aa3ea5755cfe5b369f76c606064089300f9` | `motion/v02-en.mp4` |
| Partner Portal | `v02-ru.mp4` | `resolution-video-ru.mp4` | RU | 1440×900, общий файл для 1440 и 390 | 1440×900 | 21.760 | `5861977d799e28e46728f583322aa2f431bb31cf` | `b9d68a77e34c3f6f4222ce8ba6f3a29dd94247b1dc5ac5f932463832f152c061` | `motion/v02-ru.mp4` |
| Agent Ops | `clip-5-en-desktop.mp4` | `agent-clip-5-en-desktop.mp4` | EN | 1440×640 | 1440×640 | 14.633 | `1f18f04a479355d12124ddff6af67a2b3107a139` | `9811b8ab03d5265fd41f8df49850fe6b473c4931e151d66c5d3e84bb5abd1ec9` | `agent-ops/product/web/clip-5-en-desktop.mp4` |
| Agent Ops | `clip-5-en-mobile.mp4` | `agent-clip-5-en-mobile.mp4` | EN | 390×844 | 390×844 | 14.667 | `1f18f04a479355d12124ddff6af67a2b3107a139` | `bae7956b1e05b9f4ba73edee762f1b80acffd4800ca492c8be5075ce87e322f3` | `agent-ops/product/web/clip-5-en-mobile.mp4` |
| Agent Ops | `clip-5-ru-desktop.mp4` | `agent-clip-5-ru-desktop.mp4` | RU | 1440×640 | 1440×640 | 14.700 | `1f18f04a479355d12124ddff6af67a2b3107a139` | `8034abef8acd2bf089a7f08a2cb6e2609cda4725b89fef41fd05ef16ad8645d3` | `agent-ops/product/web/clip-5-ru-desktop.mp4` |
| Agent Ops | `clip-5-ru-mobile.mp4` | `agent-clip-5-ru-mobile.mp4` | RU | 390×844 | 390×844 | 14.667 | `1f18f04a479355d12124ddff6af67a2b3107a139` | `b4ace68ae8374aa39c9d3594cc2fde4684c24c681a41c50e7746764a73b880a3` | `agent-ops/product/web/clip-5-ru-mobile.mp4` |
| Agent Ops | `clip-6-en-desktop.mp4` | `agent-clip-6-en-desktop.mp4` | EN | 1440×640 | 1440×640 | 15.333 | `1f18f04a479355d12124ddff6af67a2b3107a139` | `c56ab7869461e6ac00bef66730b8e5a5fdc13c9e9570daa983a1316ad2c320bc` | `agent-ops/product/web/clip-6-en-desktop.mp4` |
| Agent Ops | `clip-6-en-mobile.mp4` | `agent-clip-6-en-mobile.mp4` | EN | 390×844 | 390×844 | 15.200 | `1f18f04a479355d12124ddff6af67a2b3107a139` | `7e7630616af4444f6857b98f5a92a46d584217eff88e4924587a977232f36cf4` | `agent-ops/product/web/clip-6-en-mobile.mp4` |
| Agent Ops | `clip-6-ru-desktop.mp4` | `agent-clip-6-ru-desktop.mp4` | RU | 1440×640 | 1440×640 | 15.033 | `1f18f04a479355d12124ddff6af67a2b3107a139` | `a60f188dee81fc93d68db21221e5e08cb329959c51296a40ac4fc631f1f399a9` | `agent-ops/product/web/clip-6-ru-desktop.mp4` |
| Agent Ops | `clip-6-ru-mobile.mp4` | `agent-clip-6-ru-mobile.mp4` | RU | 390×844 | 390×844 | 15.200 | `1f18f04a479355d12124ddff6af67a2b3107a139` | `23d04f6738d57f14b6a8e7351fee802681fbb50c4358b6c402a28f735a12425f` | `agent-ops/product/web/clip-6-ru-mobile.mp4` |
| TRASSIR Learn | `clip-4-en-1440.mp4` | `clip-4-en-1440.mp4` | EN | 1440×900 | 1440×900 | 12.120 | `e31fb26ad33256c960612ef56e74ea5c1a446802` | `7b8e6454ec9502c70e220dd23f74ea8ac0011f260228619e10249633f4f7ec43` | `public/media/case-learn-8b/clip-4-en-1440.mp4` |
| TRASSIR Learn | `clip-4-en-390.mp4` | `clip-4-en-390.mp4` | EN | 390×844 | 390×844 | 12.120 | `e31fb26ad33256c960612ef56e74ea5c1a446802` | `1b9947d768aedb98129d3ca25261e81723605eb0c46e5a8b0d25bfcfa8ee405b` | `public/media/case-learn-8b/clip-4-en-390.mp4` |
| TRASSIR Learn | `clip-4-ru-1440.mp4` | `clip-4-ru-1440.mp4` | RU | 1440×900 | 1440×900 | 12.120 | `e31fb26ad33256c960612ef56e74ea5c1a446802` | `3784b5bcc3d5e8c804e9bf0f2632dd620bdfe6d595e2c653d315b9add9772f9d` | `public/media/case-learn-8b/clip-4-ru-1440.mp4` |
| TRASSIR Learn | `clip-4-ru-390.mp4` | `clip-4-ru-390.mp4` | RU | 390×844 | 390×844 | 12.120 | `e31fb26ad33256c960612ef56e74ea5c1a446802` | `75da3057f87b9b33bebfa0c07a7ed9eee1e987be664efb677cddc5326f25e637` | `public/media/case-learn-8b/clip-4-ru-390.mp4` |
