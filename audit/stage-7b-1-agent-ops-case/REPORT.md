# Stage 7B.1 · Agent Ops Console

**IMPLEMENTED — FINAL MEDIA/7A ACCEPTANCE PENDING** · 02.12.2026

Кейс EN/RU работает в существующем режиме A+ локального ревью. Home ведёт к нему из списка после Partner Portal и перед Learn. В истории показан один прогон: строка очереди, реплика в 09:20, выдержка KB-118, вердикт с обоснованием и восстановление черновика после Undo. Показаны синтетические данные в исходной локализации и USD. P1 исключён по брифу, O4 остаётся открыт.

## База и изменения

- Stage 7B.0: чистая ветка `codex/stage-7b-0-agent-ops-case-preparation` на `a3cb4ab7ee0865d53fdf7ad5961085b75a237f37`. `cae5b97e76fdb1b36d2efb1738fb62b6b75b3530` и `9a5acd58869065bf73588276ab3c0a73bc4d81c1` входят в историю.
- Stage 7B.1: отдельная ветка `codex/stage-7b-1-agent-ops-case`. В `vercel.json` Git deployments выключены для этой ветки.
- `src/review/AgentOps.astro`, `src/copy/agent-ops-case.ts`, `astro.config.mjs`: две локали, метаданные, композиция и регистрация маршрутов в режиме A+ review. В production build ветка не экспортирует эти маршруты и не копирует закрытые файлы.
- `src/components/portfolio/PortfolioHome.astro`, `src/copy/portfolio.ts`: действующая локализованная ссылка в существующем supporting work. Текст перенесён в файл кейса.
- `src/components/portfolio/PortfolioPlayer.astro`: подпись длительности стала необязательной для нового кейса. Действующие подписи и управление B2B сохранены. Плеер, увеличение, меню, NK/Onest и подвал переиспользованы. [Карта композиции](../../ds/screens/agent-ops-case.md)
- Доказательства находятся в отдельном ZIP. Хеши и имена входов зафиксированы в репозитории. [Manifest](MEDIA-MANIFEST.json) · [Указатель архива](EVIDENCE-LINKS.md)

## Product runtime и проверка сценария

Использован отдельный detached worktree Agent Ops на `1f18f04a479355d12124ddff6af67a2b3107a139`, ветка-кандидат `claude/stage-7a-6-1-final-interaction-closure`. Сборка конфигурацией `shift-board/vite.config.ts` из исходников этого SHA. Приложение собрано и снято без правок. Независимый промежуточный PARTIAL относится к `080a9ce`. Финального принятого SHA и области приёмки 7A к передаче не было. [Кандидат в GitHub](https://github.com/NikitaKanarev97/Agent-ops-console/commit/1f18f04a479355d12124ddff6af67a2b3107a139)

| Проверка | Доказательство |
| --- | --- |
| Q1, клип 5 | Нативная очередь, переход из первой строки к `run-24a8-0920`, выделенная реплика, открытая выдержка KB-118. DOM assertions и timecodes в `product/actions/clip-5-*.json`. Кадры из MP4 в `product/frames/`. |
| Q1, клип 6 | `Risky`, введённое обоснование, pending и явная кнопка Undo. После нажатия отмечен тот же verdict, значение textarea сохранено, поле снова редактируемое. Доказательства в `product/actions/clip-6-*.json`, `product/frames/`, `product/originals/{pending,restored}-*.png`. |
| Q1, delivery | Восемь MP4, две истории в четырёх вариантах. Chrome CDP, реальное время, H.264, 30 fps, без аудио. FFprobe и полное декодирование выполнены. Браузерная проверка play и HTML controls описана ниже. |
| Q2, статические свидетельства | Сохранённые stills Sentry, n8n, Langfuse, Asana и Coda сопоставлены с новым кейсом. [Сопоставление](REFERENCE-MAPPING.md) |
| Q1/Q2, оставшаяся граница | Просмотр всех клипов человеком на 1× и независимая оценка финальной композиции и motion остаются открытыми. Сверка кадров и логов проверяет наблюдаемые состояния и читаемость выбранных остановок. |

## QA сайта

Матрица и проверки приведены в `logs/browser-qa.json` и `logs/browser-qa.log` архива. До реализации страницы Agent Ops не было, EN/RU возвращали 404 в исходном A+ review runtime. Для существующих страниц сняты сравнимые BEFORE/AFTER. Production build проверен отдельно.

- Chrome 158, EN/RU 1440×900, 768×1024, 390×844 и 360×844. Снято по восемь fold и full-page Agent Ops. Для 768 ограничен размер мобильного кадра по ширине оригинала, затем повторены оба локализованных захвата.
- На тех же восьми сочетаниях размеры, читаемость и горизонтальный overflow проверены на Home, Agent Ops, Partner Portal и Learn. По 16 fold/full-page пар у B2B и Learn совпали попиксельно. Home меняется в supporting work.
- На 1440 и 360 в обеих локалях проверены Home → Agent Ops → Learn → All work, смена языка с сохранением #evidence и фокусом секции, открытие обоих клипов Enter, реальная загрузка MP4 и пауза после ухода из viewport. На 360 включён reduced motion и проверены fullscreen API и цели управления от 44 px. Проверены открытие оригинала, исходный размер, Escape, кнопка закрытия и возврат фокуса. Статика доступна в обеих локалях без JS.
- Axe WCAG A/AA на основной области экрана без найденных нарушений в четырёх прогонах. Читаемость кадров проверена по fold/full-page и фрагментам. Прямой внешний video benchmark и человеческий просмотр 1× остаются в независимой проверке.
- `npm run check`, `npm run build`, `check:content`, `check:css`, `check:harmony` прошли. `verify:learn` дал 110 проверок маршрутов/локалей/viewport, 12 CTA и reload, 0 сбоев. Отдельной lint-команды нет. Scoped CSS проверен в production build. Геометрия review-only маршрутов проверена в браузере.
- Редакционный текст с заголовками и подписями двух клипов составляет 181 слово EN и 154 RU. Полные тексты, подписи и метаданные включены как COPY-EN.md и COPY-RU.md.

## Оставшиеся входы

1. Независимый вердикт 7A по точному SHA и области P2/P3, включая Q1/Q2 и отмеченный ревьюером бэклог.
2. Если принятый пакет подтверждает показанные состояния на этом же SHA и принимает эти клипы, достаточно сверить хеши и обновить статусы в `MEDIA-MANIFEST.json`. Если нужны канонические замены, подставить затронутые `product/web/{clip-5,clip-6,queue,evidence,quote,restored}-<locale>-<device>.*` и их `product/originals/`, `product/actions/`, `product/frames/`. Идентификаторы `assetId` остаются прежними. Точные файлы, viewport и fixture даны в [manifest](MEDIA-MANIFEST.json). Изменения 7A проверяются по сценарию и ретестятся адресно.
3. Независимое ревью кейса включает читаемость, 1× playback и финальное сравнение подачи. O4 и Approvals остаются в продуктовом потоке 7A.

[Реестр утверждений](CLAIM-LEDGER.md) · [Карта прогресса](PROGRESS.md)
