## Navigation surface correction · 03.11.2026 · pending independent review

CaseNext reads `caseNavigationThemes`: light Agent/Portal use `surface-nav-agent`
and `surface-nav-portal`; legacy CaseCover keeps `caseThemes`. Current Home/hero
and group/old/new snapshots use the same navigation roles. Agent Home wrappers
no longer inherit inverse focus; Agent legacy cover and Learn retain it. Existing
CaseNext light hover/pressed/arrow/keyboard styles apply without new choreography.

## Home cover polish · 01.11.2026 · pending independent review

PortalHome selects Home-only `home-decision-*` entries through the existing native
PortalShot variant. Complete source components retain natural dimensions; the
mobile picture now includes both candidates and confirmation. AgentHome selects
Home-only `home-consequences-*` through unchanged AgentShot: real panels, alpha
outer canvas, header legible on surface-subtle. Case entries and renderer APIs
stay unchanged. Provenance and alternate dark stage: audit/home-cover-polish/.

## Home V3.1 · 01.11.2026

`FeaturedCase` adds opt-in `proofFirst?: boolean` (default false), only on Home's
first Agent cover. Its title precedes native proof, followed by the unchanged
outcome and footer; Home repositions the outcome into the heading rail from
bp-md. No shared CSS or default-card behavior changes. Pawly remains default.
`AgentHome` reads scene then story in DOM and stacks through 1439px; bp-xl retains
the accepted 2:5 story/image composition. No AgentShot or case-page changes.
TextLink and CopyEmail APIs/behavior remain unchanged; the explicit Hero grid,
48px targets, centered arrows and secondary colors belong to Home's composition.

## Home V3 · 01.11.2026

`FeaturedCase` gains opt-in `editorial?: boolean` (default false), used only for
the first four Home cards. Uses existing heading-4xl and flow-text roles; native
source, article semantics, evidence, stretched CTA, hover/focus/press remain.
Pawly uses the exact default layout; no Pawly-specific source/copy/media changes.
AgentHome prioritizes the native image below bp-lg; PortalHome gives native choice
more width; LearnHome presents two existing path statements beside one native
image without the nested outer field. These are Home-only compositions, never
case-page variants. No additional movement, interactions or tokens.
Navbar preserves native `li` roles for the Home locale links, fixing axe list
semantics without changing other routes or visual styling.

## Роберт · актуальный каталог · 07.10.2026

**08.10.2026 · единое наведение FeaturedCase.** Во всех пяти превью Home по can-hover приподнимается общий featured-case__stage на -space-1 вместе с фоном и всеми внутренними материалами; заголовок, outcome и footer неподвижны. Стрелка CTA смещается на space-1 вправо. Длительность/easing — motion-hover. При reduced-motion движения и переходы отключены; сохраняются цветовой отклик и keyboard focus. WorkStage и полные обложки кейсов не меняются.

**08.10.2026 · единый отклик ссылок и copy action.** TextLink: right-стрелка сдвигается вправо на space-1, external up-right — вправо/вверх на space-1 по can-hover. CopyEmail appearance=action: линия под label с той же геометрией, motion-hover и направлением раскрытия, что у TextLink arrow/nav; focus-visible раскрывает линию, active использует motion-press. Кнопка сохраняет семантику, clipboard API, feedback и aria-live. При prefers-reduced-motion переходы отключены, стрелки неподвижны, линия появляется целиком. Новых токенов и вариантов нет.

**FIXES · 07.10.2026, актуальное поведение кейсов.** MetaList-действия — TextLink arrow. CaseCover: общий заголовок ds-display-6xl, лид ds-heading-xl справа; mobile Learn/Vet показывают один кадр. CaseThesis без дублирующего visible label, body после flow-node. CaseSteps без номеров/служебных цепочек, H3 ds-heading-3xl и один body; компактное поле для малых панелей/телефонов, Pawly телефоны на общей оси через subgrid. Кадры с annotations без вложенной белой карточки; выноски — пины и легенда без дополнительной линии. Самостоятельные zoom-цели и карусели >=space-12. CaseSpecimen показывает выбранные доменные состояния без foundation/пунктирных рамок, native details открыт desktop/закрыт mobile с JS. CaseNext — одно переносимое название без marquee и отдельной ссылки прототипа. Существующие inline-ссылки внутри прозы и все native captures сохраняются. IconArrow direction/size API прежний; общие tokens/motion зеркала не менялись.

**Доводка по визуальной проверке · 07.10.2026.** CaseCover proof/interlock использует тот же декоративный SVG человека, что WorkStage: space-12 на desktop, space-8 на mobile, подпись ds-body-sm, существующий data-cover-gate. Полосы удалены. В proof lead допустим перенос после тире через wbr, чтобы типограф не обрезал длинный RU-хвост на mobile. Portal показывает только цитату с количеством через запятую, без дополнительной статусной подписи. Подписи Portal/Learn описывают выполненные сценарии, Pawly — передачу и возвращение. CopyEmail action от bp-md выравнивает адрес и feedback по центру строки с кнопкой. CV в Hero использует существующий TextLink arrow: линия по hover/focus/active. Эти уточнения заменяют соответствующие описания ниже.

Эта запись заменяет исторические описания тех же компонентов ниже. Семейство сайта — Onest во всех display/body/meta ролях; документальные UI сохраняют свои шрифты.

- **FeaturedCase**: единая белая внешняя шапка пяти проектов, название `ds-display-6xl`, пояснение `ds-heading-xl`. Сетка 3:2 от bp-lg, одна колонка ниже; номера сняты. Тёмный Agent ограничен media wrapper с stage-inset и `data-focus-tone="inverse"`; факт о работе/CTA стоят на белом. Нижней линии и повторного года нет, даты остаются в кейсах. CTA использует text-link/hover/pressed и IconArrow, без постоянного подчёркивания. Stretched target и отдельные title/zoom targets сохраняются. Публичные тексты соответствуют CONTENT-RULES.md: запрещённые статусные плашки сняты, происхождение и ограничения источников описываются связно без новых claims.
- **CaseScreen**: `appearance=edge|frame`, default edge — кадр без дополнительной белой карточки и полей; `frame` оставляет frame-inset. Annotations автоматически включают frame для выносок. `native=true` сохраняет alpha-контур без обводки/маски; frameSize/nativeWidth учитывают appearance. `ScreenSurface outlined?` даёт одну тонкую декоративную обводку на radius-media, без заливки или дорисовки UI. MediaZoom сохраняет собственные поля.
- **WorkStage**: Human review — SVG человека и body-sm подпись, существующие hooks/motion; тот же знак стоит в отдельном proof/interlock CaseCover. Portal — 38 и редакционная цитата с количеством через запятую, без дополнительной статусной подписи; `surface-cover-portal` → butter-100 на Home/cover. Pawly — верхняя общая ось, 2:1 от bp-lg, gap space-8, report max space-48 × 2; на mobile последовательные целые материалы. Agent/Learn объявляют инверсный focus на реальном тёмном холсте. Glyph-запрос из 04-requests.md закрыт доводкой.
- **LearnStage**: без разделителей, стрелок и mini-tags. От bp-lg сетка 3:2: материал сверху слева, current unit под ним, passport справа на два ряда. Заголовок/описание по осям колонок; до кадров flow-node. Mobile: ресурс → материал → native passport.
- **VetStage**: от bp-lg три верхневыравненные колонки, ниже последовательный список. Реальные narrow captures врача/регистратуры и полный owner capture; поверхность surface-cover-vet, поля stage-inset, gap flow-node/space-8. Вместо role/device/временных mini-tags одна EN/RU подпись о назначении, счёте и выписке; 30 секунд названо исходным ограничением. На cover общая подпись приходит из CaseCover, на Home — из локального copy.
- **AuthorPortrait**: `variant=statement|work-index`, default statement для About; `lines?`, `action?`, work-index использует слот. Фото в work-index — space-32 ниже bp-lg, space-48 от bp-lg; gap space-6/space-8, верхнее выравнивание. Изображение и лицо сохраняются.
- **Navbar**: logo 32 px/target 48 px, padding-block space-4, строка 80 px; декоративной нижней линии нет. Desktop ссылки/trigger — ds-body-sm, панель начинается после 80 px + space-6. Escape и focus cycle включают кнопку закрытия.
- **IconArrow**: декоративный inline SVG, `direction=right|down|up-right`, default right; `size=base|small`, default base; `class?`. ViewBox 0 0 24 24, currentColor, base 1em, small size-link-marker. `aria-hidden=true`, `focusable=false`, собственного движения нет. TextLink и FeaturedCase используют его вместо шрифтовых стрелок.
- **TextLink**: API inline/arrow/nav сохранён. Inline подчёркивает только label; arrow/nav — линия под label по hover/focus/active, active nav постоянно. Один right/up-right маркер без подчёркивания. Inverse hover остаётся text-link-on-inverse, pressed — text-link-pressed-on-inverse, focus currentColor.
- **CopyEmail**: appearance=address — выделяемая mailto-ссылка ds-heading-3xl с переносом перед @, без copy hint. Appearance=action сохраняет copy API, ds-body-sm адрес, aria-live и видимый/озвученный failure. ContactBlock использует address; Hero — action.
- **Footer**: одна строка ds-body-sm, «Copyright 2026» / «Авторские права 2026», без географии и таймера. Legacy location/utcLabel/timeZone/timeLabel принимаются для совместимости /kit и не отображаются.

## Скругления, поля и результат · 06.10.2026

`ScreenSurface`: общая маска скриншотов для CaseScreen, natural MediaFrame и MediaZoom. Props: native=false, class. Единственный внешний контур — radius-media (16 px), точно по размеру изображения; внутренних полей и заливки по выборке цвета нет. Исходные границы интерфейса и боковые панели доходят до края кадра. native=true сохраняет документальный alpha-контур отдельного компонента, в том числе в увеличении. Фон приложения за скруглёнными компонентами исключается при съёмке из DOM на целочисленной позиции; обводка тёмных панелей последствия обрезается по внутреннему краю исходного border. Проверка: scripts/verify-media-edges.mjs на обеих локалях, всех классах устройств и в увеличении.

CaseCallout: от bp-md левое внутреннее поле расширено на space-8; номера и короткие линии целиком внутри белой рамки. На mobile остаётся последовательная легенда. CaseStory editorial outcome: цветной фон внутри ds-container; заголовок и цифры по одной левой оси, пояснения по правой колонке от bp-lg. На меньших ширинах: заголовок → цифры → пояснения. Поля 24/48 px, radius-media. Learn completion: общий stylesheet bundled prototype растягивает action и primary button по колонке, полный stepNav входит в новый source capture EN/RU desktop/mobile.

## H6 · сравнительные системные листы и целое появление материала · 04.10.2026

CaseSpecimen сначала показывает реальные семейства: две сравнительные колонки от bp-md; для трёх состояний от bp-xl — столько колонок, сколько помещает исходная nativeWidth с полями. Portal помещает три, более широкие InfoNote Pawly сохраняют две; четыре состояния остаются парой рядов. Семейства с несколькими состояниями занимают всю ширину; одиночные соседние семейства образуют пару, как TrustHeader/ProgressMeter Learn. Foundation завершает лист компактным блоком типографики и палитры. Все группы, состояния, размеры образцов и пиксели источника сохранены. На mobile первый компонент предшествует foundation; таблица располагает native sample рядом с его параметрами.

CaseScreen объявляет fade-image на всей рамке с изображением и подписью, без второго reveal внутри. Native specimens и ссылки Home в кейс статичны: материал узнаваем сразу. Home Agent сохраняет видимое обещание → рубеж человека → последствие, мягко появляется только рубеж; cover-interlock остаётся на обложке кейса. Web builds показывают готовое медиа без независимого reveal.

## H · исправление краёв по замечанию владельца · 04.10.2026

Обязательное правило для всех EN/RU носителей: скриншот показывается целиком в собственном соотношении, без `cover` и маски на его углах. `CaseScreen` держит белое поле 16 px / 24 px от bp-md, внешний radius-lg (16 px) и отдельную строку открытия. Поле отделяет текст у границы исходного захвата от внешнего края. Подпись и действие отделяются интервалом без дополнительной горизонтальной линии. Радиус принадлежит оболочке портфолио; внутренний native UI не перерисовывается. Actual specimens сохраняют прозрачную подложку и исходный alpha-контур, включая красную обводку. `caption?` даёт описание для лайтбокса, по умолчанию берётся alt. `annotations` — слот на геометрии исходного изображения для CaseCallout.

`MediaZoom`: общий native dialog с белой скруглённой панелью, отдельными областью изображения и текстовым блоком. Высокий снимок прокручивается в области изображения, подпись не перекрывает UI. Открывается актуальный `img.currentSrc`, поэтому мобильная версия получает свой захват. Escape, крестик, возврат фокуса и очистка на astro:before-swap обязательны. Без JS ссылка открывает исходное изображение. Кнопки MediaFrame сохраняют прежний контракт.

`FeaturedCase` теперь article: название и CTA — ссылки в кейс, каждый снимок отдельно открывает лайтбокс. Вложенных интерактивных элементов нет. Все пять внешних карточек имеют radius-lg на всех ширинах. Hero proof использует ту же рамку, отдельную подпись и ссылку в кейс. CasePlate и natural/framed MediaFrame также используют radius-lg; скругление не переносится на native пиксели.

Эта правка заменяет прежние указания об одной ссылке вокруг всей FeaturedCase, квадратных Portal/Learn карточках и скругляющей маске CaseScreen. Правило проверяется на Home и пяти кейсах EN/RU одновременно; новые захваты обязаны сохранять целый смысловой блок и родные обводки.

В pinned overview Agent резервируется место для полей рамки и строки открытия, чтобы целый белый контейнер помещался в stage. Служебная подпись открытия помечена data-h-utility: harmony исключает навигационные действия из редакционного лимита кейса, как уже исключает CaseNext; сами подписи материала и prose продолжают считаться.

Видео внутри CaseScreen использует те же внешние поля, внутренний MediaFrame не добавляет второй отступ; manual film, нативные controls и lifecycle сохраняются.

Белый фон поля MediaZoom продолжается под белым native снимком: контрастная подложка не должна визуально превращать край tight capture в новую рамку, к которой прижат текст. Поля16/24 px остаются видимым отступом до внешнего края панели.

## H · художественный проход · 04.10.2026

**H-ART-01 hero proof**: compact role/index precede a whole native Agent approval card. Desktop text/UI share the opening; mobile shows all five quick entries and actual UI before biography/actions. Facts, CV and CopyEmail remain. Proof is one native link, no nested interactive UI; existing display/space and intro movement.

**H-ART-02 LearnStage**: dominant contiguous real material (version/title/intro/complete first diagnostic section), actual curriculum current unit03 with the same title and unchanged native programme passport. Resource ID/route captions join contexts; no simulated interface. Desktop top-aligned plane/context, mobile current unit precedes material and passport follows it. Native edges/colors remain.

**H-ART-03 VetStage**: clinical trace above actual invoice and owner publication; modest30s task constraint. Same visit, saved09:12/published09:13, three role/device views. Desktop two levels, mobile ordered views. Existing fade-image group, no pin/new primitive.

`LearnStage` и `VetStage` — внутренние композиции `WorkStage`, общие для Home/CaseCover. Props locale, loading. Только существующие CaseScreen, typography/space/border/surface роли; медиа и alt — принятые source story или зарегистрированные native captures. Figures имеют отдельные подписи; нет вложенных контролов. Нативные края Learn проходят без вторичной маски; обычные Vet screenshots — через существующий CaseScreen. Существующая fade-image хореография; в reduce/no-JS весь материал доступен сразу.

**CaseRoutes**: два native details для двух контекстов одного материала; первый открыт, второй раскрывается клавиатурой/тапом. Завершение — отдельный постоянно видимый третий кадр. CaseScreen хранит полный продуктовый край; controls не имитируют продукт. Без JS те же disclosures работают. Перестройка геометрии вызывает общий ScrollTrigger.refresh; собственной анимации нет.

**CaseSteps composition=handoff**: последовательная передача роли; первый планшетный материал во всю ширину, desktop счёт и телефон рядом. Mobile — все три целых материала в порядке передачи. Нет pin.

**CaseImpact variant=editorial** и **CaseThesis variant=editorial**: финал с крупными фактами объёма и коротким тезисом. Это не метрики эффекта. Display/5xl, display/7xl, flow/space, semantic colors; keyboard/static одинаковы.

# Компоненты — Site-portfolio

**02.11.2026 · Vet Home Cover V1.** `VetHome` — Home-only composition of existing `CaseScreen`, one responsive Visit Record V1.3 image and a figcaption; `VetStage` selects it only when receiving the Home case href. `locale`, `loading`, `href`, `linkLabel`; narrowAt=lg uses the native 390 excerpt through tablet. Accepted source `5ae80f6`, provenance/crop rectangles in `audit/vet-home-cover-v1/sources/manifest.json`. Existing surface-cover-vet, stage-inset, flow-pair, space-4/48, radius-lg and body-sm/subtle roles; no new tokens or motion. One image/link, no simulated controls; localized desktop/mobile alt, native keyboard case navigation, static no-JS/reduce. CaseCover retains the original VetStage composition.

**05.10.2026 · публикация версии 4394.** Источник — текущий checkout `portfolio-art-direction-h` на базе `d684f91` вместе с локальными Home/About/AuthorPortrait и logo-v4. `Footer` принимает location/utcLabel/timeZone как необязательную группу; русская локаль передаёт только copyright. Hero и AboutChapters опускают authorization при `null`. В RU не публикуются местонахождение, гражданство, релокация и часовой пояс, включая метаданные, OG и русское PDF. EN сохраняет состав и сведения версии 4394.

## H · `WorkStage` / 04.10.2026

Общая художественная композиция настоящих материалов для `FeaturedCase` и `CaseCover`. Props: theme, media (существующий CoverMedia), locale, usage=home|cover, loading. Варианты: agent — два последствия и gate; portal — строка 38 рядом с целой native decision-панелью; learn — общая статья с диагностическим разделом, текущий ресурс 03 и паспорт программы; vet — native след врача сверху, счёт регистратуры и публикация владельцу ниже; pawly — исходная demo-фотография и настоящий подтверждённый mobile report. UI остаётся CaseScreen, без дорисовки, двойной рамки, повторной увеличенной копии или искажения пропорции. Learn использует native край без дополнительного кропа; паспорт со своим радиусом и прозрачными внешними углами. Мобильная последовательность Learn: ресурс → материал → паспорт; Vet: врач → регистратура → владелец. 30 секунд — исходное ограничение, не результат.

Текст и цвета: существующие display/heading/body/meta, surface-cover, text-on-inverse/default; поля space/flow. Новых примитивов нет. NativeWidth сохраняется у телефонов. Mobile: последовательные цельные narrow panels; фотография целиком, отчёт отдельно. Home — одна внешняя native ссылка, без вложенных controls. Cover не содержит действия, которое имитировало бы продукт. Движение исходных кадров через существующий fade-image; Agent CaseCover interlock/checkpoint сохраняет свою хореографию. Без JS/reduce вся композиция видима.

**G-common-E · E-G-01/02/03:** общий CaseScreen поддерживает optional ShotItem.film, проверяет video и передаёт его MediaFrame. Ручной режим отдаёт MP4 первым, WebM вторым; loop порядок прежний. Film сохраняет время при паузе вне viewport/вкладки и остаётся ручным при возврате/live preference. MediaFrame очищает observers, listeners и stall timer на astro:before-swap. Кнопки/фреймы продукта и DS tokens не меняются.

**G · 04.10.2026, G-01:** `CaseScreen native?: boolean` показывает документальный alpha-контур actual specimen без рамки, тени и скругляющей маски портфолио. `CaseSpecimen` всегда передаёт native. Радиусы, обводки и цвета настоящего компонента сохраняются в source capture; прозрачный bleed в 2 CSS px вокруг него сохраняет внешнюю обводку. Для обычных экранов прежняя рамка сохраняется.

**G · 04.10.2026, G-02:** Navbar показывает native ссылки в потоке на mobile, пока обработчики меню не готовы. После `data-navbar-ready` включается обычная панель и её кнопка. Fallback закрывает no-JS и отказ загрузки скрипта, поддерживает EN/RU, существующие цели space-12 и те же URL. Слушатели снимаются через AbortController при уходе.

**Common A · 04.10.2026.** `CaseStory` — типизированный renderer упорядоченных `blocks`, а не фиксированный шаблон. `CaseSpecimen` — общая композиция `CasePlate` + настоящие `CaseScreen` из accepted каталога + native foundation table. Она нужна, потому что `Diagram library` имитирует обычные контролы и не принимает actual specimens. Props: `specimen` (foundation, sets/states/mediaId), `tone`, `lang`; desktop 35:65, mobile последовательные foundation/import-resolution/commerce материалы. Никаких продуктовых контролов не рисует. Токены: `flow-*`, `space-*`, `diagram-proto`, `border-width`, `measure-*`. Product type/color values — данные предмета показа; шрифт продукта загружен. Alt содержит fields/actions, изображения декоративно не обрезаются, состояния доступны без JS. Окружающие подписи EN/RU, EN UI в source frames сохраняется.

`CaseImpact` получает qualitative `outcome`: result в CaseThesis, evidence и tradeoff как отдельные statements, optional nextEvidence. Числовые cards остаются optional; цифра не обязательна. `Diagram` принимает mobile geometry с теми же node IDs/типами и edge IDs/смыслом; ниже bp-md используется самостоятельная SVG-композиция. Full/reduce/no-JS показывают все ветви. Map badge — синий квадрат внутри верхнего правого угла, роль `diagram-screen-badge` и контрастный `diagram-badge-text`.

**Актуальное решение владельца · CaseNext, 03.10.2026:** секция — одна ссылка без pause-кнопки и hover/focus-паузы. Строка движется автоматически в видимом окне/вкладке; reduce/no-JS оставляют статичное название. Исторические S2/S3 требования о marquee-контроле ниже заменены этим решением.

**G wave 1 · B-G-01, 04.10.2026:** видимость Next определяется реальным viewport через IntersectionObserver; resize обновляет измерение GSAP tween, structural pins имеют refreshPriority=1. Уже видимая ссылка движется после breakpoint resize/Back/live preference без повторного входа. Общий runtime и motion-concept сохраняют прежние duration, hover/focus и static fallback.

**S3 · 03.10.2026.** Переносимые правила выбора proof/screen/video, pin, fallback и перехода закреплены в `ds/screens/case.md` §S3. Вступление proof: 1 с / power3.out / y 24 px, конечная композиция прежняя. Пустой `panels` использует `shot`. Видеообложка теперь объявляет только разметку; общий `animations.js` ведёт видимость, ручную паузу, live reduce, отказ форматов и очистку. Marquee удерживает focus/hover-паузу при повторном входе; ручная пауза сохраняется при reduce/full. `CaseStory.estimateNote` и `closing` типизируют оговорку расчёта и развязку из существующего `MetaList`, без нового компонента. Короткие и высокие шаги сохраняют свои пропорции; самостоятельный cover и высокий cover не создают sheet-сцены.

**S2 · 03.10.2026.** `CaseCover proof` принимает optional `media.panels`: два целых реальных кадра с собственными narrow-источниками, fallback `shot` сохраняется для других данных. `CaseCover` и `CaseNext` принимают optional `transitionKey` для совместимого preview-перехода; ключ назначается одной выбранной паре в `animations.js`. `CaseNext` содержит кнопку паузы marquee (hidden без JS/reduce), с `aria-pressed` и локализуемыми `pauseLabel` / `playLabel`. `CaseSteps` — нативный grid-список с gap из flow-block; pin не влияет на интервал и не задаёт единую пропорцию кадра. Все режимы исполняются общим motion-слоем, описание — `ds/motion-concept.md` §3.

## Уточнения пилота · 03.10.2026, этап 1 из 3

- `CaseCover`: вариант `proof` — крупное название, лид и целый смысловой фрагмент реального продукта на цвете кейса. `eyebrow`, `caption`, `shot`; кадр не перекрывается текстом. Высота от содержимого, минимум окно на desktop. Токены существующие: surface-cover, text-on-inverse, flow, space, display/heading. На телефоне независимая узкая панель.
- `CaseScreen`: `ShotItem.device=panel`; необязательные `srcNarrow`/`altNarrow` переключаются `<picture>` ниже bp-md. Это отдельный снятый адаптивный DOM-узел, не кроп десктопа и не корпус телефона. Размеры и пропорции каждой версии резервируются; один доступный img.
- `CaseSteps`: необязательные `layout=wide|split`, `caption` у шага. Wide — две текстовые колонки от bp-xl, материал во всю ширину. Split — текст 4 / экран 8 колонок от bp-xl. До bp-xl одна колонка. Естественная высота и flow-block между шагами; pin-swap только будущая progressive enhancement. Матрица /kit показывает обе подачи.
- `CaseCallout`: `srcNarrow`/`altNarrow` для реальной адаптивной панели. Линии начинаются от края изображения, не пересекают UI; на узкой ширине нумерованный список. Токены и порядок чтения сохранены.

## `FeaturedCase` / `MoreCases` · 2026-09-09

FeaturedCase исполняет паттерн FeaturedCaseCover: одна ссылка, название и исход, CaseArtwork, год и статус, CTA. Все подписи и факты берутся из home.ts / ru/home.ts. MoreCases — нативный details/summary с компактным списком дополнительных кейсов, динамическим числом и надписями expand/collapse. Состояние сохраняется в sessionStorage, основной путь работает без JS. Носители — EN/RU Home. Используются существующие типографические роли, flow-*, section-gap, text-*, border-* и motion-hover. Фокус и нажатие видимы; скрытые ссылки не попадают в Tab-порядок. Подробная карта — screens/case-presentation.md.

## `CaseArtwork` · 2026-09-09

Композиция реальных продуктовых экранов для обложки или первого визуала кейса. Варианты по slug: agent-ops-console, partner-portal, learn, vet-clinic, pawly; носители `cover`, `hero`, `thumbnail`. Данные и локализованные подписи — `src/copy/case-visuals.ts`. Цвета только surface-cover-*, геометрия ratio-cover / ratio-cover-mobile, радиусы radius-md/lg, тень elevation-artwork. Общая картинка имеет один осмысленный alt; внутренние изображения декоративны. Без перспективы и устройств. **Исключение с 25.09.2026 — Pawly:** продукт мобильный, экраны стоят телефонами целиком (строка статуса, кадр, полоса «домой»), без корпуса и перспективы; тень запечена в кадр (`scripts/build-secondary-covers.mjs`). Раскрытие только у обложки; thumbnail без движения и с lazy-loading. На узкой ширине собственное кадрирование. Обложка и первый визуал имеют разный состав экранов. **25.09.2026, модификаторы:** `composed` — обложка главного кейса собрана заранее (`scripts/build-home-covers.mjs`): экран продукта целиком фоном, 1–2 ключевых элемента вынесены поверх крупно, с тенью; картинка заполняет холст, ниже `bp-md` через `<picture>` — своя композиция 4/5. `moment` — один фрагмент по центру холста (превью Vet и Pawly). Первая редакция того же дня — один фрагмент без экрана — отклонена владельцем: скучно, по ней не видно продукта. Спецификация: `screens/case-presentation.md`.

**Статус:** реализовано 2026-08-24. Код — `src/components/*.astro`, по одному файлу на компонент.
**Источник состава:** `ia/screens-inventory.md` и `ia/wireframes/`. Двенадцать позиций, каждая имеет носитель на реальном экране. Двенадцатая — `MediaZoom`, заведена 2026-08-25 вместе с увеличением кадров кейса.

**Расширение 2026-08-24.** К семи компонентам первой поставки добавлены четыре: `ProseBlock`, `NoteBlock`, `DecisionBlock`, `Footer` — и два варианта в существующих: `MetaList layout=statements`, `CopyEmail appearance`. Состав выведен из вайрфреймов по одному правилу: компонент заводится там, где у него есть носитель на экране. Композиции (обложка `FeaturedCase`, карточка `DevelopmentStrip`, `CaseHeader`, сетка `CaseSystem`) компонентами не стали — они описаны в `ds/patterns.md`.
**Токены:** только из `src/styles/tokens.css` — зеркало `ds/tokens.css` один в один. Прибитых значений в компонентах нет.
**Витрина:** ~~`src/pages/kit.astro`~~ — снята 18.11.2026 на этапе 1 вместе с демо-кейсом; до этого показывала все одиннадцать во всех вариантах.

**Варианты, которые оказались брейкпоинтом, а не пропом.** `Navbar` `breakpoint`, `WorkRow` `layout` и разделитель `MetaList` `layout=inline` реализованы медиазапросом внутри компонента: одна разметка, две раскладки. Проп бы позволил поставить мобильный вариант на десктоп, а такого носителя в инвентаре нет.

**Аудит экранов 2026-08-24.** Прогон `screens-audit` нашёл четыре прибитых значения, переживших первую сборку: `1px` на шести обводках и подчёркиваниях, `0.2em` на отступе подчёркивания `TextLink`, `size-sm` напрямую из примитива на маркере внешней ссылки. Закрыто двумя новыми смыслами в `ds/tokens.css` — `border-width` и `size-link-marker`. Обоснование каждого — `ds/foundation.md` §«Толщина линий» и §«Типографические роли».

---

## `Diagram` · 2026-10-03

Схема кейса из файла данных: карта экранов, user flow, карта прототипа, лист библиотеки компонентов. Нотация и что в ней нельзя переставлять — `ds/patterns.md` §Диаграммы.

- **Варианты:** `kind` из данных — `map` · `flow` · `prototype` (SVG) и `library` (HTML). Пропы: `data`, `lang` (`en` | `ru`), `class`.
- **Токены:** только `--diagram-*` (`ds/foundation.md` §Диаграммы), кроме палитры продукта на листе библиотеки — это данные.
- **Тема:** `data-theme="dark"` на предке.
- **Движение:** `data-motion="draw"` на линиях связей, хореография — этап 3. Компонент ничего не анимирует.
- **Доступность:** SVG скрыт, вместо него фокусируемая область прокрутки с `aria-label` и визуально скрытая расшифровка из `summary` и связей. Таблица типографики — настоящая `<table>` со скрытой шапкой.
- **Данные:** `src/data/diagrams/<кейс>/<вид>.ts`, схема — `src/data/diagrams/README.md`.

## Модули страницы кейса · 2026-10-03

Этап 2 `PLAN-CHATS.md`. Карта, порядок блоков, правила плашек и кадра — `ds/screens/case.md`; там же поле данных `story` (`src/copy/cases/story.ts`). Все модули живут рядом со старым шаблоном `[slug].astro` и до этапов 7–11 стоят только на `/kit`. Анимаций не пишут: объявляют `data-motion` (`lines`, `fade-image`, `sheet`, `pin-swap`, `count`, `marquee`, `draw`), исполнитель — этап 3; до него `animations.js` эти режимы пропускает, узлы стоят в конечном состоянии. Метки `data-h` — для `scripts/harmony-check.mjs`.

| Компонент | Назначение | Варианты и пропы | Токены |
|---|---|---|---|
| `CaseCover` | обложка, блок 01 | `media.variant`: `video` (только стартовый кейс; без `media.video` — постер под ширину) · `screen` с `layout` `screen` / `screen-detail` / `phones`; `theme`, `as`; `--cover-offset` от страницы | `surface-cover-*`, `text-on-inverse` / `text-default`, `elevation-artwork` |
| `CaseSheet` | белый лист, наезжает на закреплённую обложку | слот | `surface-default`, `section-gap` |
| `MetaList layout=facts` | строка фактов вверху листа | вариант существующего компонента | — |
| `CaseThesis` | метка + тезис + абзац | `label`, `thesis`, `body?`, `as` | `measure-case`, `flow-*` |
| `CaseNumbers` | цепочка чисел со стрелками, блок 02 | `items: { value, caption }[]` | `ds-display-5xl` |
| `CasePlate` | плашка: симметричные поля, светлая / тёмная | `tone` | `surface-plate`, `surface-plate-dark`, `space-4/12/16`, `radius-md/lg` |
| `CaseScreen` | служебный: один экран кадра, картинка или клип | `item: ShotItem` | `radius-sm/md/lg`, `shadow-md`, `border-default` / `border-inverse` |
| `CaseShot` | кадр по стандарту + подпись | `shot.layout`: `desktop` · `pair` · `phones`; `tone` | `measure-lead` (потолок ряда телефонов) |
| `CaseCallout` | элемент крупно с выносками | `tone`: `note` · `issue`; `plate` | `callout-*` |
| `CaseArtifact` | плашка со схемой `Diagram` | `artifact`, `tone`, `lang` | `--diagram-field` приравнен к плашке |
| `CaseCarousel` | лента с краем следующего слайда, блок 05 | `slides`, `captions`, подписи кнопок | `margin-*`, `border-strong`, `motion-state` |
| `CaseSteps` | закреплённый экран со сменой шагов, блок 06 | `label`, `items` | `section-gap` (точка закрепления) |
| `CaseImpact` | итоговые карточки, цитата, цена решения | `cards`, `quote?`, `cost?` | `border-default`, `radius-lg` |
| `CaseNext` | следующий кейс на его цвете, одно переносимое название | `href`, `title`, `theme`, `label`, `prototype?` | `surface-nav-*` (Agent/Portal), `surface-cover-*` (Learn/Vet/Pawly), `.ds-pressable` |

- **Доступность.** Обложка-видео: кнопка паузы видима всегда, подпись меняется с действием, при reduced-motion ролик не стартует. Карусель: лента — фокусируемая область с именем, кнопки появляются только с JS, у выключенной — `disabled`. `CaseNext`: одна ссылка с именем «метка: название», копии бегущей строки `aria-hidden`. Стрелки `CaseNumbers` и номера выносок на кадре скрыты от скринридера: порядок несёт список.
- **Нажатие.** Кнопки карусели и паузы — `:active`; `CaseNext` — `.ds-pressable`.
- **Ловушка компилятора.** Фронтматтер, который кончается на `as Props;`, `convertToTSX` склеивает с первым тегом шаблона в generic-сигнатуру, и `astro check` теряет пропсы компонента. Обход — любая инструкция после приведения (`CaseThesis`).

## `Navbar`

Навигация с персональным знаком `NK`, ведущим на главную, и четырьмя пунктами: Work · Development · About · Contact (`IA-05`). Исходник знака — `Images/logo-portfolio.svg`; в компонент он встраивается inline, чтобы основной цвет и акцент брались из смысловых токенов.

Локализованные маршруты добавляют в тот же компонент группу `EN / RU`. Это не отдельный контрол ДС: два настоящих URL собраны существующим `TextLink type=nav`, активная локаль получает `aria-current="page"`. На desktop группа отделена волосяной линией от навигации, на mobile стоит отдельной строкой внутри той же фокус-ловушки. Язык является частью URL, поэтому переключатель работает без JavaScript и не требует скрытого состояния.

Состав пунктов задаётся пропом `items`. Умолчание реализации — три пункта v1.0 по `ia/sitemap.md`: Work · About · Contact. Development появляется вместе с маршрутом `/development`, не раньше.

| Вариант | Поведение |
|---|---|
| `breakpoint=desktop` | Пункты в строку, справа от имени |
| `breakpoint=mobile` | Имя + триггер раскрытия; панель поверх контента (№33) |

- **Токены:** `surface-default` · `text-default` на основном теле знака · `text-link` на рыжей метке · `text-link-hover` · `text-link-pressed` · `border-default` + `border-width` · `space-6` / `space-8` / `space-12` · `motion-hover` · `motion-press`
- **Наведения у логотипа нет, нажатие есть.** Подчёркивание Строки принадлежит пунктам навигации, логотип — не пункт. Нажатие есть у каждой цели без исключения: оно подтверждает приём тапа, а не обещает переход. Видимый знак скрыт от accessibility tree, имя ссылки приходит строкой бренда из `site.brand` через `aria-label`.
- **Доступность:** триггер — `<button>` с `aria-expanded` и `aria-controls`. Панель ловит фокус, закрывается по `Escape`, возвращает фокус на триггер. Скролл под панелью блокируется. Это единственное место в продукте, где нужна фокус-ловушка. **Решение изменено при реализации 2026-08-24:** ловушка написана руками, без Radix Dialog. Причина — §Стек контракта: GSAP остаётся единственной JS-зависимостью, а Radix потянул бы React в сборку ради одного компонента. Поведение реализовано целиком: `Escape`, циклический `Tab`, возврат фокуса на триггер, блокировка скролла, закрытие при уходе на десктопную раскладку. `ds-strategy.md` §2 в части `MobileNav` этим отменён.
- **Цель нажатия на мобильном:** логотип, триггер и каждый пункт панели — не ниже `space-12`. Сам знак занимает `navbar-logo-height` → `space-8` (32 px) по высоте с 07.10.2026; подрезанный по реальной геометрии `viewBox` не оставляет вокруг него невидимых полей. Кликабельная область знака остаётся `space-12`, поэтому строка шапки встаёт ровно в `space-24` по высоте на обоих брейкпоинтах. Геометрия v4 сохраняется.
- **Панель и шапка — два слоя, и шапка сверху.** Пока панель открыта, строка с именем и триггером прибита к верху окна над панелью (`:has([aria-expanded='true'])`). Без этого триггер, уже сменивший надпись на «закрыть», лежит под панелью, а при открытии после прокрутки ещё и вне экрана: закрыть меню касанием нечем, остаётся `Escape`, которого на телефоне нет. **Найдено живым прогоном 2026-08-24.**
- **Позиция страницы переживает открытие панели.** `overflow: hidden` на `body` схлопывает область прокрутки; позиция запоминается на открытии и возвращается на закрытии, фокус на триггер ставится с `preventScroll` — иначе непрокручиваемая шапка утащила бы страницу наверх.
- **Присутствует:** на всех маршрутах.

## `TextLink`

02.11.2026 · V3.1: корень центрирует общую группу текста и маркера внутри цели, включая `space-12`. Внутри — обычный строчный поток: SVG выровнен по `vertical-align: middle` относительно x-height шрифта, `space-2` отделяет его от текста. Группа с `nowrap` и word joiner запрещает перенос перед маркером, а подпись разрешает обычные переносы внутри текста (`text-wrap: wrap`, без унаследованного `pretty`): многострочная ссылка заканчивается текстом и стрелкой на одной строке, без отдельного flex-столбца. Произвольных сдвигов и локальных поправок нет. Постоянное подчёркивание inline и состояния Строки arrow/nav сохранены.

| Вариант | Применение |
|---|---|
| `type=inline` | Ссылка внутри текста кейса |
| `type=arrow` | Переход к кейсу, `CaseOutro`, `AboutShort` |
| `type=nav` | Пункт навигации |

- **Токены:** `text-link` → `text-link-hover` → `text-link-pressed` · `text-link-on-inverse` и `text-link-pressed-on-inverse` на тёмной поверхности · `border-width` на подчёркивании · `size-link-marker` на маркере `↗` · `space-1` на отступе подчёркивания · `motion-hover` · `motion-press` · `focus-ring-color` / `focus-ring-width`
- **Одно подчёркивание на три носителя.** `type=inline`, подчёркивание Строки у `arrow` / `nav` и подчёркивание `CopyEmail` сидят на одном отступе `space-1` и одной толщине `border-width`. **Найдено аудитом 2026-08-24:** до него три одинаковых по смыслу подчёркивания стояли на трёх разных значениях, одно из них прибитое.
- **Доступность:** цвет не единственный различитель — подчёркивание или стрелка обязательны. Внешние ссылки помечаются в тексте, не только иконкой.
- **Движение:** `type=arrow` — сдвиг стрелки на `space-1` по её направлению (`direction=right` по умолчанию, `direction=down` для оглавления About); внешний маркер движется вправо-вверх. Тайминг — `motion-hover`, без изменения размера текста. Сдвиги включены только при can-hover и no-preference.
- **Наведение и нажатие — разные носители.** Все `:hover`-правила стоят внутри `@media (--can-hover)`: на тач-устройстве наведение залипает после тапа. Отклик там даёт `:active` — строчная форма нажатия (`ds/motion-concept.md` §3.4): цвет уходит в `text-link-pressed`, подчёркивание встаёт целиком и сразу. Масштаба у строчной цели нет: буква, меняющая кегль под пальцем, дёргает строку. Ступень нажатого цвета отдельная, а не hover повторно: на десктопе ссылка под курсором уже держит hover-цвет, и нажатие на ней иначе не видно.
- **Язык подписей.** Подпись внешней ссылки для скринридера — английская, как и вся страница v1.0 (`lang="en"`). Русские строки приходят пропами на маршрутах `/ru/`, а не умолчаниями компонента.
- **Цель нажатия на мобильном.** Ссылка — корень компонента и несёт собственный `data-astro-cid`: скоуп экрана до неё не достаёт, и правило `min-height` без `:global()` молча не применяется. Экраны, которым нужна цель `space-12`, пишут `.<блок> > :global(.ds-link)`. **Найдено живым прогоном 2026-08-24:** правило в ряду действий Hero стояло, но не действовало, цель оставалась 26 px.

## `CopyEmail`

Единственный настоящий контрол продукта. Копирует email в один клик (`SCR-07`).

| Вариант | Поведение |
|---|---|
| `appearance=address` | Кнопка — сам email крупно (`ds-heading-3xl`), подпись действия строкой рядом. `ContactBlock` на всех маршрутах |
| `appearance=action` | Компактная кнопка для ряда действий Hero; на mobile адрес стоит подписью ниже, с `bp-md` — рядом по базовой линии |
| `state=default` | Подпись зовёт к действию (`address`) либо держит адрес (`action`) |
| `state=copied` | Подтверждение в подписи, автовозврат в `default` через ~2 с |

- **Токены:** `text-default` на кнопке → `text-link-hover` на наведении → `text-link-pressed` на нажатии · `text-meta` на подписи · `text-success` в состоянии `copied` · `border-width` / `space-1` на подчёркивании · `motion-state` · `motion-press`
- **Цель нажатия:** в `appearance=action` на мобильном кнопка не ниже `space-12`, а кнопка и адрес идут колонкой с `space-2`; выше `bp-md` возвращаются к строчному поведению в ряд с `space-3` и выравниванию по базовой линии. **Исправлено аудитом 2026-08-25:** общий flex-ряд сжимал `Copy email` до 33 px и четырёх строк на 360 px.
- **Язык подписей:** умолчания английские (`Copy email` · `Copied` · тексты `aria-live`). **Исправлено живым прогоном 2026-08-24:** русские умолчания выходили в скрининговый пакет Hero на странице с `lang="en"`.
- **Перенос адреса назначен явно, правка 2026-08-24.** В `appearance=address` адрес идёт ролью `ds-heading-3xl` и остаётся одним токеном без пробелов: `nikita.kanarev.dev@outlook.com` даёт 369 px в колонке 312 на 360 px, и страница получала горизонтальную прокрутку целиком — на всех маршрутах сразу, потому что `ContactBlock` стоит на всех. Разрыв ставится `<wbr>` перед `@` — единственное место, где адрес читается разорванным; `overflow-wrap: anywhere` остаётся страховкой на случай длинной локальной части. `<wbr>` не добавляет символа в текст: ни озвучивание, ни содержимое буфера не меняются.
- **Доступность:** `<button>`, не ссылка. Подтверждение объявляется через `aria-live="polite"` (`TECH-12`) отдельно от видимой подписи. Адрес виден всегда: в `address` он и есть надпись на кнопке, в `action` стоит подписью рядом и выделяется целиком — если Clipboard API недоступен, терять нечего.
- **Присутствует:** `ContactBlock` на всех маршрутах (`IA-06`), ряд действий Hero (`SCR-07`).
- **Залитая тёмная кнопка снята при расширении 2026-08-24.** Носителя у неё не оказалось ни одного: Hero называет копирование вторичным действием, а `ContactBlock` по вайрфрейму показывает сам адрес кеглем 32 px. Каталог не держит вариантов без носителя; `surface-action-primary` остаётся за `SkipLink`.

## `MediaFrame`

Обёртка изображения и видео с раскрытием.

| Вариант | Применение |
|---|---|
| `ratio=wide` | Обложка featured-кейса, Webflow-сборки |
| `ratio=portrait` | Медиа внутри кейса, портрет в About |
| `ratio=natural` | Соотношение из самого файла: кадры кейса, где резать нечего |
| `ratioMobile` + `srcMobile` | Art direction: другое соотношение и другой файл ниже `bp-md` |
| `zoom` | Кадр открывается в полный размер по нажатию, через `MediaZoom` |
| `framed` | Подложка с полями вокруг реального скриншота: обложки кейсов и Webflow-сборок |
| `video` | Клип взаимодействия: адрес без расширения, `src` служит постером |
| `video` + `film` | Ролик-фильм: нативные контролы, без петли, без автозапуска, без своей кнопки |
| `rounded` | Скруглённое окно мобильной продуктовой карточки: `radius-md` / `radius-lg` от `bp-md` |
| `fill` | В `natural` снять потолок исходной CSS-ширины и заполнить колонку решения |

- **Токены:** `surface-media` как фон до загрузки · `radius-none` · в `wide` и `rounded` — `radius-md` / `radius-lg` от `bp-md` · `motion-reveal-media` · в `framed` — `surface-subtle` (подложка) · `space-8` / `space-12` (поля) · `border-default` + `border-width` · `shadow-md`
- **Углы `wide` скруглены, 2026-08-25.** Носитель варианта один — плитка Webflow-сборки, — и стоит она в одном потоке с обложками-стопками кейсов, которые получили `radius-lg` тем же днём. Квадратные углы у превью рядом со скруглёнными обложками читались бы как два разных вида карточки, а не как один. Остальные варианты остаются на `radius-none`: `natural` и `portrait` показывают кадр целиком, и срезанный угол унёс бы содержимое, а не фон; в `framed` радиус снимается с маски намеренно — углы держит подложка.
  - **Ниже `bp-md` ступень меньше — `radius-md`.** Причина арифметическая, та же, что у шага `ScreenStack`: миниатюра строки 64 px по ширине, и 16 из них скругления съели бы четверть кадра. Радиус обязан оставаться формой окна, а не превращать превью в пилюлю.
- **`framed` добавлен 2026-08-24.** Скриншот продукта — не картинка с художественным кадром: у него свои поля, свой размер и свои пропорции, и поставленный встык он выглядит обрезанным куском экрана. Вариант даёт ему подложку `surface-subtle`, волосяную обводку `border-default` и тень `shadow-md`.
  - **Поля — ступени существующей шкалы, а не «30 или 50» на глаз:** `space-8` (32) до `bp-md`, `space-12` (48) от него. Это внутренняя вертикаль компонента, поэтому `space-*`, а не `flow-*` (§«Вертикальный ритм» в `foundation.md`: шкала ритма — для промежутков между узлами).
  - **Соотношение фиксируется рамкой — `ratio-screen` (16/10) под реальные скриншоты.** Токен, а не число: на нём же стоят слои `ScreenStack` и норма съёмки кадров (`scripts/shoot-case-frames.mjs`), а трём местам полагается одно значение. Отсюда же приходит единая высота и ширина всех обложек: форму задаёт рамка, а не пропорции исходника, и подбирать кропы под общий размер больше не нужно. `ratio` и `ratioMobile` в `framed` не участвуют — рамка перебивает оба.
  - **`object-fit` меняется с `cover` на `contain`.** Кроп срезал бы интерфейс по краям, а показывается именно интерфейс. Свободное место по бокам закрывает подложка, поэтому собственный фон маски в `framed` снимается: при `contain` он лёг бы прямоугольником не по форме кадра.
  - **Рамка — отдельный узел `.media-frame__frame`, а не стили на маске.** Раскрытие оставляет на маске `clip-path: inset(0%)` навсегда — `animations.js` свойство не чистит, — а `clip-path` режет и `box-shadow`. Тень, повешенная на маску, пропала бы после первого же проигрывания. Вне `framed` узел идёт `display: contents` и на раскладку не влияет.
  - **`CASE-20` этим не нарушается, правка требования записана** — `outputs/features_list.md`, строка `CASE-20`. Подложка — не mockup-подставка: ни устройства, ни перспективы, ни тени устройства, экран показывается как экран 1:1.
- **Art direction добавлен 2026-08-24, при сборке Home.** Носитель один и требование жёсткое: обложка кейса на мобильном — вертикальный кроп, а не сжатый горизонтальный. `wide` на 375 px даёт полоску 327×153, по которой ничего не понять (`ia/wireframes/mobile-home.md` §FeaturedCase). Это разные изображения, а не разные размеры одного, поэтому пропа `ratio` не хватает.
  - Реализация — `<picture>` с одним `<source media>`: браузер грузит **один** файл, `alt` остаётся один, в DOM один узел. Два `MediaFrame` со скрытием по CSS дали бы две загрузки и дубль для скринридера.
  - Оба пропа опциональные и независимые: `ratioMobile` без `srcMobile` меняет только кадрирование того же файла.
  - Видео art direction не поддерживает — носителя нет.
- **`ratio=natural` добавлен 2026-08-25, и это исправление, а не вариант.** До него рамка выбирала из двух чисел — 16/9 и 3/4, — не совпадавших ни с одним реальным кадром кейса, а `object-fit: cover` разницу срезал молча и всегда. Замер: индекс двадцати экранов (0.58) показывался на треть, рельс навигации — на три четверти по ширине, каждый снимок экрана (1.60) терял десятую часть. Ошибка была не в кадрах, а в том, что рамка знала о них только «широкий».
  - Соотношение читается из файла на сборке (`src/lib/media.ts`, `sharp`), не в браузере: резервирование места до загрузки сохраняется, `width` и `height` уходят и в атрибуты `<img>`.
  - **`object-fit: contain`, а не `cover`.** Бокс уже равен пропорции кадра, и `cover` срезал бы доли пикселя — но именно на них живут волосяные обводки интерфейса, ради которых кадр и снимался.
  - **Кадр не растягивается крупнее исходника.** Потолок ширины — пиксели файла, делённые на плотность съёмки. Без него фрагмент 390 px разъезжался на колонку 471, мылил и выходил крупнее по масштабу, чем снимок целого экрана рядом: на одной странице получались два разных зума одного продукта.
  - Записанное руками число размеров расходится с файлом на первой же пересъёмке и расходится молча — поэтому источник размеров файл, а не слой текстов.
- **`rounded + fill` добавлены 2026-08-31 для мобильных артефактов Pawly.** Служебная ширина устройства 375 px делала карточку уже колонки решения и оставляла поле только справа, потому что обычный `natural` сохраняет исходный масштаб и выравнивается влево. Здесь носитель — самостоятельная карточка мобильного продукта: она заполняет колонку, а пустые внешние углы можно безопасно снять радиусом ДС. `rounded` также используется у предметного кропа Quick trace в Epiria: кроп заканчивается внутри экрана, поэтому без маски сохраняет прямые нижние углы при скруглённом верхе. Для индексов экранов, матриц компонентов и фотографий оба флага остаются выключены.
- **`video` добавлен 31.08.2026 — этап 3 `audit/visual-density-2026-08-31.md`, требование `CASE-20` в части «видео реального взаимодействия».** До этой правки проп существовал, но ролик **не мог запуститься никогда**: `preload="none"` без `autoplay` и без `controls`. Требование не было закрыто с первого дня сайта.
  - **Проп — адрес без расширения, постером служит `src`.** Компонент сам добавляет `.webm` и `.mp4`: Safari не берёт VP9, и один формат означал бы отсутствие ролика у части читателей. Постер картинкой даёт второе следствие — размеры кадра читаются тем же `frameSize`, что у изображений, и уходят и в `aspect-ratio`, и в `width` / `height`. Видео перестало быть исключением из резервирования места.
  - **Запуск по `IntersectionObserver` при половине кадра в окне, а не `autoplay`.** `prd.md` §9 требует первый экран без видео и запрещает одновременную загрузку роликов; `preload="none"` сохранён, до попадания в окно с сервера приходит только постер. Половина, а не касание краем: ролик, задетый краем окна, ещё не смотрят.
  - **Кнопка остановки обязательна, а не желательна.** Ролик идёт петлёй, то есть движение длится дольше пяти секунд, и `WCAG 2.2.2` требует механизм остановки. Кнопка видима всегда, а не по наведению: у клавиатуры и тача наведения нет. Значок показывает **действие** кнопки, подпись меняется вместе с ним — кнопка паузы, названная «воспроизвести», врёт скринридеру.
  - **Список `<source>` — не гарантия, и на него нельзя опираться. Найдено 31.08.2026 прогоном страницы тремя движками.** Браузер перебирает список по типу контейнера: движок, объявивший VP9 поддержанным, но не сумевший его декодировать, остаётся на WebM с `readyState = 0` — «играю» при пустом кадре. Отказ полностью тихий: события `error` нет, промис `play()` **не разрешается вовсе** — ни `then`, ни `catch` не приходят никогда.
    - Поэтому у клипа есть сторож: через 1,4 с после **попытки** запуска (не после успеха — иначе он не взвёлся бы по построению) проверяется `readyState`. Ниже `HAVE_FUTURE_DATA` (2) показывать нечем, и `src` принудительно переводится на MP4 — прямой `src` перебивает весь список. Переключение однократное и назад не откатывается: второго фолбэка нет.
    - Признак застревания — `readyState`, а не остановившееся время: движок исправно наращивает `currentTime` и при пустом декодере, так что «играет» и «показывает» расходятся молча.
  - **Намерение читателя отделено от видимости, но живёт не дольше встречи с кадром.** Пока ролик в окне, кнопка держит его остановленным. Уход из окна это намерение обнуляет: возвращение снимает ручную паузу и запускает ролик заново. Решение владельца от 31.08.2026 — правка отменяет прежний довод «остановленный кнопкой не запускается сам, иначе кнопка ничего не значит».
    - **Почему прежний довод снят.** Одно нажатие на десятой секунде чтения гасило бы ролик до конца сессии, и читатель, вернувшийся к кейсу через десять минут, находил бы на месте доказательства неподвижную картинку без объяснения. Кнопка при этом ничего не теряет: `WCAG 2.2.2` требует механизм остановки для движения, которое читатель **видит**, и пока кадр в окне, механизм работает.
    - **Возвращение отматывает ролик в начало.** Не вкус, а снятие недетерминизма: браузер, выбросивший буфер, начинает с нуля, сохранивший — с места остановки (замер 31.08.2026: английская страница 1,52 → 2,91, русская в тот же момент 1,52 → 0,85). Из двух определённостей выбрана та, где вернувшийся видит такт целиком, а не середину набора фразы: клип — рассказ с началом, и петля замкнута на него же.
    - **При `prefers-reduced-motion` отмотки нет.** Там ролик запущен рукой, и обрыв его на возвращении отменял бы явное действие читателя; такой клип продолжает с места.
  - **`prefers-reduced-motion: reduce` — ролик не стартует сам,** на месте остаётся постер, кнопка остаётся рабочей. Попросивший покоя получает картинку и право передумать.
  - **`zoom` с видео не сочетается** — `MediaZoom` открывает изображение, и кнопка увеличения на ролике обещала бы то, чего диалог не умеет.
  - **Ролик стоит не только в `CaseProcess`. Расширено 31.08.2026.** Клип может занимать слот артефакта в `DecisionBlock` — там, где на снимке физически нет главного: шторка, которая открывается нажатием, или обратный отсчёт, который идёт во времени. Правило места одно и следует из ширины: десктопный экран идёт `artifactLayout=wide` (в боковом слоте `0.6fr` ему достаётся ~453 px и он нечитаем), мобильный — `fill`, как соседние снимки того же продукта. Кроп с `zoomSrc`, которым эта задача решалась у снимков, ролику недоступен: увеличения у него нет.
  - **Плотность съёмки ролика — та же 1.5, что у кадров.** `frameSize` делит пиксели файла на `FRAME_DENSITY`, и от плотности постера зависит, каким ролик встанет в раскладку. Мобильный клип, снятый 1:1, вставал шириной 250 px вместо 375 — телефон получался мельче собственных снимков на той же странице, а в слоте с `fill` ещё и растягивался. Поэтому `scripts/shoot-clips.mjs` держит `density` на уровне кейса: десктопным роликам она не нужна (артборд и так шире колонки), мобильным обязательна.
  - **Заводится по `astro:page-load`, а не на разбор документа. Исправлено 31.08.2026.** У сайта клиентская маршрутизация, и модульный скрипт при переходе между страницами повторно не выполняется: пришедший на кейс с главной получал ролик, которого никто не наблюдает, — постер и мёртвую кнопку, `readyState` 0. Перезагрузка создавала новый документ и «чинила» всё сама, из-за чего дефект выглядел загадкой про кэш. Так заведены все остальные поведения сайта; флаг на узле защищает от второй подписки.
  - **«Смотрят» считается в пикселях, а не в доле площади.** Порог 0.5 работает, только пока кадр помещается в окно: телефонный клип выше окна половины своей площади не набирает никогда — у `clip-verification` потолок 0,54 на 1280×620 и ниже 0,5 на окне пониже. Условие — половина кадра **или** половина экрана, что меньше; список порогов наблюдателя мелкий, чтобы он позвал в нужный момент.
  - **Прогрев на подходе и сторож по загрузке. Заведены 31.08.2026.** `preload="none"` означает, что до `play()` не качается ничего, и на холодном кэше первая встреча с кадром уходила в ожидание: читатель долистывал и видел постер, а перезагрузка на том же месте играла сразу. Поэтому наблюдателей два: один с запасом 800 px переводит ролик в `preload="auto"` на подходе, второй с порогом 0.5 запускает его. Сторож застревания при этом считает не время, а идущую загрузку — событие `progress`: глухая выдержка объявляла отказом кодека медленную сеть и перезапускала загрузку во втором формате, то есть чинила медленную сеть удвоением трафика.
  - **`CASE-20` не нарушается.** В кадре окно продукта 1:1, ни рамки устройства, ни перспективы, ни обработки. Единственное дописанное поверх страницы — указатель мыши: системный курсор в запись не попадает физически, и без него интерфейс отвечал бы сам себе. Разбор указателя и модели движения — `scripts/shoot-clips.mjs`.
- **`film` добавлен 11.09.2026 — носитель один: ролик по маршруту показа Partner Portal (≈85 с) в слоте `process.clip`.** Он заменил петлю вставки: у маршрута есть начало (индекс собранного продукта) и конец (созданный заказ), и правила петли к нему не подходят.
  - **Нативные `controls`, без `loop`, без автозапуска, без своей кнопки.** Петля по видимости бросала бы читателя в середину сюжета, а восемьдесят секунд движения без нажатия мешают читать соседний текст. Раз движения без действия читателя нет, `WCAG 2.2.2` своей кнопки не требует — механизм остановки дают контролы, вместе с перемоткой, которой у восьмидесятисекундного ролика без неё не было бы.
  - **На подходе грузятся только метаданные** (`preload="metadata"` вместо `auto`): контролам нужна длительность, а не весь файл. Ролик, который не запустили, не качается — `prd.md` §9.
  - **Сторож VP9 остаётся**, потому что тихий отказ декодера от режима не зависит. Взводится на нажатии `play`; ошибка до нажатия переключает формат, не запуская ролик.
  - Наблюдатели видимости, отмотка при возвращении и `prefers-reduced-motion` к фильму не относятся: он и так стартует только рукой.
- **`zoom` добавлен 2026-08-25.** Кадр оборачивается кнопкой, нажатие открывает его в полный размер через `MediaZoom`. Кнопка, а не ссылка и не обработчик на картинке: это действие на странице, а не переход, и клавиатуре нужна настоящая цель. Внутрь кликабельных обёрток такой кадр ставить нельзя — вложенная кнопка внутри ссылки даёт две цели фокуса подряд (`ds/patterns.md` §`FeaturedCaseCover`). Вид контрола кнопка сбрасывает целиком: кадр обязан выглядеть кадром, о нажатии говорит курсор `zoom-in` и фокус-кольцо глобального слоя.
- **Поведение:** соотношение резервируется до загрузки — без этого reveal дёргает вёрстку и рушит CLS. Видео ленивые, `preload="none"`, запуск по видимости и по одному, не пачкой (`prd.md` §504). Первый экран без видео.
- **Доступность:** осмысленный `alt`; декоративные — пустой `alt`. У ролика `alt` уходит в `aria-label` видео. Клип идёт петлёй и стартует по видимости, поэтому кнопка остановки обязательна (`WCAG 2.2.2`), а `prefers-reduced-motion` снимает автозапуск.

## `MediaZoom`

Увеличение кадра по клику. Один узел на маршрут; открывают его кнопки, которые рисует `MediaFrame` при `zoom`. Заведён 2026-08-25.

**Зачем.** Кадры кейса — рабочие экраны с реальной плотностью: очередь разбора на сорок восемь строк, матрица состояний компонента, индекс двадцати экранов. В колонке страницы это 411–628 px по ширине, то есть треть исходного кадра, и прочитать на них нельзя ничего. Зумить страницу колесом никто не станет — читатель просто пойдёт дальше, решив, что смотреть нечего. Требование `CASE-20` про крупные изображения без этого не выполняется на второй половине кадров.

- **Носитель — нативный `<dialog>` с `showModal()`.** Модальность, ловушка фокуса, закрытие по `Escape`, возврат фокуса на кнопку-источник и `inert` на остальной странице приходят от платформы. Это второе место в продукте, где нужна ловушка фокуса, и в отличие от `MobileNav` здесь её не приходится писать руками: там носитель не `<dialog>`, здесь — `<dialog>`.
- **Один узел на маршрут, а не по узлу на кадр.** Четырнадцать кадров кейса дали бы четырнадцать диалогов с четырнадцатью копиями разметки, а открытый из них всегда один. Кнопка приносит адрес и описание атрибутами, диалог подставляет их в свой единственный `<img>`.
- **Кадр грузится по требованию.** `src` проставляется на открытии и снимается на закрытии: иначе каждая страница тянула бы полноразмерный кадр вдобавок к показанному в колонке.
- **Кадр не растягивается выше исходного размера:** скриншот, увеличенный сверх исходника, читается хуже, а не лучше.
- **Токены:** `surface-inverse` + `scrim-opacity` на подложке · `text-on-inverse` на подписи и кнопке · `text-link-on-inverse` / `text-link-pressed-on-inverse` на отклике кнопки · `surface-media` под кадром · `space-4` / `space-8` / `space-12` · `measure-text` на подписи · `motion-state`
- **Цель нажатия:** кнопка закрытия не ниже `space-12` — та же норма, что у ряда действий Hero.
- **Доступность:** кнопка закрытия идёт первой в DOM — `showModal()` ставит фокус на первый интерактивный узел, и это должен быть выход, а не подпись. Диалог именован `aria-label`, подпись под кадром повторяет описание кадра. Прокрутка под диалогом блокируется тем же классом `ds-scroll-locked`, что у панели навигации.
- **Строки** — `site.zoom`, как и все сквозные.
- **Движение:** Состояние (`motion-state`) — `opacity` на подложке и цвет на кнопке. Нового движения словарь не получает: открытие диалога — смена состояния страницы, а не появление содержимого.

## `ProjectDialog`

Разбор одной работы в модальном окне: имя, строка сути, два-три предложения, мета, кадр и одна живая ссылка. Узел на работу; открывает его кнопка с `data-dialog-open="<id>"`. Заведён 2026-08-25, носитель — карточка `DevelopmentStrip`.

**Зачем окно, а не текст в полосе.** `DEV-03` держит вес секции Development: превью не больше четверти обложки кейса. Четыре описания, выложенные в саму полосу, этот лимит ломают — подчинённый слой начинает весить как продуктовый. В окне содержания сколько угодно, а вес страницы не меняется ни на пиксель: замерено после сборки — 21,8% на 1440, 14,7% на 375, 16,1% на 360. Окно здесь не украшение, а то, чем требование держится.

- **Носитель — нативный `<dialog>` с `showModal()`,** как у `MediaZoom`. Модальность, ловушка фокуса, `Escape`, возврат фокуса на кнопку-источник и `inert` на остальной странице приходят от платформы.
- **Оболочка не вынесена общей с `MediaZoom`, и это решение.** Двух носителей мало: общий `Dialog` на них был бы абстракцией раньше второго повода. Появится третий диалог — оболочка выносится, и обе разметки переезжают в неё.
- **Узел на работу, а не один узел с подстановкой из JS.** Ровно обратное решение, чем у `MediaZoom`, и по той же причине, что там: у зума четырнадцать кадров и полноразмерные картинки, подстановка обязательна. Здесь четыре блока текста — статичная разметка читается без JS, а кадр внутри закрытого `<dialog>` браузер не грузит: `display: none` отменяет `loading="lazy"`.
- **Живая ссылка стоит внутри окна, а не на карточке.** Карточка целиком — одна кнопка; вложенная в неё ссылка дала бы две цели фокуса подряд (запрет `ds/patterns.md` §`FeaturedCaseCover`). Разбор отвечает на «что это было», ссылка на прод — следующий шаг внутри него.
- **Ссылка `TextLink` идёт `type=inline external`, не `arrow`.** `external` уже приносит маркер `↗` и скрытую подсказку про новую вкладку; `arrow` добавил бы к ним ещё `→`. Два глифа подряд на одной ссылке говорят разное: стрелка вправо — «дальше по продукту», `↗` — «наружу».
- **Обёртка `__inner` держит крестик и панель на одной ширине.** Без неё на 2560 px крестик уезжает к краю окна, а панель остаётся в середине. Она же вторая цель закрытия по нажатию мимо: поля вокруг панели принадлежат ей, а не диалогу.
- **Раскладка:** ниже `bp-md` одна колонка, кадр первым — на 360 px «что это» отвечает картинка, а не заголовок. Выше `bp-md` две колонки `5fr / 7fr`, текст слева, кадр справа; порядок задаёт сетка, а не разметка, поэтому дубля узлов нет.
- **Токены:** `surface-inverse` + `scrim-opacity` на подложке · `surface-default` и `border-default` на панели · `text-default` / `text-subtle` в тексте · `text-on-inverse`, `text-link-on-inverse`, `text-link-pressed-on-inverse` на крестике · `container-max` на ширине · `measure-text` на мере · `space-4 / 6 / 8 / 12` · `gutter` · `flow-text / node / group` · `motion-state`
- **Цель нажатия:** крестик и живая ссылка не ниже `space-12` на мобильном — та же норма, что у ряда действий Hero.
- **Доступность:** крестик идёт первым в DOM — `showModal()` ставит фокус на первый интерактивный узел, и это должен быть выход, а не ссылка наружу. Окно именовано `aria-labelledby` на заголовок разбора, а не `aria-label`: имя работы уже написано в заголовке, и дублировать его строкой значит разойтись при первой правке. Прокрутка под окном блокируется тем же `ds-scroll-locked`, что у панели навигации и у `MediaZoom`.
- **Строки** — `home.development`, вместе с остальным текстом секции.
- **Движение (04.11.2026):** Подача (`motion.present`, `src/scripts/presence.js`) — общая для `ProjectDialog`, `MediaZoom` и мобильной панели `Navbar`. Окно встаёт по центру из `scale(0.97)` и прозрачности за 300 мс (`ease-expressive`), подложка проявляется через `--layer-presence`; выход кнопкой или нажатием мимо окна — 160 мс, во время ухода окно не принимает нажатий. Escape, уход со страницы и смена раскладки снимают слой без движения. В reduce — сразу конечное состояние. Прежний CSS-такт `@starting-style` снят.

## `WorkRow`

Строка перечня проектов. **Некликабельная** — это требование, а не упущение (`WRK-02…05`).

| Вариант | Раскладка |
|---|---|
| `layout=desktop` | Табличная: название · тип и год · роль · две строки · причина умолчания |
| `layout=mobile` | Стопка; порядок сохраняется, колонки схлопываются |

- **Токены:** `text-default` для названия · `text-meta` + `font-meta` для типа и года · `text-subtle` для описания · `border-default` + `border-width` на разделителе · `space-6` / `space-12`
- **Доступность:** это перечень, а не таблица данных — размечать списком, не `<table>`. Ничего интерактивного внутри: ни hover-состояния, ни курсора, ни нажатия. Иначе строка обещает клик, которого нет.
- **Фон под курсором убран 2026-08-24.** Реализация держала `surface-subtle` на `:hover` вопреки этой строке каталога. Подсветка ряда целиком — стандартный признак кликабельного ряда (почта, таблицы, перечни файлов), то есть ровно то обещание перехода, которое запрещает `WRK-05`. Разбор — `ds/motion-concept.md` §3.3. В v1.1, когда строки станут ссылками, у них появится цель, и вместе с ней вернутся обе формы: наведение и нажатие.
- **Движение:** появление каскадом со `stagger-base`. По карте `ds/motion-concept.md` §7 это `opacity` + `y 12→0` на `duration-base`, а не построчный Набор: строка перечня — блок, а не смысловая строка. В коде — `data-motion="rise"` внутри контейнера с `data-motion-group`.

- **Отдельный источник для зума, `zoomSrc`. Добавлено 2026-08-28, находка `L2-5`.** Носитель — артефакты решений: внутри `DecisionBlock` кадр стоит в колонке `0.6fr`, то есть ~453 px при контейнере 1232, и полный экран продукта шириной 2000 px идёт там в масштабе 0,23. Подпись называла сумму, которую нельзя прочитать. На странице теперь стоит кроп с доводом, в зуме — тот же экран целиком: `data-zoom-src` берёт `zoomSrc ?? src`. Без пропа кроп означал бы потерю полного экрана вовсе.

## `MetaList`

Пары «ключ — значение»: роль, год, платформа, тип продукта.

| Вариант | Раскладка |
|---|---|
| `layout=inline` | В строку через разделитель — шапка кейса |
| `layout=stacked` | Столбцом — узкий экран, подпись роли у Webflow-сборок |
| `layout=statements` | Столбцом, метка `ds-meta-sm` над утверждением `ds-body-lg` — четыре строки компромисса в `CaseResult` |
| `layout=facts` | Сеткой колонок: 2 → 3 от `bp-md` → все в строку от `bp-lg`; значение `ds-body-sm` — строка фактов листа кейса (`ds/screens/case.md`), 2026-10-03 |

- **Токены:** `font-meta` · `text-meta` для ключа · `text-default` для значения · `border-default` + `border-width` на разделителе `layout=inline` · `space-2` / `space-4`
- **Доступность:** размечать `<dl>` / `<dt>` / `<dd>` — связь ключа и значения должна быть машиночитаемой.
- **`layout=statements` добавлен при расширении 2026-08-24.** Носитель один — `CaseResult` (`CASE-11`): четыре строки компромисса. Это те же `dt` / `dd`, но значение здесь — утверждение на две-три строки, а не год и платформа. Типографика едет вместе с раскладкой намеренно: развести их на два пропа значило бы завести четыре комбинации, из которых три остались бы без носителя.
- **Движение в `statements`:** каждое значение объявляет Набор, четыре строки идут построчным каскадом, строка NDA встаёт последней строкой того же каскада (`ds/motion-concept.md` §7). Группу ставит экран, не компонент.
- **Особый случай:** подпись `Role: Webflow development` у каждой из четырёх сборок обязана стоять на уровне карточки, не мелким шрифтом внизу (`DEV-02`). Здесь `text-meta` менять на `text-subtle` — подпись несёт репутационный смысл и не должна выглядеть служебной.
- **Значение-ссылка, `href` у пары. Добавлено 2026-08-28, находка `L2-6`.** Носитель один — пара `Prototype` в шапке кейса: живой прототип есть у всех четырёх, и до правки адрес стоял в середине `CaseProcess`. Значение уходит в `TextLink type=inline external`; `arrow` здесь не годится — стрелка → читается как «дальше по странице», а ↗ значит ровно «внешняя ссылка», и двух стрелок в одной строке быть не должно. Пара остаётся `dt` / `dd`: ссылка меняет вид значения, а не природу пары. Новым вариантом это не заводится — `href` необязателен и не комбинируется с раскладкой, четырёх мёртвых веток из него не возникает.

## `SectionHead`

Заголовок секции: опциональный eyebrow + заголовок.

| Вариант | Кегль |
|---|---|
| `size=lg` | `ds-heading-3xl`, секции главной |
| `size=sm` | `ds-heading-2xl`, блоки внутри кейса |

- **Токены:** `text-default` на заголовке · `text-meta` + `ds-meta-xs` на eyebrow · `flow-pair` между eyebrow и заголовком · `motion-reveal-text`
- **Внешней вертикали не несёт (с 2026-08-24).** Корень получает класс-метку `ds-flow-heading`, отступ до того, что идёт под заголовком, задаёт поток — `flow-node`, одинаково на всех маршрутах. До этого `margin-bottom` стоял в компоненте размерами 48 и 32, складывался с `gap` контейнера и давал 80 в шапке кейса против 48 на `/about`; пять из семи мест на экранах перебивали его своим числом. Модификатор `size` остаётся в разметке без объявлений — по нему вариант виден в DOM при визуальном QA.
- **Содержательное правило:** заголовки блоков кейса — утверждения, а не ярлыки. `CASE-14` прямо запрещает слово «Процесс» в качестве заголовка. Компонент это не проверит — правило живёт здесь и в контракте.

## `ProseBlock`

Колонка связного текста. Носители: тела блоков кейса (`CaseContext`, `CaseReframe`, `CaseProcess`, `CaseFailure`, `CaseSystem`, `CaseRework`), группы абзацев `/about`, короткий About на главной и служебные страницы.

| Вариант | Мера и кегль |
|---|---|
| `variant=body` | `measure-text`, `ds-body-lg` — основная колонка чтения |
| `variant=lead` | `measure-lead`, `ds-heading-2xl` — ведущий абзац About, строка сути в шапке кейса |

- **Токены:** `measure-text` / `measure-lead` · `text-default` · `flow-text` / `flow-node` между абзацами
- **Внешней вертикали не несёт.** Ритм абзацев — внутри блока; отступ ПОСЛЕ блока задаёт поток. `variant=lead` ставит на корень класс-метку `ds-flow-lead`, и то, что идёт под ведущим абзацем, отходит на `flow-group`.
- **Зачем компонент:** он отвечает ровно за две вещи — меру строки и ритм абзацев. Без него потолок колонки разъехался бы прибитыми числами по экранам, а это прямой запрет контракта §4.
- **Мера и кегль связаны одним пропом намеренно:** носителя у пары «широкая мера + мелкий кегль» в инвентаре нет.
- **Кегли:** вайрфреймы называют 20 px для тела и 24 px для ведущего абзаца. Ступени 20 px в body-ролях нет — берём `ds-body-lg` (18) и `ds-heading-2xl` (24). Роль важнее числа из макета (контракт §3).
- **Движение:** `body` — opacity целым блоком, `lead` — Набор. Ровно карта `ds/motion-concept.md` §7: тела блоков — opacity, `CaseHeader` — Набор.

## `NoteBlock`

Строка или абзац, вынутый из потока чтения. Четыре носителя, все на кейсе.

| Вариант | Носитель |
|---|---|
| `variant=emphasis` | `CaseOutcomeLine` — строка исхода в шапке: линия слева, `measure-lead`, `ds-heading-xl` |
| `variant=flagged` | `CaseReworkNote` — оговорка о пересборке в шапке кейса: рамка, заливка `surface-subtle`, метка сверху (`CASE-04`) |
| `variant=muted` | `CaseNDALine` — приглушённая строка без фона |

- **Токены:** `surface-subtle` · `border-default` / `border-strong` + `border-width` · `text-default` / `text-muted` · `text-meta` на метке · `measure-text` / `measure-lead` · `space-6` / `space-8`
- **Корень `emphasis` и `muted` — `<p>`, поэтому абзац в слот не кладётся.** Текст приходит строкой, движение объявляет сам блок. Абзац внутри абзаца невалиден: парсер разрывает его на три узла, рамка остаётся пустой, текст теряет кегль и меру. Найдено 2026-08-24, при постановке ритма, на строке исхода в шапке кейса — единственном месте, где так было собрано. Обёртку с `<p data-motion>` заменяет `motion` по умолчанию.
- **Доступность:** метка варианта `flagged` — часть текста, а не только рамка и фон. Выделение цветом и рамкой скринридеру не сообщает ничего, метка сообщает. `flagged` размечается `<aside>`: блок переработки вынут из повествования целиком.
- **Движение:** `emphasis` и `muted` — Набор, `flagged` — opacity. Строка NDA получает построчный набор намеренно (`ds/motion-concept.md` §7): без неё отсутствие цифр читается как отсутствие результата.
- ~~**Зависимость от решения владельца №2**~~ — **снята 2026-08-24, при сборке кейса.** Решение закрыто вариантом (в): отдельного блока переработки нет, но `flagged` носителя не потерял, а поменял. Им стала оговорка о пересборке в шапке — в схеме без блока переработки она осталась единственным, что отделяет пересборку от отгруженного продукта, и приглушённой строкой быть перестала. Обоснование — `ds/screens/case-dssl.md` §Решения карты №2.

## `DecisionBlock`

Одно решение кейса тройкой «решение — обоснование — цена». Четыре носителя на `/work/partner-portal`, шаблон повторяется в каждом следующем кейсе.

| Часть | Кегль |
|---|---|
| `decision` | `ds-heading-2xl` — само решение одной фразой |
| `why` | `ds-body-lg`, `text-subtle` — на чём основано, что было альтернативой |
| `cost` | `ds-body-base`, `text-muted` — чем за решение заплатили |

- **Токены:** `text-default` / `text-subtle` / `text-muted` · `text-meta` на метках · `measure-text` · `space-2` / `space-4` / `space-6` / `space-8` · `gutter` в раскладке с артефактом
- **Структура жёсткая, и это требование:** `CASE-09` требует названного обоснования у каждого решения. Поля `why` и `cost` обязательные — собрать решение без обоснования компонент не даёт.
- **Доступность:** обоснование и цена размечаются `<dl>`: метка и текст связаны машиночитаемо, как в `MetaList`.
- **Артефакт** — необязательный слот. `artifactLayout=side` по умолчанию ставит его справа от текста; `artifactLayout=wide` переносит под текст во всю колонку кейса. `wide` нужен только там, где довод живёт в горизонтальном сопоставлении и в боковой колонке теряет связь между частями, а не просто становится мельче. Пустой слот раскладку не ломает: без него текст идёт на полную меру.
- **Движение:** тело блока — opacity. Каскад четырёх решений ставит экран через `data-motion-group`, не компонент.

## `Footer`

Локация, смещение UTC и локальное время (`SCR-03`). Присутствует на всех трёх маршрутах.

- **Токены:** `border-default` + `border-width` на верхней границе · `text-meta` · `space-2` / `space-8` · `font-meta` через `ds-meta-sm`
- **Зачем компонент, а не композиция:** время считается на клиенте, и без JS блок обязан оставаться осмысленным. Разметка приходит с сервера как `Kazakhstan · UTC+5`, скрипт дописывает время — не наоборот. Зона задаётся пропом в формате IANA: без неё время считалось бы по часовому поясу читателя.
- **Доступность:** время в `<time>` с машиночитаемым `datetime`. Обновляется раз в минуту, интервал снимается на `astro:before-swap`.
- **Расхождение с PRD зафиксировано:** `SCR-03` называет «Москва, MSK / UTC+3», факт — Казахстан, UTC+5 (решение владельца №1 от 24.08.2026). Значения приходят пропами, прибитых строк в компоненте нет.
- **Движение:** без движения (`ds/motion-concept.md` §7).

---

## Чего сознательно нет

| Компонент | Почему |
|---|---|
| `Button` | Единственная кнопка продукта — `CopyEmail` со своим состоянием и `aria-live`. Универсальный `Button` ради одного применения — мёртвый компонент. |
| `Input`, `Form` | Формы запрещены (`OUT-04`). |
| `Modal` | Модалок в инвентаре нет; лайтбокс запрещён (`OUT-11`). |
| `Badge` | Статусов в продукте нет. |
| `SkipLink`, focus ring | Не компоненты, а глобальный слой в `ds/tokens.css` (`TECH-12`). |
| `Card` | Плитка Webflow-сборки и обложка `FeaturedCase` — композиции, а не сущности. Описаны в `ds/patterns.md`. |
| `Tabs`, `Accordion`, `Tooltip`, `Breadcrumbs` | Ни одного носителя в `ia/wireframes/`. Хлебная крошка отдельно запрещена схемой кейса: читатель мог войти прямо на кейс, и «назад» ему некуда. |

Любой из них возвращается через `grow-ui-kit`, когда появится носитель на экране — не раньше.

## Матрица вариантов: проход не выполняется

**Решение 2026-08-24.** Полный проход по матрице «состояния × размеры» (`component-variants`, bulk-режим) в этом продукте не делается. Причина не в экономии, а в отсутствии предмета:

- контрол один — `CopyEmail`, и оба его состояния уже описаны;
- форм нет (`OUT-04`), модалок нет (`OUT-11`), данных, вводимых пользователем, нет — значит нет ни `loading`, ни `error`, ни `empty`;
- `disabled` не на чем показать: ни одно действие продукта не бывает недоступным;
- `WorkRow` **обязан** не иметь hover — это требование `WRK-02`, а не пропуск (реализация ему противоречила до 2026-08-24; расхождение снято);
- нажимаемые цели, наоборот, обязаны иметь `:active` все до одной: после гейта `@media (--can-hover)` это единственный отклик на тач-устройстве;
- три «варианта» каталога вообще оказались брейкпоинтами, а не пропами.

Матрица дала бы мёртвые ветки, а каталог этого не держит. Варианты и дальше заводятся поштучно, вместе с носителем: так добавлены `MetaList layout=statements` и `CopyEmail appearance`.

---

## Присутствие на экранах

Обновляется каждой сборкой экрана. Компонент без единого экрана — кандидат на удаление, а не на доработку.

| Компонент | Экраны |
|---|---|
| `Navbar` | `screens/home` · `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` · `screens/about` |
| `TextLink` | `screens/home` · `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` · `screens/about` — оболочечное |
| `CopyEmail` | `screens/home` · `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` · `screens/about` — оболочечное |
| `MediaFrame` | `screens/home` · `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` · `screens/about` — портрет |
| `WorkRow` | `screens/home` |
| `MetaList` | `screens/home` · `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` |
| `SectionHead` | `screens/home` · `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` · `screens/about` |
| `ProseBlock` | `screens/home` · `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` · `screens/about` — пять носителей после выделения `AboutEvidence` |
| `Footer` | `screens/home` · `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` · `screens/about` |
| `NoteBlock` | `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` — все три варианта |
| `DecisionBlock` | `screens/case-dssl` · `screens/case-vet` · `screens/case-pawly` — четыре носителя на кейс |

`ContactBlock` и `Footer` приходят на каждый маршрут из `PageShell`, поэтому у `CopyEmail`, `TextLink`, `SectionHead`, `ProseBlock` и `Footer` присутствие на `Home` частично оболочечное, а не только собственное.

---

## Реализация

**Стек:** Astro, компоненты `.astro`, GSAP одним общим скриптом базового layout. Развёрнуто 2026-08-24.

| Слой | Файл |
|---|---|
| Токены | `src/styles/tokens.css` — зеркало `ds/tokens.css` один в один |
| Motion-токены | `src/scripts/motion.js` — зеркало `ds/motion.js` один в один |
| Шрифты | `src/styles/fonts.css` + `public/fonts/*.woff2`, self-hosted (`TECH-15`) |
| Глобальный слой | `src/styles/global.css` — сброс, контейнер, `SkipLink`, `.ds-pressable`, начальные состояния движения |
| Базовый layout | `src/layouts/BaseLayout.astro` — `ClientRouter`, preload, инлайн-скрипт `.js`, единственный `<script>` продукта, именованный слот `footer` |
| Оболочка маршрута | `src/layouts/PageShell.astro` — реализация паттерна `PageShell`; держит `ContactBlock` в единственном экземпляре |
| Тексты | `src/copy/site.ts` — сквозные строки; строки экранов рядом. Слой отделён от композиции |
| Хореография | `src/scripts/animations.js` — все пять движений словаря |
| Компоненты | `src/components/{Navbar,TextLink,CopyEmail,MediaFrame,MediaZoom,ProjectDialog,WorkRow,MetaList,SectionHead,ProseBlock,NoteBlock,DecisionBlock,Footer,Diagram}.astro`; модули кейса — `src/components/Case*.astro` (кроме `CaseArtwork`) |
| Геометрия диаграмм | `src/lib/diagram.ts` — маршруты связей, кривые, вайрфреймы; считается на сборке |
| Данные диаграмм | `src/data/diagrams/` — схема, README, образцы `/kit` |
| Размеры кадров | `src/lib/media.ts` — соотношение и потолок ширины читаются из файла на сборке |
| Производство кадров | `scripts/shoot-case-frames.mjs` (съёмка) и `scripts/trim-frames.mjs` (обрезка по содержимому) |
| Паттерны композиции | `ds/patterns.md` — из чего собираются узлы, не ставшие компонентами |
| Паттерны со своим файлом | `src/layouts/PageShell.astro`, `src/components/{ServiceRoutes,ScreenStack}.astro` — исполняемая запись рецепта. Сущности в каталог не добавляют: ни матрицы вариантов, ни строки здесь у них нет |
| Витрина | снята 18.11.2026 на этапе 1 вместе с демо-кейсом `src/copy/kit-case.ts`; файлы в закрытом архиве |
| Приёмка гармонии | `scripts/harmony-check.mjs`, `npm run check:harmony` — правила `harmony-checklist.md` §4 по меткам `data-h` |
| Экраны | `src/pages/` — боевые маршруты. Composition map каждого — `ds/screens/<name>.md` |

**Зеркала обязаны совпадать побайтово.** `ds/tokens.css` → `src/styles/tokens.css`, `ds/motion.js` → `src/scripts/motion.js`. Правка идёт в `ds/`, копия обновляется тем же коммитом. Расхождение — баг, проверяется `diff`.

**Экран не достаёт до корня компонента без `:global()`. Правило общее, найдено расширенным при сборке About 2026-08-24.**

Astro скоупит стили страницы атрибутом `data-astro-cid-<хеш>` и ставит его только на элементы **её собственного** шаблона. Корень любого компонента несёт хеш **своего** файла, поэтому правило страницы вида `.мой-класс { … }` компилируется в `.мой-класс[data-astro-cid-страницы]` и не совпадает ни с чем. Оно не падает и не предупреждает — оно молча не применяется.

Это свойство **любого** компонента с пропом `class`, а не только `TextLink` и `CopyEmail`, как было записано после прогона Home. Носители те же самые: `MediaFrame`, `ProseBlock`, `MetaList`, `SectionHead`, `NoteBlock`, `DecisionBlock`.

- Пишется через родителя из шаблона страницы: `.секция > :global(.мой-класс) { … }`. Родитель несёт хеш страницы, потомок берётся глобально.
- Проверяется в собранном HTML, а не на глаз: селектор в CSS и атрибут на элементе должны сойтись.
- **Проверяется машинно:** `npm run check:css` сверяет каждый скоупленный селектор собранного CSS с атрибутами собранного HTML. Приёмочное значение — **0 мёртвых правил на всех маршрутах**.
- ~~**Открытый долг** на `Home` и в шапке кейса~~ — закрыто 2026-08-24 аудитом экранов, решением владельца. Десять отступов не применялись с первой сборки: семь на `Home`, три на кейсе. Все переписаны через родителя, разбор — `ds/screens/about.md` §«Долг на двух других маршрутах».

**Как компонент объявляет вертикаль.** Никак — и это правило, а не умолчание. Отступ до соседа принадлежит промежутку, а не узлу: его задаёт поток секции в `src/styles/global.css` (`ds/foundation.md` §Вертикальный ритм). Компонент объявляет только свой внутренний ритм и, если у него есть роль в цепочке, класс-метку на корне: `ds-flow-heading` у `SectionHead`, `ds-flow-lead` у `ProseBlock variant=lead`. Метки работают в любом контейнере — внутри секции, внутри обёртки каскада, внутри ссылки-обложки. Заведено 2026-08-24; до этого `margin` компонента складывался с `gap` контейнера, и одна и та же пара давала три разных числа на трёх маршрутах.

**Как компонент объявляет движение.** Компоненты анимаций не пишут: они ставят атрибут, хореографию ведёт `animations.js`. Словарь атрибутов — в шапке того же файла: `data-motion` (`reveal-text` · `reveal-media` · `fade` · `rise` · `cascade` · `count`; `draw` объявлен у линий `Diagram`, исполнитель — этап 3), `data-motion-intro`, `data-motion-at`, `data-motion-group`, `data-motion-stagger`, `data-motion-counter`. Строка и Состояние (`motion-hover`, `motion-state`, `motion-press`) исполняются CSS-переходами внутри компонентов — это ровно те смыслы, которые CSS умеет сам.

**Как объявляется нажатие.** Форм две (`ds/motion-concept.md` §3.4), и выбирает между ними размер цели, а не тип элемента.

- **Строчная** — внутри компонента: `:active` меняет цвет на `text-link-pressed` и ставит подчёркивание целиком. Носители: `TextLink` всех типов, кнопка `CopyEmail`, имя и триггер `Navbar`.
- **Плоскостная** — класс `.ds-pressable` глобального слоя: `scale(--motion-press-scale)` на всей цели. Носители: обложка `FeaturedCase`, карточка `DevelopmentStrip`. Класс глобальный потому, что обе цели собраны композицией (`ds/patterns.md`), компонентом ни одна из них не является — та же причина, по которой в глобальном слое лежат `ds-flow-*` и `ds-skip-link`.

Правило приёмки простое: **нажимаемая цель без `:active` — баг.** После гейта `@media (--can-hover)` на тач-устройстве это единственный отклик, который вообще существует.

**Pawly cover/thumbnail · 13.09.2026:** один реальный crop карточки подтверждённого возвращения вместо контактного листа из трёх экранов. Только этот slug и эти варианты: inset space-2, object-fit contain, исходные цвета. Hero не меняется. Точный crop и обоснование — screens/case-pawly.md, воспроизведение — scripts/build-pawly-cover.mjs.

## Art direction: переносимые варианты · 03.10.2026

`CaseCover`: proof `layout=interlock`, массив целых panels, отдельный gate. Два последствия сходятся к визуальному шлюзу; вертикальные поля/знак строятся из space-токенов, текст — из типографических ролей. На mobile — последовательные panels и горизонтальный шлюз. Статичный и reduced вид совпадают с концом входа.

`CaseSteps`: `variant=focus`. Одна сцена в существующем DOM, целые панели разных пропорций. Desktop от bp-lg, высота от 820: общий pin с явной сменой состояния при полной непрозрачности, движение только новой панели. На tablet тезис 3xl; desktop 4xl. `desktopOnly` позволяет пропустить деталь, уже включённую в narrow-материал. Mobile, short, reduce, no-JS — нативный список; основная нумерация решений сохраняется. Текст и fixture-подписи берутся из copy. Все новые настройки — motion.coverInterlock/focusStage. Старые variants и motion-режимы сохраняются. При переносе другой кейс выбирает свои материалы и composition, автоматического включения нет.

## CaseSteps · checkpoint (03.10.2026)

Дополнение `composition?: 'checkpoint'`, `gate?: string`, item `scene?: 'overview' | 'workspace' | 'promise' | 'decision'` к `variant=focus`. Четыре пространственные роли на одном тёмном столе, без копий UI. Два широких кадра, правая переписка у рубежа, правое согласование напротив знака паузы. Native fallback сохраняет последовательность; mobile скрывает дополнительную desktop-переписку. Gate — редакционная подпись и декоративный знак, не кнопка. Использует surface-review, text-on-inverse, review-stop-*, существующие flow/space. Движение только animations.js / reviewStage.


## CaseNext · единая ссылка (03.10.2026, решение владельца)

Ручная пауза и pauseLabel/playLabel удалены. У секции одна цель — переход в следующий case. Hover/focus не останавливают строку. Автоматически движение работает только в видимом окне/вкладке; reduce и no-JS оставляют читаемое статичное название. Это актуальная спецификация, заменяющая исторические S2/S3 требования о ручной, hover и focus паузе.
# G-final · ProjectDialog trigger, 04.10.2026

`DiagramCanvas` renders an existing optional group label at two grid cells from the left and five cells below the group's top. It uses the existing `dg-note` text role. Unlabelled groups retain their frame alone. D-G-01 supplies reserved heading space in the existing Vet role-flow data for desktop and mobile; nodes, edges, answers and IDs are unchanged.

Home uses an external anchor with `data-dialog-open` as the progressive dialog trigger. The initialized handler prevents navigation and opens the native dialog. Without an initialized handler the anchor goes to the original site. Existing button triggers in /kit remain supported; dialog content and focus behavior are unchanged.
# H4 · FeaturedCase / WorkStage, 04.10.2026

FeaturedCase: отдельные редакционные композиции пяти работ; article остаётся семантическим контейнером с заголовком и CTA. Только Agent имеет полный тёмный фон; Portal/Learn — локальный холст WorkStage, Vet — маршрутная строка в общей колонке, Pawly — фото и отчёт на странице. usage=cover сохраняет принятые обложки кейсов; usage=home применяет новую режиссуру. Все физические медиапанели radius-lg, native пиксели сохраняются; поля CaseScreen задаёт общий frame-inset. Никакого вложенного интерактива.

05.10.2026: CaseScreen занимает доступную колонку, общие поля frame-inset 16/24 px, цветные Home холсты stage-inset 16/24/48 px. `narrowAt='md'|'lg'` (default md) синхронно переключает источник picture и резервируемую пропорцию; Learn использует lg для планшетной одноколоночной версии. Паспорт Learn не ограничен 320 px; телефон Vet и отчёт Pawly ограничены только от bp-lg. На mobile соседние кадры совпадают по левому/правому краю; CaseShot pair/phones показывает каждый кадр во всю колонку. Portal/Pawly переходят к двум колонкам от bp-lg; Learn от bp-lg использует 3:2 вместо 3:1. NativeWidth учитывает актуальный frame-inset, чтобы у реального контрола не появлялись лишние 16 px на mobile.

H5: редакционная CaseCover имеет естественную высоту всего содержимого на desktop и mobile. Высота окна задаёт минимум; она не отсекает нижнюю часть фотографии, полного отчёта или подписи. Это правило стоит после базовой фиксированной высоты video/screen cover. Проверка целого материала включает границы всех предков, а не только локальной CaseScreen.


## Technical corrections · owner feedback · 04.10.2026

Home hero proof explains AI oversight and opens Agent Ops through the whole CaseScreen (`href`, `linkLabel`). FeaturedCase uses a stretched CTA over its editorial surface; all native Home frames open the relevant case. Inside cases, CaseScreen keeps MediaZoom. No nested anchors.
CaseCallout: a flowing numbered list on every width, number → short rule → explanation. From bp-md matching markers sit in the left frame field at the detail's height; they never cover native UI. Below bp-md the numbered legend remains without cramped pins. No absolute label collision. The native image uses the same padded CaseScreen and zoom as other captures.
CaseCarousel phone slides use a compact width and 16px plate fields, with arrows and an accurate end counter. Pawly has four meaningful screens: address, candidates, profile, dated verification details. Resize updates the controls; rapid actions retain their target and the previous button always leaves the last reachable stop.

05.10.2026 · CaseSpecimen uses one set of fields around each family: space-4 on mobile, space-6 from bp-md. Its h5 has no browser margins. Native CaseScreen has no second inset; labels, native captures and zoom actions share the left edge, and nativeWidth excludes the surrounding frame fields. CaseScreen uses only its open-link gap before the caption/action. CaseSteps handoff keeps every shot aligned with its text on the left and retains flow-group below the text even where the split layout is overridden.

05.10.2026 · CaseCarousel uses shared intrinsic grid rows (subgrid): every plate has the height of the tallest complete screen in the same carousel, and captions start on one line with only flow-pair between plate and caption. Height is recalculated by CSS after image decoding and responsive changes; no cropping, hardcoded height or JS measurement. The track is an inline-size container; max-content grid columns use 88/78cqw, so its real trailing padding follows the last slide and the final plate returns to the page gutter. VetStage route is a plain metadata row without a second inset: its left/right edges align with figure labels and cover headings. Vet cover caption explains the three roles, aligns left and receives only the parent's flow-group gap.
CaseSteps measures the whole frame, including padding, action row and caption, before fitting it to a pinned scene. A text ResizeObserver updates the measurement; teardown removes its sizing and observer. Only one state is visible during exchange. Focus scrub uses 0.25s catch-up from the mirrored motion layer. Tablet/mobile/short/reduce remain a natural list.
CaseNext clips horizontally; its track has vertical breathing room and heading line-height, preserving ascenders and descenders.
Learn documentary regions include native pale-blue fields. Completion begins with the whole final diagnostic section and ends after the whole action, without partial curriculum rows. Assessment includes native top/bottom fields; landing ends at the complete hero boundary. Native progress/trust alpha is isolated without repainting components.

## AuthorPortrait · 05.10.2026

Композиция существующих MediaFrame и TextLink для Home/About описана в ds/patterns.md. Фотография 3:4, короткий тезис ds-heading-2xl и цель высотой минимум space-12. Фон фотографии скруглён radius-lg в самой композиции, без изменения вариантов MediaFrame. Это общий файл паттерна, не новая интерактивная сущность /kit.

Navbar использует Images/logo-portfolio-v4.svg. BaseLayout — favicon-v4.svg и PNG16/32; версия и геометрия из ds/logo.md. MediaZoom и прочие механики текущих кейсов сохранены.

## PortalCase · PortalShot · 31.10.2026 (case-scoped)

Только маршрут Partner Portal (`/work/partner-portal`, RU). Карта — `ds/screens/case-dssl.md` §V2. Общий `CaseStory` и `Case*.astro` не тронуты.

- **PortalCase** (`src/components/portal/PortalCase.astro`) — рендер кейса V2: обложка на `surface-cover-portal` (текст на чистом цвете, кадры ниже), лист с `MetaList layout=facts`, модули «метка | тезис + текст» на 12 колонках, одна тёмная полоса `surface-plate-dark`, итог с CTA прототипа, общий `CaseNext`. Токены и роли типографики — только из ДС. Движение — зарегистрированные `lines`, `fade`, `fade-image`, `rise` и `data-motion-intro`; новых движений нет.
- **PortalShot** (`src/components/portal/PortalShot.astro`) — один кадр продукта: `<picture>` с подлинным 390-px кадром ниже bp-md, рамка `border-default` + `radius-md`, подпись под кадром. Варианты `frame` (умолчание) и `strip` (однострочный макро). Кадр не растягивается шире документальной ширины (`--shot-native`, как `ShotItem.nativeWidth`). Компонент не кадрирует: кроп — граница DOM-узла на съёмке.
- Доступность: у каждого кадра полный alt по содержимому; заголовки модулей h2 со связью `aria-labelledby`; CTA — внешняя ссылка с видимым фокусом.


## Portal V2.1 · 31.10.2026

- PortalHome (`src/components/portal/PortalHome.astro`): dedicated FeaturedCase composition over accepted row-19 evidence; editorial progress 41/48, two-candidate comparison on desktop, real mobile review on phones. Semantic surface-portal-editorial, existing typography/spacing, parent stretched case link. No new interactions.
- PortalCase: cool neutral hero and commercial band; desktop single dominant workspace plus complete native DeltaRow inset. Mobile prioritises one workspace. Commerce centres complete cart-line parent and summary at native widths, with uniform native canvas fields. Verification adds space-8/space-12 above the unchanged interface.
- PortalCase V3 (02.11.2026): adds a diagnosis grid (archival frame │ Observed → Direction, MediaZoom links), an HTML architecture diagram (stages + `draw` connectors, three certainty bands; vertical on phones), the four-stage source-line plate, a specimen sheet (semantic swatches from `src/data/partner-portal-v3-tokens.json`, families as labelled rows, phone horizontal scrollers with `tabindex=0`) and a process list. Still only registered motion names (`rise`, `draw`, `fade`, `fade-image`, `lines`). `PortalShot` unchanged.
- PortalCase V3.1 (02.11.2026): architecture becomes a two-row grid with a merge bracket, a labelled catalog bypass and token chevrons (`space-2` box, `border-width` strokes), one left trunk with a branch on phones; phone cover uses `cover.brief`; process steps carry an `origin` pill; phone scrollers carry `portal-family__cue`, referenced by `aria-describedby`. No new tokens, components or motion names.


## Portal screenshot geometry correction · 31.10.2026

PortalShot uses intrinsic image height (width:100%, height:auto; picture:block), never a border-box aspect ratio plus contain. `native` preserves square UI edges without a second border or corner mask (Home comparison, decision and commercial line). `detail` adds space-4 inside surface-portal-native around the complete DeltaRow. `panel` frames full cart-bar inner content with space-4 on white; the page separator belongs to the excluded outer bar. Native rounded full-window frames retain the existing frame variant. Thin UI lines use lossless WebP for cart/fulfillment evidence.
## Agent Ops Portfolio V2 · 31.10.2026

**Premium V3 case-only extension · 02.11.2026.** `AgentCase` composes early role/outcome, source-labelled problem, branching operating model, offset investigation, complete financial checkpoint with outside-UI reading markers, policy lifecycle, quality/capability evidence and research→decision→validation rows. Same AgentShot/MetaList/MediaZoom/CaseNext and semantic roles; no new tokens. Native panel excerpts must record exact source bounds and link the unchanged full screenshot. Homepage stays unchanged. One desktop-only reading progression uses the existing motion lifecycle; no-JS/reduce/mobile expose complete static content. See the current case map and review package.

RU homepage correction: from bp-lg, the editorial column has a min-content minimum so Russian nonbreaking phrases preserve the existing space-12 gap to the screenshot. EN grid and typography stay unchanged.

Case-scoped `agent/AgentCase`, `AgentHome`, `AgentShot`: dedicated composition over genuine accepted product captures. The global case renderer and other themes stay unchanged. `AgentShot` uses a responsive picture, real native dimensions from `src/data/agent-ops-v2-media.json`, an existing MediaZoom target, separate caption and optional full-screen inspection link. No image cropping, perspective, UI overlays or independent content animation. `AgentCase`: complete approval task beside the hero thesis, facts, seven numbered editorial sections, historical context metrics, a six-step editorial operating flow, seven product screen types and a tested/accepted outcome. `AgentHome` pairs a modest editorial statement with the actual consequence scene. Existing semantic surface/space/typographic/focus roles only. Media fields: 24 CSS px of captured-product canvas around all isolated native panel crops; no second mobile frame, space-6 neutral field from bp-md; image-to-caption flow-pair; head-to-image flow-node; modules space-24/space-32. Native source corners remain intact. Both locales share structure/media assertions. Capture-only RU string completion is documented in the image provenance; product source is unchanged.
## Final quality · 03.11.2026

Navbar language items retain native listitem semantics; their existing language
label no longer overrides the li role with group. CaseNext light-surface metadata
uses text-subtle, with existing hover/pressed colors retained: text-link alone
failed contrast on the accepted Portal butter surface. PortalShot captions and
Portal line indices also use text-subtle for AA on surface-plate. No token values
or palette changes. Five Portal captions are shortened to the existing harmony
budget while preserving the source dates, amounts and procurement consequences.

`EditorialHeadingText` is the shared text-only version of AgentHeadingText's
accepted word-boundary helper. Agent keeps the compatibility wrapper. Learn's
completion-rule h3 and Vet's clinical h2 also use it: build-time nonbreaking-space
chains otherwise overflow 312/333 px tablet columns. Existing words, type roles
and sizes remain.

AgentShot uses one radius-media (16 px) clipping boundary on the image link,
around the existing captured canvas. No extra padding, border, image scaling or
inner UI mask. Full-source MediaZoom stays native. Pawly V2.1.2 media fields and
native product/device contours retain their documented exceptions.

MediaZoom and ProjectDialog share `src/scripts/dialog-focus.ts`: Tab and
Shift+Tab wrap between currently visible, enabled controls and scroll regions.
Native modal inertness, Escape and focus return remain. Both registrations use
AbortController and tear down before Astro swaps; closing a project dialog also
releases its scroll lock. No new visual component or motion primitive.
Tab traversal explicitly chooses the next/previous control, because WebKit's
platform policy may skip links and otherwise escape before the last DOM candidate.

## Learn V2 · 31.10.2026

`LearnCase` is a case-scoped editorial composition of MetaList, CaseScreen,
Diagram, TextLink and CaseNext. `LearnShot` supplies source-manifest-backed
desktop/mobile documentary crops to CaseScreen, with localized alt and a caption
outside the UI. Its optional home href replaces zoom without nesting links.
Native screenshot widths cap enlargement. Existing typography, surface, border,
space and flow roles only; registered lines/fade/rise/fade-image only. Keyboard
zoom, focus return and reduced-motion behaviour remain owned by shared components.
Map: screens/case-learn.md §V2. No new global variants or tokens.

V2.3 owner correction supersedes V2.1's universal extra white frame:
LearnShot presentation=canvas uses the existing CaseScreen appearance=edge for
Home, Reference, Player and Programme, without an extra outline, white field or
grey wrapper. The actual source canvas supplies its own fields. The Home blue
canvas is extended on all four sides during capture; UI size and position stay
unchanged. Default presentation=frame remains for the archive and isolated
details/results, with equal 16/24 px fields. Both variants and MediaZoom retain
the same 16 px outer radius. EN/RU DPR-2 sources, semantic boundaries and native
widths are recorded in the manifest; browser verification covers both variants.
# Agent Home cover V1 · 02.11.2026 · pending independent review

`AgentHome` now reads story → unchanged native consequences picture in DOM.
Home-only copy specifies the $120 late-delivery credit, agent limit and human
confirmation; the label discloses synthetic data. Mobile removes the enclosing
padding and repeated outer outcome, retaining the title and existing case CTA.
The scene uses the original accepted `approval-consequences-*`, not the older
transparent/recolored Home exports. At every width only outer canvas corners are
masked with radius-media; all product content and proportions remain intact.
From bp-md: space-6 field; from bp-xl: 2:5 story/scene, space-12 gap and
stage-inset horizontal padding. Existing semantic typography, surfaces and focus
only. AgentShot, global tokens, motion, other covers and case page are unchanged.
Evidence and trade-off: audit/agent-ops-home-cover-v1/v1/REPORT.md.

Agent V3.1 typography: `agent/AgentHeadingText` is a text-only helper using native word-break opportunities (`wbr` plus spaces), preventing build-time widow binding from joining long section-title phrases. No extra visual component or motion. Agent headings use normal word wrapping; below bp-md section headings interpolate at 8vw between the existing size-2xl and size-3xl bounds. Editorial currency grouping uses nonbreaking spaces; the large payout also uses nowrap. Shared tokens, middleware and other cases remain unchanged.

## Vet Clinic OS V2 · 1 November 2026

**Cover spacing · 2 November 2026, owner correction.** VetShot `appearance=cover` gives only the case cover a `radius-lg` clipping boundary and an explicit `space-6` white presentation field below the unchanged source image. This separates the prescription card from the lower edge and removes exposed square source corners. Default `native` appearance and full-source zoom remain unchanged; captions stay outside the frame. This requested cover treatment supersedes the historical no-mask rule for this variant only.

**V3 · 2 November 2026.** Case-only composition upgraded per `screens/case-vet-v3.md`: compact hero authorship; connected semantic HTML information model; actual Queue/Quick Trace; inspectable arithmetic; native ready/blocked publication family; owner desktop/phone and missing-dose state; source-linked process and bounded outcomes. VetShot reads V2 and additive V3 manifests, keeping native dimensions, full-source zoom and unaltered pixels. All existing semantic tokens, global motion, Home, CaseNext and neighbouring cases remain intact. New copy lives in vet-v3 EN/RU. No new shared component or token.

V2.1 accepted refinements: VetShot supports an optional localized `captionDesktop`, switched at the same bp-lg as its native source. Inspection actions use text-subtle, a plus cue and underline on hover/focus/press; content-width links retain 48px hit height and global focus rings. Outcome uses heading-3xl and natural wrapping. V2.2 changes only the desktop hero: a contiguous lossless Visit Record crop retains clinic/patient context, status, navigation, three clinical fields and the complete prescription card, with a 992px desktop ceiling from existing tokens and an independent full-record target. No Private Note panel in the hero. No global token, CaseScreen, MediaZoom or Home change. See `screens/case-vet-v2.md` and `../audit/vet-portfolio-case-v2/v2.2/REPORT.md`.

Case-scoped `vet/VetCase`, `VetShot`, `VetHome` compose MetaList, CaseScreen/MediaZoom, TextLink and CaseNext over source-manifest-backed native product captures. Map: `screens/case-vet-v2.md`. VetShot uses natural dimensions, a documentary CSS-width ceiling, genuine mobile sources and separate complete-screen links for details. No CSS cropping, additional image masks, fabricated UI or new global tokens. VetCase uses a single Visit Record cover, an editorial three-role flow, sourced calculation, invoice/publication/owner outputs, critical states and an honest implementation outcome. VetHome replaces only the Vet preview. Existing typography, semantic surfaces, focus and spacing; registered motion attributes only. Localized alt, section headings and structural/media parity assertion. All captions sit outside screenshots.

## Stage 4.2 · A+ native shell

Portfolio layout uses the existing NK mark, skip link, Onest and canonical metadata. Navigation is inline at narrow widths. The flagship entry places title and task before evidence. Supporting work uses divided rows. PortfolioCaseHeader and PortfolioContext group title, prose and semantic role/context. Comparison places two options on the same axis. PortfolioMedia keeps the native ratio, offers a keyboard-operable full-size dialog and exposes a readable fallback. PortfolioPlayer uses a poster, manual start, native controls and offscreen pause. Existing Footer and TextLink remain shared. See [contracts](../audit/stage-4-2-portfolio-shell/DESIGN-SYSTEM.md).

Stage 4.2.3 · PortfolioMedia can place a source label immediately before the image. Partner Portal review media resolves by locale, with native narrow stills and the full desktop original in the dialog. PortfolioPlayer puts its manual action below the poster and caption. On narrow screens the player offers an additional fullscreen control where the browser supports it.

Stage 5 · The private flagship reuses PortfolioCaseHeader, PortfolioContext, PortfolioMedia and PortfolioPlayer. PortfolioContext offers compact inline fact pairs on narrow screens. PortfolioPlayer can put an explicit source label above the poster. V02 spans the evidence lane while V01 and V03 stay within the reader measure.

Stage 5.1 · PortfolioMedia can separate the inline source crop from the full native viewer image. Width and height follow the image in each context. PortfolioPlayer can reference the chapter’s visible text alternative using `descriptionId`. Both options are opt-in. The Partner Portal owns the editorial spacing and comparison emphasis.

### Stage 5.2 · responsive PortfolioMedia

The existing picture may select its native detail through the medium or large DS breakpoint. The default stays medium. The large breakpoint is used for the procurement Details and desktop row detail at tablet widths. Viewer originals remain separate from inline crops.

Set `viewer={false}` to omit the full-size link and dialog, and `nativeSize` to cap the inline frame at the selected source's pixel width.

Stage 10.4.1 · PortfolioPlayer moves its start action into a bar directly under the poster, inside the frame, so the poster stays fully visible. The action is a 44px-high pill with the play glyph, label and duration, reachable by keyboard. A pointer click on the poster also starts playback. After start the bar hides and native controls take over. Partner Portal can show an owner-only three-generation comparison through PortfolioMedia; the public build omits it. See `../audit/stage-10-4-1-targeted-closure/REPORT.md`.

Stage 10.4.3 · PortfolioPlayer uses the same native button for pointer activation on the poster and keyboard activation in the bar. A load failure restores the bar with a localized retry action and announces the error. The loading status and alert stay in the document during retry. The alert clears when playback begins, then the native controls take over. Focus follows these transitions while it stays with the player.

### Stage 11.3 · Home Creative work

После продуктовых кейсов добавлена композиция `PortfolioCreativeWork` с общими ролями A+ и существующей механикой `PortfolioPlayer`. Компактная подача плеера держит адаптивное превью, отдельную кнопку запуска, подпись и прямую ссылку. Группа Creative work ставит на паузу соседний клип при запуске и повторном воспроизведении. Карточка без собственного клика. При reduced motion дополнительного движения нет.

Stage 11.4. Мобильное превью с исходной пропорцией ограничено по ширине. Явный запуск раскрывает видео с нативными контролами. Выбранный при запуске источник сохраняется при смене ширины. Возврат к превью освобождает источник, восстанавливает фокус и позволяет в следующий раз выбрать запись для текущей ширины.

Stage 11.6 · Creative work uses an opt-in PortfolioPlayer dialog with its source ratio, native controls, Escape, Close and focus return. The preview itself activates the single named launch button. The EN/RU button displays the duration for the file selected by the viewport. Partner Portal reuses PortfolioMedia with lazy, proportionate, non-interactive frames for the two masked 2024 images in its context. The former private three-generation viewer remains documented in the prior review package.

Stage 13.1-L.1 · PortfolioMedia uses `nativeSize` with `pixelRatio={1}` for new evidence captured at CSS scale. The default 2× calculation remains applicable to the Stage 10 stills. Native narrow sources retain their own proportions.

Stage 14.1 · PortfolioContext `role` is the case role line (Role · Scope · Year · Team): two columns from `bp-md`, four from `bp-lg`, inline pairs below `bp-md` together with `compact`. Agent Ops and Learn reuse it in Stage 14.3. PortfolioMedia accepts no `label` where the source label and alt already name the frame; the figcaption is then omitted (case covers). **PortfolioStockSchema** — a redrawn schema of the five Partner Portal stock layouts, captioned «Schema» and never presented as an original mockup. Drawings are decorative (`aria-hidden`), each variant is named in text; field, hairline and radius follow PortfolioMedia (`--portfolio-field`, `--border-default`, `--portfolio-media-radius`), accents use `--border-strong`. Two columns on narrow screens, three from `bp-md`, five from `bp-lg`. No motion.

Stage 14.2 · **PortfolioLearnSchema** — how TRASSIR Learn fits together: guide library ↔ programs → final assessment → completion document, with what a guest, a signed-in user and a verified partner get in each part. Redrawn from the Learn access rules and captioned «Schema». Each part is a list item with a `dl` of the three levels; an unavailable cell shows a decorative dash plus visually hidden text. A bar at the start of each level row repeats the state (full `--border-strong`, half, or `--border-default` only), and the text carries the meaning on its own. Field, hairline and radius follow PortfolioStockSchema. One column on narrow screens, two from `bp-md`, four from `bp-lg`, where rows align through `subgrid` and decorative arrows stand in the gaps. No motion. PortfolioLearn's before/after comparison is open now, with an `h3` that names what is compared (no `<details>`).

Stage 14.3 · **PortfolioCaseNext** — the one ending of every case (B6, V12): «Next case» in `ds-body-sm` muted above the next case title as an accent link with a right arrow; a hairline above, `--portfolio-section` before it. Stage 14.5 (P2-7): the «Contact» link on the right is removed — the contact block follows directly below, so it only repeated it. The circle is Partner Portal → Agent Ops → Learn → Partner Portal. Agent Ops and Learn now carry the role line too: `PortfolioContext role compact` (Role · Scope · Year · Team; Agent Ops has no Team field — no confirmed fact). Home: from `bp-md` the Agent Ops and Learn covers show a 7:3 window of the 2× still (`case-card__cover--crop`, CSS custom properties, no new tokens); Creative work posters sit at `min(60%, --space-48)` on the field from `bp-lg`, titles `ds-heading-xl`. No motion.

Stage 14.5 · PortfolioMedia: the «View larger» viewer link stays at the right end of the caption even when it wraps below a long caption (`margin-inline-start: auto`), and has no ↗ arrow — the site keeps that arrow for links that leave it. PortfolioCaseHeader in Learn takes the product name as its H1 like the other two cases (no question as the title, no label above it).
