# Stage 9.1 · Готовность к выпуску

**02.12.2026 · PARTIAL — закрытый источник для Vercel и решение владельца pending.** Локальный build через аутентифицированную загрузку проверен из чистого checkout. Пакет доступен для финального визуального ревью. [Условия выпуска](RELEASE-CHECKLIST.md)

| Git | SHA |
| --- | --- |
| База и evidence Stage 9 | `4a0d036466d2af70aecb7e52c3cedef270c9a921` |
| Runtime Stage 9 для сравнения | `1925886319a535eb2b41a9481f6b96c03b3302aa` |
| Runtime Stage 9.1 | `96baa2093cbefcd82f4d901644c5db755b76d1ed` |
| Evidence Stage 9.1 | Коммит с этим отчётом на ветке [codex/stage-9-1-release-readiness](https://github.com/NikitaKanarev97/site-portfolio/tree/codex/stage-9-1-release-readiness/audit/stage-9-1-release-readiness) |

## Сборка

Оригиналы Partner Portal и Agent Ops занимают 14 681 798 байт, крупнейший файл — 1 332 597 байт. Размеры укладываются в порог GitHub в 100 MiB на файл. GitHub сообщает размер репозитория около 2,3 GiB. Ограничения Vercel в 100 MB для Hobby и 1 GB для Pro относятся к загрузке исходников через CLI. Для Git-сборки проверена настройка проекта Node 24.x. [GitHub](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github) · [Vercel](https://vercel.com/docs/limits)

Выбран закрытый ZIP с 74 файлами из манифеста Stage 9. Исторический кадр `portal-shipped-stock.png` разрешён для закрытого кандидата, поэтому в публичную Git-ветку входят код и хеши. Два исходных архива нужны один раз для подготовки ZIP. На штатной сборке `prebuild` загружает ZIP по HTTPS, проверяет размер, SHA‑256 ZIP и каждого файла, затем подготавливает файлы для Astro. Ещё 24 оригинала Learn проверяются из checkout. Использован уже зафиксированный в lockfile `fflate`. [Происхождение кадра](../stage-5-2-flagship-visual-closure/CLAIMS-AND-PROVENANCE.md) · [Команды и параметры](RELEASE-CHECKLIST.md)

## Независимо подтверждено до Stage 9.1

Проверены состав и история Stage 9 на указанной базе. Ревьюер 8B подтвердил целостность ZIP, 123/123 хеша, полное декодирование и покадровую выборку 12 MP4. Вердикт Stage 9 остался **PARTIAL — FINAL REVIEW PENDING**. [Stage 9](../stage-9-final-portfolio-integration/REPORT.md) · [Stage 8B](../stage-8b-learn-case-closure/EVIDENCE-LINKS.md)

## Проверки исполнителя

| Проверка | Результат |
| --- | --- |
| Чистый shallow checkout на C:, Node 24.18.0 / npm 11.16.0 | `npm ci`, `npm run check`, `npm run build`, `npm run check:css`, `npm run check:content`, `git diff --check` прошли. 27 страниц, 0 ошибок и предупреждений Astro check, 164 подсказки, 0 находок в 173 HTML. npm повторил 8 известных записей audit и предупреждение по install script вложенного Sharp. [Бэклог](../stage-6-2-evidence-handoff/TECHNICAL-BACKLOG.md) |
| Доставка оригиналов | Подлинный ZIP вернул HTTP 200 по HTTPS с Bearer. Отсутствие credentials, HTTP 401, укороченный ZIP и SHA‑256 mismatch остановили сборку до Astro. Локальный preflight указал имя при удалении и порче одного оригинала. |
| Статический результат | 1 066/1 066 файлов совпали побайтово с runtime Stage 9. 98/98 SHA‑256 на диске и 98/98 по HTTP. Четыре контрольных fold JPEG также совпали по SHA‑256. |
| Chrome 158.0.8127.89 | 17 сочетаний Home и трёх кейсов EN/RU 1440/390 и Agent RU 320. 24 сочетания плеера, локали и ширины. Проверены постеры, выбор источников, явный запуск и пауза, Range 206, мобильный fullscreen, reduced motion и отсутствие автозапуска. 10 проверок навигации и фокуса, обе цепочки Home → Portal → Agent → Learn → Portal, Contact, About, CV и четыре старых direct URL. Три ожидаемых 404, без неожиданных 404 и ошибок консоли. Остальные сочетания из матрицы Stage 9 сохранены в исходном ZIP. |
| Playwright WebKit 27.2 на Windows | 10 страниц EN 1440/RU 390. В каждом кейсе на обеих ширинах загрузился постер и началось воспроизведение первого плеера, 6/6. Нативный Safari и физический iPhone остаются вне этого прогона. |
| ZIP и CV | ZIP Stage 9 скачан повторно через Drive, 72/72 внутренних хеша, права совпали с ZIP 8B. Обе страницы CV визуально проверены. [Индекс ревью](EVIDENCE-LINKS.md) · [Предложения EN/RU и Upwork](CV-UPWORK-REVIEW.md) |

Обе существующие GitHub Actions workflow автоматически запускаются только на `portfolio/b2b-case-visual-v1`. При осознанном ручном запуске на этой ветке их шаг `npm run build` потребует штатного источника медиа. Workflow и настройки проекта Vercel не редактировались. Git deployment этой ветки выключен в [vercel.json](../../vercel.json); настройки подтверждены до push. Production и preview build в Vercel в этом этапе не запускались.

Полные журналы Stage 9.1 сохранены у владельца в `Stage-9-1-release-readiness/qa/`. В той же закрытой папке отдельно лежит `portfolio-media.zip` для настройки сборки.

## Pending

- Разрешение на использование точного комплекта в release build и доступ сборочного окружения к закрытому хранилищу. HTTPS-путь проверен на локальном origin с Node той же major-версии, что у Vercel. Размещение и загрузка из штатного Vercel build ожидают решения владельца.
- Итоговая оценка сайта и 12 непрерывных просмотров 1×. Технический старт воспроизведения подтверждён отдельно. [Плейлист](EVIDENCE-LINKS.md#просмотр-12-роликов-при-1)
- Решение о CV/Upwork и выпуске.
