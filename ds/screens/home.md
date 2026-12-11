## Pawly Home Cover V1 · 02.11.2026 · implementation for independent review

Only the Pawly Home stage changes; WorkStage routes theme=pawly + usage=home to `pawly/PawlyHome.astro`, the case-page cover keeps its markup (old Pawly grid scoped `:not(.work-stage--home)`). Composition A (completed return): the product's own uncaptioned drop-off proof frame + one whole Order Details V1.1 hero card (Return confirmed · Baikal is home · 14:52 · pickup/return photos · Marina K.) from Pawly main a327d73, on the existing `--surface-cover-pawly` stage. One caption ties the two: the photo is the 14:52 proof. Desktop: photo fills the row beside the record, shared top/bottom edges, 5fr:4fr at bp-lg, 3fr:2fr at bp-xl. Below bp-lg: photo 16:10 → caption → card; md caps the card with existing space-48; below md the stage inset is space-3. No payment, review, route or dock in the excerpt; outcome, evidence and CTA unchanged. B (active walk) tested and rejected. Crops, hashes and parity with the supplied references: audit/pawly-home-cover-premium-v1/v1/assets/PROVENANCE.md; evidence: audit/pawly-home-cover-premium-v1/v1/REPORT.md.

## Vet Home Cover V1 · 02.11.2026 · implementation for independent review

Only the Vet Home stage changes: one accepted Visit Record V1.3 excerpt (source 5ae80f6, included in accepted product merge 3835c4f) replaces the old three-role screenshot stack. At 1440: contiguous visit heading, Quick Trace, clinical note and complete prescription with its calculation limitation. At 390/360: native patient/visit/Quick Trace and first complete clinical field; no compressed desktop table. Below bp-lg the narrow panel is width-capped by existing space-48. Source files, exact rectangular crops and lossless output hashes: audit/vet-home-cover-v1/sources/manifest.json. VetHome reuses CaseScreen, semantic vet surface and existing spacing/type roles. All hero/Agent/B2B/Learn/Pawly decisions and case-page media remain baseline; VetStage chooses this composition only when the Home href exists. Matched evidence and limitations: audit/vet-home-cover-v1/REPORT.md.

## Homepage cover polish · 01.11.2026 · pending independent review

Retain Premium V3.1's Editorial Bridge, order, typography, actions and proofFirst.
PortalHome uses Home-only row-19 source exports: a complete neutral shell, one
uniform 1px border per candidate, separation between candidates, both products
and the buyer's Apply action at desktop and mobile. The editorial 41/48 remains
fixture context. From Source UI Fix V1.1 (02.11.2026), these four Portal captures
come from the real B2B Resolution Center shell at product revision 36be1d8,
without capture-time CSS or DOM reconstruction. External alpha follows its
measured native radius, preserving the border and revealing the blue-gray stage.
Current native provenance: audit/b2b-source-ui-v11/product/manifest.json. The old
capture-only corrections remain historical evidence; case media is unchanged.
AgentHome uses variant A: the real consequence panels on its existing neutral
stage, transparent external canvas and neutral-stage header. Source text and
panel styling remain authentic. Variant B (rounded native dark container) is
preserved in the review screenshots. Both variants use the same native scale.
Hero portrait is 80px at bp-md, 112px at bp-lg, 64px below bp-md; existing DS space
tokens compose these sizes. Same image, positioning, link and mobile dimensions.
Pawly and Vet renderer, content and images are unchanged.

## Homepage Premium V3.1 · focused corrections · 01.11.2026

Option A remains the composition. Existing roles/tokens and native sources remain.
The Home-only action grid uses an accent heading-xl Work link with a down arrow;
CV and CopyEmail are secondary, on one deliberate row below 1440. The selectable
address occupies its own track across those two actions. At bp-xl all actions and
the address share the support rail. Each action retains a 48px target and native
hover/press/focus. CopyEmail's wrapper remains in the DOM (CSS subgrid).

On phones, Hero uses flow-pair between its grid rows and the work list follows
its bridge by flow-pair. First cover alone opts into `proofFirst`: title → native
scene → outcome → evidence/CTA in DOM. From bp-md the outcome rejoins the heading
rail; at bp-lg the original two-column title/outcome arrangement is retained.
AgentHome's DOM now reads native scene then explanation. It remains full width
through intermediate widths; only bp-xl pairs story and image at the accepted
2:5 desktop proportion. No duplicated, cropped, retouched or replaced media.
Pawly and other covers retain their default markup and composition.

Review evidence: `audit/portfolio-home-v3/stage-01/v3.1/REPORT.md`.
Independent visual acceptance remains with ChatGPT.

## Homepage Premium V3 · Option A — Editorial Bridge · 01.11.2026

Supersedes the historical hero/index and first-four cover layout below. Authorized
implementation of research/portfolio-home-v3-2026-11-01; independent visual
acceptance remains pending. Routes `/` and `/ru/` share one composition.

- Existing Navbar (Home-only language-list semantics corrected), name/role,
  unchanged two-line DS/Display/Home. Small real
  portrait links to About: 64px square on phones, 96px 3:4 in desktop support rail.
- Factual specialization, primary `#work` TextLink, CV PDF and CopyEmail. EN
  authorization stays verbatim; RU keeps its intentional absence. Below bp-md,
  primary action has its own row, secondary CV/copy share a row, selectable address
  follows. No five-link index before the product proof.
- Hero to work uses flow-node; a border-default seam, Selected work and decorative
  01—05 count connect to the actual first card. No duplicate hero screenshot.
- First four FeaturedCase use opt-in `editorial`: heading-4xl + heading-xl outcome,
  flow-text before native stage; existing CTA/evidence remain. Fifth Pawly receives
  the original default layout, text, media, route and interactions.
- Agent: real accepted financial-consequence image, no asset changes. Desktop
  2:5 story/UI, 16px vertical and stage-inset horizontal fields. Below bp-lg native
  responsive image comes first, supporting story follows. No artificial clipping.
- Portal: native source row/two choices, 1:4 story/UI from bp-lg. 41/48 remains a
  fixture, not a measured outcome. No source replacements.
- Learn: one warm field around one dominant native task-led scene; two factual
  paths come from existing case copy. No nested navy frame. Phone stacks headline,
  native mobile capture, then two path labels. Case-page renderers are untouched.
- Vet: existing presentation/media preserved, only opt-in editorial head.
- Four Webflow previews: 4 columns from bp-lg, 2 on tablet, compact rows on mobile;
  existing progressive anchors and four native dialogs. Process/contact/footer
  content and behavior stay current. Inter-section gaps otherwise unchanged.

All dimensions, typography, colors and movement use existing DS roles/tokens.
No token or motion changes. Evidence: audit/portfolio-home-v3/stage-01/REPORT.md.

## Роберт · текущая карта Home · 07.10.2026

**Доводка · 07.10.2026.** Под превью — описание сделанной работы и CTA. Portal: 38 и цитата с количеством через запятую, без дополнительной пометки. Pawly: подпись о подтверждении передачи и датированном возвращении. Hero: TextLink arrow для CV и центрированная строка CopyEmail action от bp-md. Портрет ожидает другой подтверждённый снимок владельца (F42).

Актуальная composition EN/RU по пакетам 01–06, заменяет исторические варианты ниже. Onest во всех ролях сайта; documentary UI сохраняет собственную типографику. Home display 36/64/80/112 px; section-gap 128/192 px до/от bp-lg. Акцентный тезис #D43220, Portal scene #DDD5FF.

| Узел | Композиция |
|---|---|
| Navbar | NK 32 px, цель 48 px, строка 80 px; меню/trigger ds-body-sm, без нижней линии |
| Hero | имя/роль слева; оба тезиса ds-display-home на общей левой оси; desktop две равные колонки с gap space-16: copy/actions слева, портрет с единственным вертикальным индексом работ справа; mobile портрет/index до copy. Индекс без номера/стрелки/линии, ds-body-base, цель 48 px |
| Featured | пять одинаковых белых шапок, h2 ds-display-6xl + пояснение ds-heading-xl справа от bp-lg, ниже на mobile. Номера сняты. Локальные материалы сохраняют собственную форму, целые native кадры, CaseScreen edge/native. Под ними описание сделанной работы и CTA с IconArrow; года и линии сняты с превью, даты сохранены в кейсах |
| Agent material | тёмный media wrapper, человек SVG + Human review body-sm; existing hooks/motion и inverse focus. Внешние title/CTA на белом |
| Portal material | butter surface-cover-portal, 38 + редакционная цитата с количеством через запятую, без дополнительной пометки и mini-tags |
| Learn material | navy, без стрелок/номеров/линий. 3:2 от bp-lg: материал + current unit слева, native passport справа на два ряда; mobile ресурс → материал → паспорт |
| Vet material | sage, три верхневыравненных capture-колонки от bp-lg, одна ниже. Одна подпись о трёх ролях, 30 секунд — исходное ограничение |
| Pawly material | demo-фото и настоящий отчёт по верхней оси, 2:1 от bp-lg, gap space-8; mobile последовательно во всю колонку |
| DevelopmentStrip | SectionHead size=lg, одна подводка о дизайне/Webflow; четыре превью без повторных role-подписей. Полная роль в ProjectDialog |
| How I work | SectionHead size=lg и ссылка слева, три шага справа. Desktop 1:3, внутри три равных колонки; mobile последовательный список |
| Contact | h2 ds-display-7xl; пояснение и contacts в двух колонках desktop, mobile заголовок → текст → выделяемый mailto/email → CV/LinkedIn. CopyEmail address без copy hint; Hero action сохраняет copy API |
| Footer | ds-body-sm Copyright 2026 / Авторские права 2026, без географии/таймера |

Публичные тексты соответствуют CONTENT-RULES.md: запрещённые статусные плашки сняты; задача, роль, сделанные решения и подтверждённый результат остаются. Ограничения источников описываются связно, новых claims/метрик не добавлено. AuthorPortrait work-index использует прежнее фото 128/192 px до/от bp-lg, без изменений лица; statement сохраняет About. Contact/Footer остаются общими во всех маршрутах. Сводка проверки основы — tasks/robert-review-2026-10-07/reports/01-result.md; точные визуальные результаты владельцев — reports/02…06-result.md.

## H · историческая карта · 04.10.2026

**05.10.2026 · ритм секций и локаль кадров.** Hero → Featured использует общий `section-gap`: 96 px ниже bp-lg, 128 px от bp-lg, как промежутки между работами и остальными секциями. Исключение `flow-group` (48 px) удалено. Eyebrow → список остаётся внутренней парой `flow-node` (32 px). LearnStage выбирает native RU кадры из `art-direction/learn-ru` для русской версии, EN кадры — из `art-direction/learn`.

**Замечание владельца о краях, 04.10.2026:** Hero proof и все пять WorkStage используют полный native кадр внутри белого CaseScreen с полями и radius-lg. FeaturedCase — article с независимым увеличением снимков и ссылками названия/CTA. Один MediaZoom в BaseLayout: белая панель, целое изображение и отдельное описание, актуальный узкий исходник на mobile. Пять внешних карточек всегда radius-lg. Это заменяет ранее записанную кликабельную обёртку всего блока и нулевые внешние радиусы.

**H-ART-01..03, актуально:** compact role/index precede native Agent approval UI; biography/actions follow it on mobile. Settled EN/RU geometry determines visibility; previous H1 RU five-links-in-window claim was wrong. LearnStage connects actual material/current unit/passport; VetStage shows three visit roles instead of repeating Portal38. Agent interlock, Portal/Pawly preserved.

Роль Display/5xl и компактный индекс пяти native anchors. Desktop: биография, авторизация и действия слева; целая native карточка одобрения $340 справа. Mobile: роль → все пять входов → реальный UI → биография/авторизация/CV/email. Показанная карточка — принятый прототип, не бизнес-метрика. Все пять работ открыты в принятом порядке. WorkStage: Agent — две целые панели и рубеж человека; Portal — исходная строка 38; Learn — общая статья, текущий ресурс 03 и паспорт программы; Vet — планшетный след, счёт и публикация владельцу; Pawly — demo photograph/confirmed report. 30 секунд — небольшая подпись исходного ограничения Vet. Mobile индекс в двух колонках, все native материалы целиком в последовательном потоке.

# Screen: Home

**05.10.2026 · RU.** Версия 4394: двухстрочный Hero, пять якорей работ, AuthorPortrait и WorkStage. Из RU Hero, метаданных, OG и Footer исключены личные географические сведения; authorization не рендерится при `null`. EN сохраняет полный состав.

**Редакция 2026-09-09:** три крупные работы, две дополнительные в раскрываемом списке; новые CaseArtwork вместо стопок, контекст перед изображением. Актуальная карта и критерии — `case-presentation.md`. Старые описания обложек ниже сохраняют историю предыдущей версии.

**Маршрут:** `/` · файл `src/pages/index.astro`
**Источник:** `ia/wireframes/home.md` (desktop 1440×3582) · `ia/wireframes/mobile-home.md` (375×3396, проверочная 360) · `ia/sitemap.md`
**Оболочка:** `PageShell` — `Navbar` + содержимое + `ContactBlock` + `Footer` (`ds/patterns.md`)
**Тексты:** `src/copy/home.ts`, сквозные — `src/copy/site.ts`
**Статус:** собран 2026-08-24. Карта апрувнута, три блокера закрыты, экран сверстан

**Жёсткое ограничение:** скрининговый пакет — роль · специализация · право на работу · CV · email · вход в кейс — целиком в первых 2160 px на десктопе и 1624 px на мобильном (`SCR-02`, `SCR-06`). В коде это не пиксели макета, а порядок блоков: пакет закрывается Hero, вход в кейс стоит в нём кнопкой и повторяется обложкой следом.

---

## Composition

### Nav — из `PageShell`

`Navbar` с тремя пунктами из `site.nav`: Work · About · Contact. `current` не передаётся: на главной активного пункта нет, `Work` и `Contact` — якоря той же страницы.

- Десктоп: пункты в строку. Мобильный: имя + триггер, панель поверх контента, фокус-ловушка — компонент уже это держит.
- Движение: Строка по hover (под `@media (--can-hover)`) и нажатие, из CSS компонента.
- ✅ **Расхождение закрыто 2026-08-24.** Вайрфрейм называл десктопную навигацию sticky, компонент — `position: relative`. Решено оставить не липкой на обоих брейкпоинтах; обоснование — §«Осталось открытым», пункт 1. Вайрфрейм в этой части устарел.

### Hero — новый паттерн `HeroPackage`

Скрининговый пакет. Компонента не заводим: узел одноразовый, второго носителя у него не будет.

| Часть | Из чего | Роль типографики |
|---|---|---|
| Имя | `<h1>` | `ds-display-5xl` — 64 → 48 → 32. Вайрфрейм называет 64 на десктопе, это ровно `size-5xl` |
| Роль `Product Designer` | `<p>` | `ds-heading-2xl` |
| Специализация | `ProseBlock variant=body motion={false}` | `ds-body-lg`, мера `measure-text` |
| Право на работу | `<p>` | `ds-body-base`, цвет `text-subtle` |
| Ряд действий | `TextLink type=arrow` (вход в кейс) + `TextLink` (CV) + `CopyEmail appearance=action` | — |

- Строка права на работу — дословно из `ia/authorization-copy.md`, не пересказом. **Лимит: максимум две строки на 360 px.** Прогон 2026-08-24 дал три; текст сокращён в `ia/authorization-copy.md` решением владельца, стало две. Единственная строка сайта с жёстким ограничением по числу строк: она отвечает на формальный фильтр, и разрыв на три строки превращает ответ в абзац.
- Ряд действий: десктоп — в строку, gap `space-4`; мобильный — в столбик, gap `space-3`, каждая цель во всю ширину и не ниже 48 px по высоте нажатия. **Правило требует `:global()`:** корни `TextLink` и `CopyEmail` несут собственный `data-astro-cid`, и без него `min-height` молча не применяется — прогон 2026-08-24 нашёл ряд с целями по 26 px. Три цели в ряд на 327 px дают по 101 px — надписи ломаются.
- Движение: контейнер `data-motion-intro`, играет по `fonts.ready`. Первые четыре части идут автоматическим шагом каскада — `buildIntro` считает позицию сам, пока нет `data-motion-at`; ряд действий получает явную позицию `0.4`. Соответствует карте `ds/motion-concept.md` §7 (0 / +80 / +160 / +240 / 400 мс) без россыпи чисел в разметке.
- Двух каскадов на одном пороге быть не должно: соседний `SectionHead` идёт с `reveal={false}`.

### FeaturedCase — паттерн `FeaturedCaseCover`, четыре экземпляра

Обложки открытых кейсов. **С 2026-08-27 их четыре, и порядок больше не хронологический:** Agent Ops Console первой, DSSL второй, Vet Clinic OS третьей, Pawly четвёртой. Прежнее правило «новые открытые кейсы добавляются ниже уже опубликованных» отменено решением владельца 2026-08-27: порядок идёт по убыванию доказательной силы кейса. Обоснование целиком — `ds/screens/case-agent-ops.md` §Что этот экран меняет на главной.

**Собирается из:** eyebrow `Selected work` (`ds-meta-xs`) + `ScreenStack` (три кадра, контр-масштаб на переднем) + заголовок + `ProseBlock variant=lead` (строка исхода) + `MetaList layout=inline` + CTA-строка `Read the case →`.

**Пятая пара меты — `Evidence`, добавлена 2026-08-28.** Решение находки `L2-1`, `audit/hiring-readiness-2026-08-28.md`. Здесь канонический разбор; карты кейсов на него ссылаются, а не повторяют.

Порядок кейсов с 2026-08-27 идёт по убыванию доказательной силы — но сама доказательная сила на карточке не была названа нигде. Четыре обложки несли одинаковый набор `Product · Year · Role · Platform` и читались как четыре равновесных проекта; отличить платный заказ с живым юзер-тестом от собственного концепта можно было только войдя в кейс и дочитав до оговорки `NoteBlock flagged`. Для читателя, который сравнивает четыре карточки за двадцать секунд и внутрь не заходит, порядок оставался необъяснённым.

| Кейс | `Evidence` | Чем подтверждается |
|---|---|---|
| Agent Ops Console | `Paid client · user-tested · accepted` | Платный заказ под NDA, живые интервью, юзер-тест прототипа с доработкой по находкам, приёмка заказчиком. Сборка — на стороне клиента, поэтому «shipped» здесь не стоит |
| B2B Partner Portal | `Commercial redesign · shipped in full` | Редизайн дошёл до прода целиком, все страницы портала (факт закрыт владельцем 2026-08-24). Пользовательской проверки в этой редакции не было, поэтому «user-tested» здесь не стоит |
| Vet Clinic OS | `Concept · domain input from one vet` | Разговоры с одним практикующим врачом, прототип. Прода не было; число «один» стоит в строке намеренно |
| Pawly | `Independent concept · no human validation` | Своя постановка, симулированное интервью и синтетические прогоны. Живых людей в исследовании не было, и строка говорит это первой, а не последней |

**Строка на обложке и строка в шапке кейса совпадают дословно.** Тот же принцип, что у кадров: обложка кейса в двух местах — один объект, а не два разных описания. Расхождение здесь читалось бы как попытка подать проект на главной сильнее, чем внутри.

**Дублированием оговорки это не является.** `NoteBlock flagged` внутри кейса объясняет ограничение абзацем — что именно синтетическое, что под NDA, чего кейс не заявляет. Мета-строка его не заменяет и не пересказывает: она даёт ярлык, который сканируется, а оговорка остаётся раскрытием этого ярлыка. Правило прогрессивного раскрытия соблюдено, порядок «сначала ярлык, потом абзац» — тоже.

**Ограничение по длине.** `MetaList layout=inline` с шестью парами на 360 px уходит в несколько строк. Значения держатся в пределах сорока знаков: самое длинное — `Independent concept · no human validation`. Формулировка, которая не влезает, правится, а не переносится на вторую строку молча.

**`SectionHead` здесь не используется, и это решение.** Он существует как пара «eyebrow + заголовок», а здесь их разделяет обложка. Ставить компонент, чьи две части нужно развести по разным местам, — ломать его смысл. Eyebrow идёт отдельным `<p>` в той же роли. Записано в `ds/patterns.md`.

- Кликабелен блок целиком: один `<a>` вокруг обложки, заголовка и CTA. Вложенных ссылок внутри нет — `MetaList` их не содержит, CTA-строка рисуется разметкой самой ссылки.
- Фокус-кольцо на обёртке, не на картинке.
- Движение: `reveal-media` с контр-масштабом на обложке, `reveal-text` на заголовке и строке исхода — одновременно, общий `data-motion-group`.
- ✅ **Закрыто, затем пересмотрено 2026-08-24 при постановке `ScreenStack`.** Art direction (`srcMobile` + `ratioMobile`) решал задачу одного снимка: `wide` на 375 px давал полоску 327×153. Обложкой стала стопка из трёх кадров, и вертикального кропа у неё не существует — перекадрированная в портрет, она перестаёт быть тремя экранами. Соотношение `ratio-screen` одно на все ширины, меняется только шаг сдвига: вдвое меньше ниже `bp-md`. Пропы art direction у `MediaFrame` остаются, носителя нет только здесь. Разбор — `ds/patterns.md` §`FeaturedCaseCover`.
- **Обложка на главной и `CaseCover` держат один и тот же набор кадров.** Обложка кейса в двух местах — один объект, а не два разных снимка; кадры приходят из `home.featured.items[n].cover` и `<case>.cover.screens`, снятые одним прогоном скрипта съёмки — `scripts/shoot-case-frames.mjs` для DSSL, `scripts/shoot-vet-frames.mjs` для ветклиники, `scripts/shoot-pawly-frames.mjs` для Pawly, `scripts/shoot-agent-ops-frames.mjs` для Agent Ops Console.
- **Три экземпляра, 2026-08-25; четвёртый — 2026-08-27.** `home.featured` — пара «eyebrow + `items`», разметка `index.astro` собирает узлы перебором. Новых компонентов и новых паттернов это не завело; два правила повтора — промежуток `section-gap` вместо умолчания секции и `loading="eager"` только у первой обложки — записаны в `ds/patterns.md` §`FeaturedCaseCover`. Вставка кейса **первым**, а не последним, разметки не коснулась: `eager` привязан к `index === 0` и уехал на новую первую обложку сам.
- **Строка входа в шапке переписана тем же проходом.** `hero.caseEntry` был «Read the case: B2B Partner Portal» и вёл в конкретный кейс. При двух открытых кейсах шапка называла один из них; теперь строка «Read the cases» ведёт якорем `#work` в саму секцию, а выбор делает читатель.

### WorksList — снят с главной 2026-08-27

**Секции на главной больше нет.** Решение владельца 2026-08-27: кейс `RUUN` не пишется, проект убран из портфолио. Он оставался единственной строкой перечня после того, как `Vet Clinic OS` и `Pawly` ушли отсюда наверх в обложки 2026-08-25; с его уходом секция теряет предмет. Сняты вместе: `home.works`, заголовок, подводка и разметка секции в `index.astro`.

Пустая секция ради компонента не заводится (`TECH-15`). `WorkRow` остаётся в каталоге `ds/components.md` и в витрине `/kit` — со своей десктопной и мобильной формой, некликабельностью (`WRK-02`, `WRK-05`) и разбором в `ds/motion-concept.md` §3.3, — но носителей на страницах продукта у него больше нет. Восстанавливается из истории вместе с разметкой, если кейс `RUUN` когда-нибудь будет написан.

### DevelopmentStrip — четыре Webflow-сборки

**Собирается из:** `SectionHead size=sm` + `ProseBlock variant=body motion={false}` + ряд из четырёх `DevelopmentCard` (паттерн) в `data-motion-group data-motion-stagger="tight"` + четыре `ProjectDialog` следом за секцией.

Каждая карточка: `MediaFrame ratio=natural counterScale={false}` + заголовок `ds-heading-xl` + `MetaList layout=stacked` с парой `tone="strong"` (`Role: Design and Webflow build`) + надпись `Details`. Сама карточка — `<button>`, открывающая разбор.

- Подпись роли — **на уровне каждой карточки**, не одной строкой на секцию (`DEV-02`).
- Заголовок секции заметно мельче заголовка `WorksList`: `size=sm` против `size=lg`. Это вес блока, а не оформление — секция обязана стоять ниже всех продуктовых блоков и весить не более четверти обложки кейса (`DEV-03`).
- **Вес пересчитан 2026-08-25 по фактической вёрстке, а не по числам макета.** Десктоп 1440: обложка-стопка 1280×818 = 1 047 040 px², четыре превью по 302×189 = 228 312 px² — **21,8%**, проходит. Мобильный 375: обложка 327×213 = 69 651 px², четыре миниатюры 64×40 = 10 240 px² — **14,7%**; на 360 — **16,1%**. Замерено в браузере на собранной странице. При изменении размеров все числа считаются заново.
- ✅ **Закрыто.** Вторая форма записана в `ds/patterns.md` §`DevelopmentCard` вместе с арифметикой. Реализована медиазапросом: ниже `bp-md` — четыре строки с миниатюрой шириной `space-16`, выше — сетка в четыре колонки.

**Правка 2026-08-25: у сборок появились разборы, у роли — дизайн.**

Три решения владельца одним проходом.

1. **Дизайн на всех четырёх сборках был его.** Строка секции «Sites built in Webflow to someone else's design» снята, роль стала `Design and Webflow build`, заголовок — `Webflow sites`. `DEV-02` в силе: подпись роли по-прежнему у каждой карточки, изменилось то, что она называет.
2. **К каждой сборке — короткий разбор.** Носитель — `ProjectDialog`, узел на сборку, стоит после секции: `showModal()` уводит окно в top layer независимо от места в DOM, а список из четырёх строк остаётся списком из четырёх строк. В полосу описания не выкладываются — они ломают `DEV-03`, и окно ровно этим и оправдано.
3. **Часы не показываются.** На бирже те же сборки подписаны в часах; язык биржи фриланса работает против product-first позиционирования.

Следствия для схемы:

- **Карточка перестала быть ссылкой.** Была `<a>` на прод, стала `<button>` на разбор; живая ссылка переехала внутрь разбора. `DEV-04` держится — все четыре прода доступны, на клик глубже. Иначе карточка несла бы две цели фокуса подряд, что запрещено `ds/patterns.md` §`FeaturedCaseCover`.
- **Превью перестали быть плейсхолдером.** `/media/placeholder-wide.svg` заменён реальными кадрами прода — `public/media/development/{common,synk,scrib3,bloomlex}.webp`, снятыми `scripts/shoot-webflow-frames.mjs`: выход 2000×1125 webp, обработка только даунскейл. Ни рамок устройства, ни перспективы, ни теней — `CASE-20` не трогается. Промо-рендеры с монитором на подиуме, которыми те же сборки показаны на бирже, отклонены по этому же требованию.
- **Соотношение превью — 16:9, `ratio=wide`.** Пересмотрено 2026-08-25. Кадры сняты не окном фиксированной высоты, а по первому экрану каждой сборки: скрипт меряет его и подбирает ширину окна так, чтобы кадр 16:9 уложился внутрь. Прежняя норма 1440×900 в `ratio=natural` резала первый экран там, где придётся — у Common обрывались проектные карточки, у Bloomlex в кадр попадала полоса следующей секции. Бейдж бесплатного плана `.w-webflow-badge` снимается при съёмке: это плашка домена `webflow.io`, а не элемент сборки.
- **Описания сняты с живых сборок, а не переписаны с биржевых карточек.** Карточка Synk обещает «CMS setup», а в проде коллекций нет; CMS есть только у Bloomlex. Проверено 2026-08-25 тем же прогоном, что снимал кадры.
- **`Bloomblex` → `Bloomlex`** в подписи: имя берётся из логотипа на самом сайте. Ключ и адрес остались прежними — это домен, а не название.
- Года у сборок нет намеренно: даты на бирже — даты публикации карточки, а не работы.

### AboutShort — новый паттерн `AboutShortBlock`

**Собирается из:** `SectionHead size=lg` («How I work») + `ProseBlock variant=body` + `TextLink type=arrow` на `/about`.

- Портрета здесь нет: он живёт на `/about` и не на первом экране.
- Зона нажатия ссылки на мобильном — не ниже 48 px по высоте.
- Движение: `fade` целым блоком.

### ContactBlock — из `PageShell`, уже собран

`SectionHead size=lg reveal={false}` + `ProseBlock variant=body motion={false}` + `CopyEmail appearance=address` + ряд `TextLink` на LinkedIn и CV. Блок стоит на всех маршрутах в одинаковом виде (`IA-06`).

- Движение: `fade` целым блоком, поэтому заголовок и абзац своих тактов не получают. `CopyEmail` — Состояние по клику.
- Подтверждение копирования уходит в `aria-live="polite"`, место под подпись зарезервировано заранее — блок не прыгает (`CopyEmailFeedback`, `TECH-12`).
- ✅ **Мобильная спека разошлась с первой сборкой оболочки — исправлено.**
  1. Ссылки LinkedIn и CV на мобильном — двумя строками по 48 px высоты, не в ряд. Сейчас в `PageShell` ряд с переносом. Правка CSS оболочки, новых сущностей не нужно.
  2. Выравнивание: по центру на десктопе, по левому краю на мобильном. Сейчас всегда по левому. Правка CSS оболочки.
  3. ✅ Кегль адреса: heading-роли получили ступень по брейкпоинтам в `ds/tokens.css`, `ds-heading-3xl` ниже `bp-md` даёт 24 px вместо 32. Вайрфрейм просил 20 — принято расхождение, обоснование в `ds/foundation.md` §«Ступени по брейкпоинтам».
  Пункты 1 и 2 исправлены в `PageShell`: мобильная раскладка базовая, десктопная надстраивается медиазапросом.

### Footer — из `PageShell`, уже собран

`Kazakhstan · UTC+5 · <время> local time` слева, `© 2026` справа. Время считается на клиенте, без JS остаётся `Kazakhstan · UTC+5`.

- Десктоп — `space-between`, мобильный — в столбик, gap `space-2`. Две строки по краям на 360 px сходятся в середине и читаются как одна.
- Движение: без движения.

---

## Состояния

Пустых состояний у экрана нет, и это решение, а не пропуск: контент статичен и лежит в репозитории (`ia/screens-inventory.md` §4). Вместо них — сквозные состояния из `ia/sitemap.md`. Это чек-лист приёмки в браузере, а не отдельные носители.

| Состояние | Что проверяется на Home | Кто исполняет |
|---|---|---|
| `DirectEntryState` | прямой вход отдаёт конечное состояние; вступительный такт играет один раз по `fonts.ready`, возврат из bfcache — без него | `animations.js`, готово |
| `ReducedMotionState` | все пять движений сняты через `withMotionPreference()`, включая переход на `/work/partner-portal` | `motion.js` + `animations.js`, готово |
| `NoScriptView` | ≥1500 символов осмысленного текста в DOM до JS; содержательный `<noscript>`; страховка снимает `.js` через 2 с | `BaseLayout`; после вёрстки проверить числом |
| `MobileHome` | самостоятельная раскладка на 375, проверка на 360: три места из вайрфрейма — `WorksList`, `DevelopmentStrip`, навигация | этот экран |
| `CopyEmailFeedback` | `Copied` через `aria-live`, блок не прыгает | `CopyEmail`, готово |
| `SkipLinkFocus` | skip-link первым интерактивным элементом, видимый фокус | `BaseLayout`, готово |
| `OGPreview` | `title`, `description`, `og:image`, `canonical` страницы | пропы `PageShell` |

**Проверка скрининговой линии.** После вёрстки замерить в браузере: на 1440 вход в кейс попадает в первые 2160 px, на 360 — в первые 1624. Единственное требование экрана, которое проверяется числом, а не глазом.

---

## Tokens used

Только смысловые. Прибитых значений на экране нет — это инвариант контракта, не пожелание.

- **Цвет:** `--text-default`, `--text-subtle`, `--text-meta`, `--surface-default`, `--surface-media`, `--border-default`, `--text-link-hover`, `--text-link-pressed`, `--focus-ring-color`, `--focus-ring-width`
- **Типографика ролями:** `ds-display-5xl` (имя), `ds-heading-3xl` (заголовки секций, адрес), `ds-heading-2xl` (роль, строка исхода), `ds-heading-xl` (названия сборок), `ds-body-lg` (специализация, тела), `ds-body-base` (авторизация, контекст), `ds-meta-sm` / `ds-meta-xs` (мета, подписи, причины умолчания)
- **Мера:** `--measure-text` (тела), `--measure-lead` (строка исхода)
- **Ритм:** `--space-2 / 3 / 4 / 6 / 8 / 12 / 24 / 32`, `--margin-sm / md / lg` через `.ds-container`, вертикаль секций через `.ds-section`
- **Движение:** `duration-base`, `stagger-tight`, `stagger-base`, кривые из `motion.js`, `motion-hover` и `motion-press` в CSS компонентов. Россыпи длительностей в разметке нет — только имена движений атрибутами
- **Нажатие:** `.ds-pressable` на обложке кейса и на карточках Development; наведение везде под `@media (--can-hover)`

## Иконки

Иконок на экране нет. Ни один узел `ia/wireframes/home.md` их не называет: стрелка `TextLink type=arrow` — символ в разметке компонента, а не SVG из библиотеки. Библиотека иконок в проекте не заводится, пока не появится носитель.

## Плейсхолдеры-изображения

Серый прямоугольник уместен в двух местах и остаётся до реальных файлов: обложка кейса DSSL и четыре превью Webflow-сборок. Всё остальное — реальная разметка с первого прогона.

---

## Решённое при сборке

Три блокера карты закрыты 2026-08-24, до вёрстки, в том порядке, в каком они задевали ДС.

| # | Что было | Как закрыто |
|---|---|---|
| 1 | `MediaFrame` держал одно соотношение на оба брейкпоинта, а обложке кейса нужен вертикальный кроп на мобильном | Art direction: пропы `srcMobile` и `ratioMobile`, `<picture>` с одним `<source media>`. Строка в `ds/components.md` — до кода. Превью Webflow-сборок art direction не потребовали: 264×140 и 64×40 — один кроп в разном размере |
| 2 | Паттерн `DevelopmentCard` описывал только десктопную форму | Вторая форма и её арифметика записаны в `ds/patterns.md`. Реализована медиазапросом внутри экрана |
| 3 | У heading-ролей не было ступени по брейкпоинтам | Ступень добавлена в `ds/tokens.css`, зеркало и `ds/foundation.md` обновлены тем же проходом. `heading-4xl` 48→32, `heading-3xl` 32→24, `heading-2xl` 24→20; `heading-xl` не съезжает |

**Два расхождения с вайрфреймом приняты сознательно, оба — «роль важнее числа из макета».**

1. Адрес email на мобильном: вайрфрейм просит 20 px, ступень роли даёт 24. Проверяется на живой странице, когда будет известен реальный адрес.
2. Имя в Hero: вайрфрейм называет 64 px на десктопе и 36 на мобильном. `ds-display-5xl` даёт 64 → 48 → 32. Мобильные 32 вместо 36 — соседняя ступень шкалы, промежуточной в ней нет.

**Ещё три правки пришли по ходу сборки, не из карты:**

- `SectionHead` не встал в `FeaturedCaseCover`: его две части — eyebrow и заголовок — здесь разделены обложкой. Eyebrow вынесен отдельным `<p>` в той же роли, паттерн исправлен.
- `TextLink` не встал внутрь `FeaturedCaseCover` и `DevelopmentCard`: оба блока кликабельны целиком, а вложенная ссылка дала бы вторую цель фокуса. CTA собран разметкой самой обёртки, оба паттерна исправлены.
- `ContactBlock` в `PageShell` был собран одной раскладкой. Мобильная спека требует другой: ссылки в столбик с целью нажатия `space-12`, выравнивание по левому краю. Переписан так, что мобильная раскладка базовая, десктопная надстраивается медиазапросом.

---

## Найдено живым прогоном 2026-08-24

Прогон в Chromium 1440×900 и 360×740, оба маршрута, с клавиатуры и в `prefers-reduced-motion`. Шесть находок, все починены в источнике; пять из шести — свойства оболочки и компонентов, то есть закрыты сразу для всех будущих маршрутов.

| # | Что | Где было | Как починено |
|---|---|---|---|
| 1 | Ряд действий Hero и ссылки `ContactBlock` имели цель нажатия 26 px вместо 48 — правило `min-height` стояло, но не действовало | `src/pages/index.astro`, `src/layouts/PageShell.astro` | `:global()` вокруг селектора: корни `TextLink` и `CopyEmail` несут собственный `data-astro-cid`, скоуп страницы до них не достаёт. Записано в `ds/components.md` §`TextLink` |
| 2 | Та же ловушка на **семи вертикальных отступах**: `hero__spec`, `featured__cover`, `featured__outcome`, `featured__meta`, `works__lead`, `dev__lead`, `about__body`. Обложка кейса была вплотную к заголовку, строка исхода — к мете, мета — к CTA; специализация Hero — к строке про право на работу | `src/pages/index.astro` | Переписаны через родителя тем же приёмом. **Найдено `check:css` при сборке About, починено аудитом экранов 2026-08-24** по решению владельца: правка меняла вид принятого экрана и ждала апрува |
| 2 | Интерфейсные подписи русские на странице с `lang="en"`: «Скопировать email» стояла в скрининговом пакете, «Меню» — в шапке | умолчания `CopyEmail`, `Navbar`, `TextLink`, `DecisionBlock`, `Footer`, skip-link и `<noscript>` в `BaseLayout` | умолчания переведены. Русские строки вернутся пропами на `/ru/`; заметка в `src/copy/site.ts`, отменявшая это, переписана |
| 3 | Возврат «назад» с кейса приводил на верх главной и переигрывал вступительный такт | `src/scripts/animations.js` | своё `scrollTo(0, 0)` в `astro:after-swap` снято — позицию ставит роутер; `navigationType === 'traverse'` гасит такт. `ds/motion-concept.md` §4.3, правило 4 |
| 4 | Открытая мобильная панель не закрывалась касанием: триггер со сменённой надписью лежал под панелью | `Navbar` | строка шапки поднимается над панелью и прибивается к верху окна, пока панель открыта |
| 5 | Строка права на работу занимала три строки на 360 px при лимите в две | `src/copy/home.ts`, `ia/authorization-copy.md` | текст сокращён с 87 знаков до 72 решением владельца |
| 6 | Цели нажатия в мобильной панели и имя в шапке ниже 48 px | `Navbar` | `min-height: var(--space-12)` на имени, триггере и пунктах панели. Строка шапки встала в `space-24` на обоих брейкпоинтах |

**Что прогон подтвердил без правок:** скрининговая линия с двукратным запасом, `ReducedMotionState` включая переходы между страницами, `DirectEntryState`, `CopyEmailFeedback` без прыжка блока, `SkipLinkFocus`, некликабельность `WorkRow`, отсутствие горизонтальной прокрутки на 360, ноль ошибок в консоли на обоих экранах и обоих брейкпоинтах.

**Чего прогон не закрывает и не может:** ощущение качества исполнения, считывается ли уровень по кейсу, не перевесил ли Webflow-слой. Это остаётся на `emil-design-eng` (Чат 7) и на живого человека.

---

## Осталось открытым

### 1. ~~Sticky-навигация на десктопе~~ — закрыто 2026-08-24

**Остаётся не липкой на обоих брейкпоинтах.** Решение принято по итогам живого прогона, владелец делегировал его исполнителю.

Почему так, а не по вайрфрейму:

- Липкая шапка — постоянный слой над содержимым и 96 px занятой высоты из 900. На главной она стоит ровно над скрининговым пакетом, ради которого экран и собран, и делит с ним внимание в те самые тридцать секунд.
- Приличная липкая шапка прячется при движении вниз и возвращается при движении вверх. Это шестое движение, а словарь `ds/motion-concept.md` закрыт пятью; заводить его ради навигации из трёх пунктов — плохая сделка.
- Довод «на кейсе 11 244 px, выход далеко» снят другим способом: кейс кончается `CaseOutro` и `ContactBlock`, то есть выходом, а возврат «назад» после починки отдаёт ровно то место, откуда ушли.

Вайрфрейм в этой части считается устаревшим.

### 2. Заглушки в текстах

- `[Имя Фамилия]`, email, URL LinkedIn — в артефактах проекта не зафиксированы ни разу, стоят как `TODO_`-константы в `src/copy/site.ts`.
- Ссылки на четыре Webflow-сборки взяты из `PROJECT.md` §Референсы, где те же четыре перечислены как reference pool. Бриф называет их своими и живыми, но списка ссылок в артефактах нет — нужно подтверждение, что это именно те URL.
- Абзац `AboutShort` — черновик: вайрфрейм задаёт содержание, но готовой формулировки не даёт. Ревьюится вместе с `/about`.

### 3. Изображения

Обложка кейса и четыре превью сборок стоят плейсхолдерами из `public/media/`. Мобильная обложка ждёт отдельного вертикального кропа — механика под неё уже есть.

---

## Приёмка

| Проверка | Как | Результат |
|---|---|---|
| `astro check` | `npm run check` | 0 ошибок |
| Сборка | `npm run build` | проходит, 2 страницы |
| `NoScriptView` ≥1500 символов (`TECH-03`) | подсчёт текста в `dist/index.html` до JS | **2775 символов**, проходит |
| Вес `DevelopmentStrip` (`DEV-03`) | замер боксов в браузере, перепрогон 2026-08-24 | десктоп **19,6%**, 375 — **13,2%**, 360 — **14,5%**; лимит 25%, проходит |
| Горизонтальная прокрутка на 375 и 360 | `scrollWidth − clientWidth` на всех маршрутах | **было 18 и 33 px** — адрес в `ContactBlock` одним токеном шире колонки → починено `<wbr>` перед `@`, стало **0** |
| `Footer` под `<main>` | разметка `dist/index.html` | проходит |
| Внешние ссылки | `target="_blank"` + `rel="noopener noreferrer"` | 5 из 5 |
| Скрининговая линия 2160 / 1624 px | замер в браузере, прогон 2026-08-24 | проходит с запасом: десктоп **580 px** при лимите 2160, мобильный **800 px** при лимите 1624. Пакет закрывается Hero, вход в кейс — 558 / 620 px |
| Мобильная раскладка на 360 px | Chromium 360×740, три места из вайрфрейма | проходит: горизонтальной прокрутки нет, `WorksList` без рамки, фона и тени — только разделитель, `DevelopmentStrip` четырьмя строками с миниатюрой 64×36, навигация триггером и панелью. Две находки прогона починены — см. ниже |
| Строка права на работу ≤ 2 строк на 360 px | замер `height / line-height` | **было три** → текст сокращён решением владельца, стало **две** |
| Цель нажатия на мобильном ≥ `space-12` | замер каждой ссылки и кнопки | **было 26 px во всём ряду действий** → починено, стало 48. Исключения ниже |
| `ReducedMotionState` | эмуляция `prefers-reduced-motion` | проходит: 0 из 21 узла скрыто с первого кадра, `SplitText` не запускается, маски не ставятся, переход на кейс идёт без гашения тела |
| `DirectEntryState` | прямой вход по якорю, возврат по истории | проходит: при `scrollY 3631` играет ветка покоя, вступительного такта нет. Возврат «назад» **терял позицию и переигрывал такт** → починено |
| `CopyEmailFeedback` | клик в обоих вариантах | проходит: `aria-live="polite"` отдаёт подтверждение, высота блока до и после клика совпадает до пикселя (25,59 в Hero, 67,19 в `ContactBlock`) |
| `SkipLinkFocus` | первый `Tab` с клавиатуры | проходит: skip-link — первая остановка, выезжает в `8 / 8 px`, фокус-кольцо 2 px, `Enter` уводит фокус на `<main>` |
| Ошибки в консоли и битые запросы | оба брейкпоинта, полная прокрутка | 0 на обоих |
| Мёртвые клики | `WorkRow` × 3 | проходит: ни одной вложенной ссылки, `cursor: auto`, ни `role`, ни `tabindex` |

---

## Что этот экран добавил в каталог

- `ds/patterns.md`: `HeroPackage` и `AboutShortBlock` записаны; `FeaturedCaseCover` и `DevelopmentCard` исправлены по факту сборки
- `ds/components.md`: раздел «Присутствие на экранах» — девять компонентов из одиннадцати стоят на `screens/home`. Не задействованы `NoteBlock` и `DecisionBlock`: оба живут на кейсе
- `ds/foundation.md`: ступени heading-ролей по брейкпоинтам
- `ds/tokens.css` + зеркало: тот же медиазапрос исполняемо

## Ритм и вертикаль — правка 2026-08-24

Экран переведён на шкалу вертикального ритма ДС (`ds/foundation.md` §Вертикальный ритм). Из карты уходят все числа отступов: их задаёт поток, а не композиция.

| Узел | Было | Стало |
|---|---|---|
| Секция → секция | 96 + 96 = 192, десктоп 128 + 128 = 256 | `section-gap`: 96, с `bp-lg` 128 |
| Имя → роль | `space-4` | `flow-pair` |
| Роль → специализация | `space-8` через `:global()` | `flow-node`, меткой `ds-flow-heading` на роли |
| Специализация → право на работу | `space-6` | `flow-text` |
| Право на работу → ряд действий | `space-16`, на десктопе `space-24` | `flow-block` на обоих брейкпоинтах |
| Eyebrow → обложка | `space-6` | `flow-pair`, меткой `ds-flow-eyebrow` |
| Заголовок секции → подзаголовок | 48 + 16 = 64 | `flow-node`: 32 |
| Заголовок → перечень работ, полоса сборок | 48 / 32 / 48 на десктопе | `flow-block`: 64 везде |
| Короткий About → ссылка | `space-6` | `flow-text` |

Из `src/pages/index.astro` при этом исчезли **пять** правил вида `.секция > :global(.класс)` — те самые, что аудит экранов чинил вручную (`hero__spec`, `featured__cover`, `works__lead`, `dev__lead`, `about__body`). Ловушка скоупа никуда не делась, но узлов, где её нужно обходить, стало меньше: поток живёт в глобальном слое и до корней компонентов достаёт сам.
# G-final · accepted-story home, 04.10.2026

Current composition: name metadata → Product Designer h1 → short specialisation/availability/CV/email → five visible FeaturedCaseCover entries → subordinate Webflow → About/contact/footer. Agent Ops → Portal → Learn → Vet → Pawly is unchanged. Accepted story media and title are the home source; `src/copy/featured-work.ts` supplies the short localized promise and qualified evidence status. No 30-second outcome or estimated review saving is claimed on Home. The historic three-open/two-collapsed and legacy artwork descriptions below no longer govern the current Home.
# H4 · художественный вход и смена материала

Небольшая общая роль заменяется двухстрочным позиционированием крупной Manrope, явная роль остаётся рядом с именем. Все пять якорей предшествуют biography и остаются быстрым доступом на360. Настоящий approval и отдельная подпись входят в первый предметный кадр. Техническая приёмка рамок H3 не является художественным закрытием.

Пять stories и порядок сохраняются. Разная геометрия WorkStage видна без одинаковой внешней цветной карточки; фон Agent занимает флагман, Portal/Learn — только собственный UI-холст, Vet — маршрут одной записи, Pawly — фотография и полный отчёт. Шаг секций остаётся из foundation. Общий лайтбокс, полные native источники и 16/24px поля не меняются.


Owner correction 04.10.2026: hero proof is explicitly a work example of AI oversight, and its whole surface opens Agent Ops. Featured work surfaces and native frames open their case. Large CTA remains visible; zoom belongs to case detail. The H4 two-line opening and differentiated materials remain.

## Знакомство в текущем H-дизайне · 05.10.2026

По уточнению владельца: фото сначала адаптируется к новому дизайну, затем объединяется на4394. Двухстрочное позиционирование, смещённая рыжая строка и пять быстрых входов сохранены. Повтор Agent approval в hero снят: справа AuthorPortrait, реальная фотография и короткий тезис о доведении исследования до сборки, ссылка в About. На mobile фото128×171 рядом с тезисом следует за индексом работ и предшествует специализации. На desktop левая колонка специализации/контактов4fr, правое поле фото/подписи6fr. Пять последних WorkStage и страницы кейсов сохраняют текущий материал и поведение. Исторические требования к hero proof ниже не действуют.
# Типографика и ритм · 07.10.2026

По фидбэку Роберта: единый Onest в display/body/meta вместо Manrope/JetBrains Mono. Роль заголовка `ds-display-home` задаёт 36 / 64 / 80 / 112 px по mobile / bp-md / bp-lg / bp-xl. Перед Hero — flow-group; строки grid разделяет flow-text, от bp-lg — flow-node. Общий section-gap вырос до 128 / 192 px до/от bp-lg и одинаково разделяет Hero/работы, пять работ между собой и нижние секции. Порядок, тексты, фото и материал работ прежние. Шапка использует знак 32 px в прежней цели 48 px. Исторические указания Manrope и прежних размеров ниже заменены этим решением.

# Agent Home cover V1 · 02.11.2026 · local supersession

Only Agent Home changes the earlier image-first rule: story → native consequence
scene at every width. Below bp-md: title → specific context (synthetic data,
late-delivery credit above the agent limit, review before confirmation) → full
native mobile consequences → existing proof/CTA. The generic outer outcome is
hidden locally. From bp-md it returns to its established rail. At bp-xl, existing
2:5 story/media columns; smaller widths stack. Native source pixels are unchanged;
only the outer canvas corners use the existing radius-media mask at every width.
No hero, other cover, global token, case page or product-repository changes.
Variant evidence, measurements and acceptance limits live in
audit/agent-ops-home-cover-v1/v1/REPORT.md. Independent acceptance is pending.

## Stage 11.3 · Home

После Partner Portal, Agent Ops и TRASSIR Learn идёт `#creative-work`, затем существующие контакты. Synk, Common и Scrib3 показаны в этом порядке. Начиная с 1024 px каждый занимает свою колонку, с 768 px две работы помещаются в строку, ниже — одна. Текст, превью и два действия читаются отдельно. Home A собирается без портрета. Локальная сборка B использует портрет About рядом с именем, сохраняя тот же текст и старт флагмана в первом экране.

Stage 11.4. До 768 px кадр мобильной записи ограничен 60% ширины блока и `space-48`. Кнопка просмотра раскрывает запись в исходной пропорции, с нативными контролами и ограничением высоты по окну. Открытая запись сохраняет выбранный файл при смене ширины. «К превью» возвращает компактный кадр и фокус на кнопку просмотра.

## Stage 11.6 · Home

Портрет B в основной сборке EN/RU: 36 × 48 px до 768 px и 60 × 80 px от 768 px. До 768 px портретные кадры Creative work стоят слева от названия, авторства, описания и действий. На ширинах 360/390 px визуал составляет 112 × 242 px. От 768 px сохраняется существующая сетка из двух, от 1024 px — из трёх колонок. Постер и кнопка ведут в один адаптивный диалог с нативными контролами. Длительность берётся из метаданных выбранной записи. Закрытие возвращает фокус на кнопку.

## Stage 13.1 M · 11.12.2026

В оболочке PortfolioHome за вступлением остаются флагманский Partner Portal, две вторичные карточки и Creative work. Под вторичными карточками добавлены сюжетные подписи. Agent Ops использует принятый фрагмент Run Detail с цитатой агента. Learn использует принятые кадры ONVIF Reader. На мобильной ширине ссылки PortfolioNav включают About, порядок чтения и фокуса совпадает.
