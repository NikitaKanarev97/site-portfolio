# Stage 11.3 · About, редактура

Текст обеих локалей сверялся по рабочим страницам. У Portal изменились характеристики, остатки и выбор количества в одной строке в переработке 2026 года. Это подтверждает раздел Catalog обеих локалей. Связь с Webflow основана на разрешении Stage 11.2. Утверждение о совместной работе с инженерами, новые сроки и метрики не добавлялись. Рассказ об ИИ сокращён до конкретного применения и проверки.

| Видимый main | Слова до → после | 1440×900, высота страницы до → после | 390×844 | 360×800 |
|---|---:|---:|---:|---:|
| EN | 582 → 207 | 3146 → 2195 px | 4445 → 2470 px | 4634 → 2470 px |
| RU | 442 → 121 | 3011 → 1935 px | 4403 → 2185 px | 4731 → 2261 px |

Слова посчитаны в main по буквенным и числовым группам с учётом внутренних дефисов и апострофов. Высота — document scrollHeight.

## EN

### Meta description

**До**

> How I work inside constraints I did not set, what I do with the parts that did not work, and where AI sits in the process. Work authorization in full.

**После**

> How I design working interfaces for product teams, from equipment procurement to technical training.

### Вступление

**До**

> I reformulate the task before I design it. Most of the briefs I’ve worked from described a solution someone had already chosen — the useful work started when we went back to what the actual problem was.

**После**

> I’m a product designer. I design tools people use at work, from choosing equipment and preparing orders to finding technical instructions on site.

### Оглавление

**До**

> Constraints
> ⁠
> Hiring
> ⁠
> Evidence
> ⁠
> AI in practice
> ⁠

**После**

> Constraints
> ⁠
> Hiring
> ⁠
> Design to code
> ⁠
> AI in practice
> ⁠

### Продуктовый пример

**До**

> Working with constraints
> Most of my work happens inside limits I did not set: a system of record the business runs on, a pricing model that lives in contracts rather than in the product, an agreement between departments that predates the brief. I start by finding out what the limit is holding up, because a constraint that has survived that long is usually load-bearing. On the partner portal the legacy system could not be touched, so the question changed from what the new portal should look like to what the new surface could own that the old one did not. The answer — the specification line and where it came from — came out of the constraint.

**После**

> Working with constraints
> I start with the task and the system it depends on. For the Partner Portal rework, I put key specs, stock levels and quantity controls in the same row so buyers can compare equipment and prepare an order in one place.
> See the Partner Portal catalog
> ⁠

### Реализация

**До**

> What I can stand behind
> I document decisions I would revisit and what I learned from them. At DSSL I finished six screens before checking their structure against comparable products. A structural finding costs a paragraph before the screen exists and a rebuild afterwards. Two defects found later were also diagnosed incorrectly the first time; fixing either diagnosis would have fixed nothing.
> Most of what I have shipped is under NDA, and some of it has no baseline to measure against: its metrics were a plan for measurement, not a claim of results. I do not publish numbers I cannot stand behind or let a plan pass for an outcome. I publish the compromise instead — what the design achieved, what it cost, who now does more work, and what would have to change to remove that cost.
> The same standard applies to what I hand over. I carry design decisions through to a working build — tokens, components in code, a deployed URL, a QA pass against the running screen — because a decision that stops at a handoff file has not been tested yet. My implementation scope is frontend and integration with an existing API.

**После**

> From design to code
> I build interactive prototypes to check the workflow and the components in a browser. I also design and build sites in Webflow.

### ИИ

**До**

> Where AI sits in how I work
> I use AI at every stage of a project rather than at one step of it — from the first interview and the brief, through research, personas and scenarios, the PRD, the information architecture and the design system, into code, testing and deploy. Several models and tools, picked per step, not one assistant for everything.
> In my process, it earns its place through volume and first drafts: reading more comparable products than I can cover by hand, restating a requirement until the weak version becomes visible, walking a finished flow and reporting where it breaks. That last pass has repeatedly found defects on screens I had already called done.
> AI can surface options and failure points; it does not choose the object the system is built around, decide which constraint to accept, or turn an assumption into a user finding. Those decisions — and the trade-off I publish — remain mine.

**После**

> AI in practice
> I use AI to review comparable products and spot failure points in a flow. I verify those findings against the working interface.

### Строка над контактами

**До**

> If this is the kind of thinking you want on your team — or if the answer above still leaves a question.

**После**

> I’m interested in joining a product team.

## RU

### Meta description

**До**

> Как я работаю внутри заданных ограничений, что делаю с неудачными решениями и где в процессе находится ИИ.

**После**

> Как я проектирую рабочие интерфейсы в продуктовых командах, от закупки оборудования до технического обучения.

### Вступление

**До**

> Я переформулирую задачу до того, как начинаю проектировать. Большинство брифов, с которыми я работал, описывали уже выбранное кем-то решение. Полезная работа начиналась, когда мы возвращались к реальной проблеме.

**После**

> Я продуктовый дизайнер. Проектирую интерфейсы для выбора оборудования, подготовки заказов и поиска технических инструкций на объекте.

### Оглавление

**До**

> Ограничения
> ⁠
> Доказательства
> ⁠
> ИИ в работе
> ⁠

**После**

> Ограничения
> ⁠
> Дизайн и код
> ⁠
> ИИ в работе
> ⁠

### Продуктовый пример

**До**

> Работа с ограничениями
> Большая часть моей работы проходит внутри ограничений, которые задавал не я: система учёта, на которой держится бизнес; модель ценообразования, живущая в договорах, а не в продукте; договорённость между отделами, появившаяся раньше брифа. Сначала я выясняю, что именно удерживает ограничение: если оно прожило так долго, обычно оно несёт нагрузку. В партнёрском портале легаси-систему нельзя было трогать, поэтому вопрос изменился с «как должен выглядеть новый портал» на «за что может отвечать новая поверхность, чего не умеет старая». Ответ — строка спецификации и её происхождение — вырос из самого ограничения.

**После**

> Работа с ограничениями
> Начинаю с задачи и системы, в которой её решают. В переработанной версии Partner Portal я собрал характеристики, остатки и выбор количества в одной строке, чтобы закупщик мог сравнить оборудование и подготовить заказ в каталоге.
> Посмотреть каталог Partner Portal
> ⁠

### Реализация

**До**

> За что я готов отвечать
> Я разбираю решения, которые стоило бы пересмотреть, и отмечаю, чему они меня научили. В DSSL я закончил шесть экранов до того, как сверил их структуру с похожими продуктами. Структурная находка стоит одного абзаца до появления экрана и полной пересборки после. Ещё два дефекта позже я сначала диагностировал неверно; исправление любой из этих диагностик не исправило бы саму проблему.
> Большая часть выпущенных мной продуктов защищена NDA, а у некоторых не было исходной точки для сравнения: метрики были планом измерения, а не заявлением о результате. Я не публикую числа, за которые не могу отвечать, и не выдаю план за итог. Вместо этого показываю компромисс: чего достиг дизайн, чего это стоило, у кого прибавилось работы и что должно измениться, чтобы убрать эту цену.
> Тот же принцип касается того, что я отдаю. Я довожу дизайн-решения до работающей сборки: токены, компоненты в коде, задеплоенный адрес, проверка по живому экрану — потому что решение, остановившееся на файле для передачи в разработку, ещё не проверено. Моя область реализации — фронтенд и интеграция с существующим API.

**После**

> От дизайна к коду
> Собираю интерактивные прототипы, чтобы проверять сценарии и компоненты в браузере. Также проектирую и собираю сайты в Webflow.

### ИИ

**До**

> Где в моём процессе находится ИИ
> Я использую ИИ не на одном этапе, а на протяжении всего проекта: от первого интервью и брифа через исследование, персоны и сценарии, PRD, информационную архитектуру и дизайн-систему — до кода, тестирования и деплоя. Несколько моделей и инструментов под разные задачи, а не один помощник для всего.
> В моём процессе он оправдывает себя объёмом и первыми версиями: помогает разобрать больше сопоставимых продуктов, чем я успею вручную; переформулировать требование, пока не станет видна его слабая версия; пройти готовый сценарий и показать, где он ломается. Такая последняя проверка не раз находила дефекты на экранах, которые я уже считал готовыми.
> ИИ может показать варианты и точки отказа, но не выбирает объект, вокруг которого строится система, не решает, какое ограничение принять, и не превращает предположение в пользовательскую находку. Эти решения — и опубликованный компромисс — остаются моими.

**После**

> ИИ в работе
> Использую ИИ, чтобы разбирать похожие продукты и находить места, где может прерваться сценарий. Проверяю находки в работающем интерфейсе.

### Строка над контактами

**До**

> Если именно такой подход нужен вашей команде — или после текста выше всё ещё остался вопрос.

**После**

> Хочу работать в продуктовой команде.

## Сохранено

H1, порядок глав, существующий портрет и исходные WebP, тезис рядом с портретом, CV, набор контактов и Work authorization. Публичная английская версия сохраняет существующий раздел Work authorization. Локализация RU и дальше его не содержит, согласно действовавшей версии. Фактическая актуальность условий найма и CV остаётся на владельце.
