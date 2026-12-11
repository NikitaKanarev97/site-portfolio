# J2 · Матрица маршрутов

**11.12.2026 · R25-B.** OD-10: Pawly и Vet Clinic возвращают HTTP 404 в EN/RU. Выбор применён также к их прямым страницам preview; в вопросе о решении был предусмотрен отдельный выбор для preview. Встроенный Learn сохраняет доступ и получает noindex. Для Agent Ops продолжает действовать закреплённое правило 308 на соответствующую локаль актуального кейса.

HTTP проверен GET с пошаговым чтением Location. В таблице путь в столбце canonical указан относительно `https://kanarev.com`. Прочерк в robots означает отсутствие директивы в ответе, а не наблюдение поискового индекса. Входящие ссылки учитывают эквивалентный слеш, если совпадает query. Sitemap проверен на точное совпадение URL. Ссылки из preview, состояния браузера и связанные ресурсы описаны после таблиц.

## Локальный кандидат · фактические ответы Astro Preview

| URL | До · HTTP | После · HTTP и переход | После · robots | После · canonical | В sitemap | Вход из активного сайта | Ожидается на Vercel |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/preview/learn-rebuild/en` | 200 | 200 | noindex, nofollow | — | — | — | 200 |
| `/preview/learn-rebuild/en/` | 200 | 200 | noindex, nofollow | — | — | — | 200 |
| `/preview/learn-rebuild/ru` | 200 | 200 | noindex, nofollow | — | — | — | 200 |
| `/preview/learn-rebuild/ru/` | 200 | 200 | noindex, nofollow | — | — | — | 200 |
| `/preview/partner-portal-rebuild/en` | 200 | 200 | noindex, nofollow | — | — | — | 200 |
| `/preview/partner-portal-rebuild/en/` | 200 | 200 | noindex, nofollow | — | — | — | 200 |
| `/preview/partner-portal-rebuild/ru` | 200 | 200 | noindex, nofollow | — | — | — | 200 |
| `/preview/partner-portal-rebuild/ru/` | 200 | 200 | noindex, nofollow | — | — | — | 200 |
| `/preview/pawly-rebuild/en` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/preview/pawly-rebuild/en/` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/preview/pawly-rebuild/ru` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/preview/pawly-rebuild/ru/` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/preview/vet-clinic-rebuild/en` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/preview/vet-clinic-rebuild/en/` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/preview/vet-clinic-rebuild/ru` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/preview/vet-clinic-rebuild/ru/` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/prototypes/learn` | 200 | 200 | noindex | — | — | — | 200; noindex |
| `/prototypes/learn-landing/` | 200 | 200 | — | — | — | — | 200 |
| `/prototypes/learn-landing/en/` | 200 | 200 | — | — | — | — | 200 |
| `/prototypes/learn/` | 200 | 200 | noindex | — | — | — | 200; noindex |
| `/prototypes/learn/?lang=en` | 200 | 200 | noindex | — | — | — | 200; noindex |
| `/prototypes/learn/?lang=ru` | 200 | 200 | noindex | — | — | — | 200; noindex |
| `/prototypes/learn/en/` | 404 | 404 | noindex, nofollow | — | — | — | 404 |
| `/prototypes/learn/home/` | 200 | 200 | noindex | — | — | — | 200; noindex |
| `/prototypes/learn/home?lang=en` | 200 | 200 | noindex | — | — | — | 200; noindex |
| `/prototypes/learn/home?lang=ru` | 200 | 200 | noindex | — | — | — | 200; noindex |
| `/prototypes/learn/index.html` | 200 | 200 | noindex | — | — | — | 200; noindex |
| `/prototypes/learn/ru/` | 404 | 404 | noindex, nofollow | — | — | — | 404 |
| `/ru/prototypes/learn` | 404 | 404 | noindex, nofollow | — | — | — | 404 |
| `/ru/prototypes/learn/` | 404 | 404 | noindex, nofollow | — | — | — | 404 |
| `/ru/work/agent-ops` | 200 | 200 | — | `/ru/work/agent-ops/` | — | `/ru/`, `/work/agent-ops/`, `/ru/work/partner-portal/`, `/ru/work/agent-ops/` | 200 |
| `/ru/work/agent-ops-console` | 200 | 200; meta refresh → /ru/work/agent-ops/ | noindex | `/ru/work/agent-ops/` | — | — | 308 → `/ru/work/agent-ops/` |
| `/ru/work/agent-ops-console/` | 200 | 200; meta refresh → /ru/work/agent-ops/ | noindex | `/ru/work/agent-ops/` | — | — | 308 → `/ru/work/agent-ops/` |
| `/ru/work/agent-ops/` | 200 | 200 | — | `/ru/work/agent-ops/` | да | `/ru/`, `/work/agent-ops/`, `/ru/work/partner-portal/` | 200 |
| `/ru/work/pawly` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/ru/work/pawly/` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/ru/work/vet-clinic` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/ru/work/vet-clinic/` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/work/agent-ops` | 200 | 200 | — | `/work/agent-ops/` | — | `/`, `/work/partner-portal/`, `/work/agent-ops/`, `/ru/work/agent-ops/` | 200 |
| `/work/agent-ops-console` | 200 | 200; meta refresh → /work/agent-ops/ | noindex | `/work/agent-ops/` | — | — | 308 → `/work/agent-ops/` |
| `/work/agent-ops-console/` | 200 | 200; meta refresh → /work/agent-ops/ | noindex | `/work/agent-ops/` | — | — | 308 → `/work/agent-ops/` |
| `/work/agent-ops/` | 200 | 200 | — | `/work/agent-ops/` | да | `/`, `/work/partner-portal/`, `/ru/work/agent-ops/` | 200 |
| `/work/pawly` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/work/pawly/` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/work/vet-clinic` | 200 | 404 | noindex, nofollow | — | — | — | 404 |
| `/work/vet-clinic/` | 200 | 404 | noindex, nofollow | — | — | — | 404 |

## Текущий Vercel production · фактические ответы 11.12

Production `368fcd71cd87345ec41071973647dd89e35a1d9a`. На нём остаются старые страницы и ссылки. Этот ответ относится к опубликованному сайту. Наш кандидат на Vercel не выкладывался.

| URL | HTTP и Location | Robots | Canonical | В sitemap | Вход из активного сайта |
| --- | --- | --- | --- | --- | --- |
| `/preview/learn-rebuild/en` | 200 | noindex, nofollow | — | — | — |
| `/preview/learn-rebuild/en/` | 200 | noindex, nofollow | — | — | — |
| `/preview/learn-rebuild/ru` | 200 | noindex, nofollow | — | — | — |
| `/preview/learn-rebuild/ru/` | 200 | noindex, nofollow | — | — | — |
| `/preview/partner-portal-rebuild/en` | 200 | noindex, nofollow | — | — | — |
| `/preview/partner-portal-rebuild/en/` | 200 | noindex, nofollow | — | — | — |
| `/preview/partner-portal-rebuild/ru` | 200 | noindex, nofollow | — | — | — |
| `/preview/partner-portal-rebuild/ru/` | 200 | noindex, nofollow | — | — | — |
| `/preview/pawly-rebuild/en` | 200 | noindex, nofollow | — | — | — |
| `/preview/pawly-rebuild/en/` | 200 | noindex, nofollow | — | — | — |
| `/preview/pawly-rebuild/ru` | 200 | noindex, nofollow | — | — | — |
| `/preview/pawly-rebuild/ru/` | 200 | noindex, nofollow | — | — | — |
| `/preview/vet-clinic-rebuild/en` | 200 | noindex, nofollow | — | — | — |
| `/preview/vet-clinic-rebuild/en/` | 200 | noindex, nofollow | — | — | — |
| `/preview/vet-clinic-rebuild/ru` | 200 | noindex, nofollow | — | — | — |
| `/preview/vet-clinic-rebuild/ru/` | 200 | noindex, nofollow | — | — | — |
| `/prototypes/learn` | 200 | — | — | — | — |
| `/prototypes/learn-landing/` | 200 | — | — | — | `/ru/work/learn/` |
| `/prototypes/learn-landing/en/` | 200 | — | — | — | `/work/learn/` |
| `/prototypes/learn/` | 200 | — | — | — | — |
| `/prototypes/learn/?lang=en` | 200 | — | — | — | — |
| `/prototypes/learn/?lang=ru` | 200 | — | — | — | — |
| `/prototypes/learn/en/` | 404 | noindex, nofollow | — | — | — |
| `/prototypes/learn/home/` | 200 | — | — | — | — |
| `/prototypes/learn/home?lang=en` | 200 | — | — | — | `/work/learn/` |
| `/prototypes/learn/home?lang=ru` | 200 | — | — | — | `/ru/work/learn/` |
| `/prototypes/learn/index.html` | 200 | — | — | — | — |
| `/prototypes/learn/ru/` | 404 | noindex, nofollow | — | — | — |
| `/ru/prototypes/learn` | 404 | noindex, nofollow | — | — | — |
| `/ru/prototypes/learn/` | 404 | noindex, nofollow | — | — | — |
| `/ru/work/agent-ops` | 404 | noindex, nofollow | — | — | — |
| `/ru/work/agent-ops-console` | 200 | — | `/ru/work/agent-ops-console/` | — | `/ru/`, `/work/agent-ops-console/`, `/ru/work/agent-ops-console/` |
| `/ru/work/agent-ops-console/` | 200 | — | `/ru/work/agent-ops-console/` | да | `/ru/`, `/work/agent-ops-console/` |
| `/ru/work/agent-ops/` | 404 | noindex, nofollow | — | — | — |
| `/ru/work/pawly` | 200 | — | `/ru/work/pawly/` | — | `/ru/` |
| `/ru/work/pawly/` | 200 | — | `/ru/work/pawly/` | да | `/ru/` |
| `/ru/work/vet-clinic` | 200 | — | `/ru/work/vet-clinic/` | — | `/ru/`, `/ru/work/learn/` |
| `/ru/work/vet-clinic/` | 200 | — | `/ru/work/vet-clinic/` | да | `/ru/`, `/ru/work/learn/` |
| `/work/agent-ops` | 404 | noindex, nofollow | — | — | — |
| `/work/agent-ops-console` | 200 | — | `/work/agent-ops-console/` | — | `/`, `/work/agent-ops-console/`, `/ru/work/agent-ops-console/` |
| `/work/agent-ops-console/` | 200 | — | `/work/agent-ops-console/` | да | `/`, `/ru/work/agent-ops-console/` |
| `/work/agent-ops/` | 404 | noindex, nofollow | — | — | — |
| `/work/pawly` | 200 | — | `/work/pawly/` | — | `/` |
| `/work/pawly/` | 200 | — | `/work/pawly/` | да | `/` |
| `/work/vet-clinic` | 200 | — | `/work/vet-clinic/` | — | `/`, `/work/learn/` |
| `/work/vet-clinic/` | 200 | — | `/work/vet-clinic/` | да | `/`, `/work/learn/` |

## Переходы, локали и медиа

- **Pawly и Vet Clinic.** До правки основные страницы возвращали 200, canonical на собственный URL со слешем и не отправляли noindex. Смена EN/RU вела к парному кейсу; Vet ссылался дальше на Pawly. Прямые preview возвращали 200 с `noindex, nofollow`, без canonical и sitemap. Теперь все 16 входов дают штатный 404 без Location и ссылок из Home, рабочих кейсов, других preview и sitemap. В Astro Preview удалённые RU URL показывают общий английский 404. Действующие кейсы EN/RU сохраняют свои локальные страницы.
- **Agent Ops.** Четыре явных записи `vercel.json` с `permanent: true` на старый slug. Ожидаемый HTTP 308 с указанным Location следует из конфигурации. Astro Preview отдаёт 200 HTML-переход с noindex и canonical конечной страницы. Chromium проходит “meta refresh” в правильную локаль. На текущем production старый slug отвечает 200 страницей старого кейса, а новый slug отвечает 404. Фактический HTTP 308 нового кандидата ждёт хостинга того же SHA. [Vercel Redirects](https://vercel.com/docs/project-configuration#redirects)
- **TRASSIR Learn.** Экспорт размечен исходным SHA `0d69fb341ca14e58f357970a6ea6a9706807624b`. Astro добавляет noindex ко всем HTML встроенного продукта, включая глубокие страницы. URL без слеша и `/index.html` отвечают 200 и переводят браузер на рабочий `/prototypes/learn/` с сохранением query и фрагмента. Штатный вход из preview и лендинга — `/prototypes/learn/home?lang=en|ru`. Прямые языковые префиксы под product base и под `/ru/prototypes/` дают 404. Product HTML не объявляет canonical и не входит в sitemap. Встроенный лендинг под `/prototypes/learn-landing/` — соседняя поверхность со своим доступом; решение noindex для продукта его не затрагивает.
- **Достижимость.** Три основные карточки Home ведут в рабочие кейсы EN/RU, из них CTA наружу на старые сборки отсутствуют. У текущего кандидата прямой запуск Learn остаётся в `/preview/learn-rebuild/{en,ru}/` и в лендинге. У preview Learn следующая карточка ведёт на действующий Partner Portal в той же локали. Прямой PP preview сохранился и открывает вторую локаль без ссылки на старый deployment. Прямая ссылка Agent Ops из старого опубликованного кейса и ссылка PP из опубликованного кейса теперь требуют входа Vercel.
- **Stage O.** Охват сохраняемых маршрутов включает Home/About и три кейса EN/RU, /preview/partner-portal-rebuild/{en,ru}/, /preview/learn-rebuild/{en,ru}/, /preview/film-common/{en,ru}/, /prototypes/learn/ и /prototypes/learn-landing/ с дочерними страницами. Ресурсы `__portfolio-media/s10-pp-*`, `s10-ao-*`, `s10-learn-*`, дополнительные кадры `/media/rebuild/{partner-portal,learn}/` и `/media/creative/`, выгрузку `public/prototypes/learn{,-landing}/` и сопутствующие файлы следует учитывать как потенциально активные до проверки конкретных ссылок. Списки источников и связей по маршруту в закрытом `media-by-route.json`. Ресурсы снятых кейсов Pawly/Vet отмечены для пересчёта достижимости. Файлы медиа из public сохранены; генерируемые OG снятых кейсов исключены вместе с маршрутами.
