import type { Locale } from './routes';

// Russian text binds short words to the next one with U+00A0; article codes are kept whole by src/middleware.ts.
export function partnerPortalFlagship(locale: Locale) {
  const t = (en: string, ru: string) => locale === 'ru' ? ru : en;
  return {
    premise: t(
      'Equipment buyers need to compare models, check stock and turn a list of parts into an order.',
      'Закупщики оборудования сравнивают модели, проверяют остатки и собирают заказ по списку позиций.',
    ),
    facts: [
      { term: t('My role', 'Моя роль'), value: t('Product Designer at DSSL', 'Продуктовый дизайнер в DSSL') },
      { term: t('Team', 'Команда'), value: t('Product designer, frontend and backend developers', 'Продуктовый дизайнер, фронтенд- и бэкенд-разработчики') },
      { term: t('Commercial redesign', 'Коммерческий редизайн'), value: t('2024–2025 · Shipped', '2024–2025 · В проде') },
    ],
    source: t('2026 rework · synthetic data', 'Переработка 2026 · синтетические данные'),
    stages: [
      {
        id: 'before',
        step: t('1 · The portal before me · 2024', '1 · Кабинет до меня · 2024'),
        title: t('What slowed buyers down', 'Что мешало закупке'),
        text: t(
          'In my 2024 review, I found that buyers had to identify equipment by text and scan a separate column for each warehouse. The product names and warehouse columns gave buyers separate places to look for one purchasing decision.',
          'В разборе 2024 года я заметил, что товары приходилось различать по тексту, а остатки искать в отдельных колонках складов. Информация о товаре и его наличии была разбросана по таблице.',
        ),
      },
      {
        id: 'process',
        step: t('2 · Commercial redesign · in production since 2025', '2 · Коммерческий редизайн · в проде с 2025'),
        title: t('How I redesigned it', 'Как я делал редизайн'),
        text: t(
          'I designed most of the dealer portal. I worked through wireframes and alternatives with the frontend and backend developers. Existing functions had to stay, and every change had to be argued and agreed. Order tracking gained named steps. Comparing technical characteristics still meant opening individual product pages.',
          'Я спроектировал большую часть дилерского кабинета. С фронтенд- и бэкенд-разработчиками мы обсуждали черновые схемы и варианты интерфейса. Действующие функции нужно было сохранить, а каждое изменение обосновать и согласовать. У этапов заказа появились названия. Для сравнения характеристик всё ещё приходилось открывать карточки.',
        ),
        // C04: two documented decisions. Sources: Figma СХЕМЫ 9390:32888 (F-S1, purchase rules are DSSL business rules),
        // АРХИВ 9716:55239 (F-C3, five stock layouts). Why one stock column shipped is not documented, so it is not claimed.
        decisions: [
          {
            term: t('The row action follows the purchase rule', 'Действие в строке следует правилу покупки'),
            value: t(
              'Before, every row started with the same quantity stepper. Contract-only, project and out-of-stock items looked alike. I made the row action follow DSSL’s purchase rules: Add to cart, Request, Contract or Notify me. A buyer sees what can be done with an item from the catalog.',
              'Раньше каждая строка начиналась с одинакового счётчика количества, и товары по договору, проектные и закончившиеся выглядели одинаково. Я связал кнопку строки с правилами покупки DSSL: «В корзину», «Запрос», «Договор» или «Уведомить». Закупщик видит, что можно сделать с товаром, ещё в каталоге.',
            ),
          },
          {
            term: t('Five ways to show stock', 'Пять способов показать остатки'),
            value: t(
              'The old table had a column for each of five warehouses. I compared five layouts: warehouse columns with scrolling, the main warehouse plus regional ones, and a single column with details in a side panel or popover. The shipped version has one Available column and a separate warehouse setting. In 2026 I put the warehouse back into the row: “24 pcs · Central DC”.',
              'В старой таблице у каждого из пяти складов была своя колонка. Я сравнил пять вариантов: колонки складов с прокруткой, основной склад и региональные, одну колонку с деталями в боковой панели или всплывающем окне. В прод ушли одна колонка «Доступно» и отдельная настройка складов. В 2026 году я вернул склад в строку: «24 шт. · РЦ Москва».',
            ),
          },
        ],
      },
    ],
    // Stage 10.4.1 (B02 addendum): three generations side by side. Rendered only when the owner-review frames
    // exist (STAGE10_OWNER_REVIEW=1); the public build keeps stages 1–2 as text. Sources: pages-default (2024 originals),
    // Figma DSSL-b2b-V2 production pages (owner confirmed 03.12.2026 that this design shipped), 2026 rework 9d031b4e.
    generations: {
      title: t('Three generations of the same task', 'Три поколения одной задачи'),
      text: t(
        'The same two buying tasks in the original portal, in my shipped redesign and in the 2026 rework.',
        'Две одинаковые задачи закупщика: в исходном кабинете, в моём редизайне, который ушёл в прод, и в переработке 2026 года.',
      ),
      eras: [t('2024 · before me', '2024 · до меня'), t('2025 · my redesign, shipped', '2025 · мой редизайн, в проде'), t('2026 · rework, synthetic data', '2026 · переработка, синтетика')],
      rows: [
        {
          id: 'row',
          title: t('A catalog row: from warehouse columns to a buying decision', 'Строка каталога: от колонок складов к решению о покупке'),
          images: ['history-l1-catalog', 'history-l2-catalog', 'cover'],
          notes: [
            t('Every row starts with a quantity stepper. No photos. Stock is spread over five warehouse columns.', 'Каждая строка начинается со счётчика количества. Фото нет. Остатки разнесены по пяти колонкам складов.'),
            t('The row action follows the purchase rule: Add to cart, Request, Contract or Notify me. One Available column with a warehouse setting. Tags mark project, promo and new items; a sold-out item offers alternatives.', 'Действие строки следует правилу покупки: «В корзину», «Запрос», «Договор» или «Уведомить». Одна колонка «Доступно» и настройка складов. Теги отмечают проектные, акционные и новые товары, у закончившегося есть аналоги.'),
            t('The specs that differ sit in the row, the warehouse sits next to the stock, and quantity stays next to Add to cart.', 'Отличающиеся характеристики стоят в строке, склад — рядом с остатком, количество — рядом с «В корзину».'),
          ],
          alts: [
            t('Original catalog list: a quantity stepper first, section, name, prices and five warehouse stock columns, no product photos.', 'Исходный каталог списком: счётчик количества первым, раздел, название, цены и пять колонок остатков по складам, без фото.'),
            t('Shipped catalog design: row buttons Add to cart, Request, Contract and Notify me, product photos, status tags, one Available column, and alternatives under a sold-out item.', 'Вышедший дизайн каталога: кнопки строк «В корзину», «Запрос», «Договор», «Уведомить», фото, теги статуса, одна колонка «Доступно» и аналоги под закончившимся товаром.'),
            t('2026 catalog: camera rows with resolution, lens and protection class, stock with its warehouse, and a quantity stepper next to Add to cart.', 'Каталог 2026 года: строки камер с разрешением, объективом и классом защиты, остаток со складом и счётчик рядом с «В корзину».'),
          ],
        },
        {
          id: 'replace',
          title: t('Replacing an item: from one AI hint to the buyer’s choice', 'Замена позиции: от одной подсказки ИИ к выбору закупщика'),
          images: ['history-l1-cart', 'history-l2-cart', 'resolution'],
          notes: [
            t('The cart offers one “best alternative” from an AI assistant that “is still learning and may make mistakes”, with a Replace button.', 'Корзина предлагает одну «лучшую альтернативу» от ИИ-помощника, который «пока только учится и может допускать ошибки», и кнопку «Заменить».'),
            t('Several alternatives, each with its reason (better resolution, better sensitivity). A compatibility warning about the cabinet. Equipment and software are split into separate tabs, and a removed line can be restored.', 'Несколько аналогов, у каждого своя причина: «Лучше разрешение», «Лучше чувствительность». Предупреждение о совместимости со шкафом. Оборудование и ПО разнесены по вкладкам, удалённую строку можно восстановить.'),
            t('Candidates for a specification line are compared on the attribute that differs. The buyer selects one and confirms with Apply.', 'Кандидаты для строки спецификации сравниваются по отличающемуся признаку. Закупщик выбирает модель и подтверждает «Применить».'),
          ],
          alts: [
            t('Original cart: items with a “best alternative” hint, an AI assistant disclaimer and a Replace button.', 'Исходная корзина: позиции с подсказкой «Лучшая альтернатива», оговоркой ИИ-помощника и кнопкой «Заменить».'),
            t('Shipped cart design: Equipment and software tabs, a restorable removed line, alternatives with reasons and Replace buttons, and a cabinet compatibility warning.', 'Вышедший дизайн корзины: вкладки оборудования и ПО, удалённая строка с «Восстановить», аналоги с причиной и кнопкой «Заменить», предупреждение о совместимости со шкафом.'),
            t('2026 specification review: two recorders for line 19, KX-7608NXI-K2 with object detection selected and Apply to line 19 enabled.', 'Проверка спецификации 2026 года: два регистратора для строки 19, выбран KX-7608NXI-K2 с распознаванием, «Применить к строке 19» активно.'),
          ],
        },
      ],
      source: t('2024 frames: original Russian interface, captured Nov 1, 2024. 2025: production design in Figma (DSSL-b2b-V2). 2026: the rework on synthetic data.', '2024 — кадры исходного кабинета от 01.11.2024. 2025 — production-дизайн в Figma (DSSL-b2b-V2). 2026 — переработка на синтетических данных.'),
    },
    ownerReview: t('Local owner review only · not cleared for publication', 'Только локальный просмотр владельца · публикация не разрешена'),
    reworkStep: t('3 · 2026 rework · synthetic data', '3 · Переработка 2026 · синтетические данные'),
    rework: t("How I’d push it today", 'Как я развил бы решение сегодня'),
    catalog: {
      title: t('Compare and buy from the catalog row', 'Сравнить и выбрать товар в строке каталога'),
      text: t(
        'In the 2025 catalog, a row showed the name, code, prices and stock, but no specs. In 2026 I put resolution, lens type, stock and quantity in the same row. The 4 MP filter narrows eight cameras to five. The buyer adds two units from the row and sees an immediate confirmation, with the quantity still visible.',
        'В каталоге 2025 года строка показывала название, код, цены и остаток, но не характеристики. В 2026 году я собрал разрешение, тип объектива, остаток и количество в одной строке. Фильтр «4 Мп» оставляет пять камер из восьми. Закупщик добавляет две единицы из строки и тут же видит подтверждение и добавленное количество.',
      ),
      label: t('Catalog interaction', 'Работа с каталогом'),
      caption: t('Starts on all eight cameras: filter by 4 MP, set two units and add them from the row.', 'Начало — все восемь камер. Фильтр «4 Мп», две единицы и добавление прямо из строки.'),
    },
    decision: {
      title: t('Let the buyer confirm the replacement', 'Закупщик подтверждает замену'),
      text: t(
        'Two recorders fit line 19 of the specification. Both have eight channels and PoE, but only one detects objects. I kept the original request and its two-unit quantity visible while the buyer checks which recorder will replace it.',
        'Строке 19 спецификации соответствуют два регистратора. У обоих восемь каналов и PoE, но только один распознаёт объекты. Я оставил исходный запрос и количество — две единицы — рядом со сравнением моделей.',
      ),
      chosen: t('My choice for 2026', 'Мой выбор в 2026 году'),
      options: [
        { term: t('Apply on selection', 'Применить при выборе'), value: t('One action. Choosing a model immediately replaces the original line.', 'Одно действие. Выбор модели сразу заменяет исходную позицию.') },
        { term: t('Select, then Apply', 'Выбрать и нажать «Применить»'), value: t('One extra click gives the buyer a chance to check the model before replacing the line.', 'Ещё одно нажатие даёт закупщику время сверить модель перед заменой.') },
      ],
      label: t('Specification resolution', 'Замена в спецификации'),
      caption: t('On the poster, KX-7608NXI-K2 is selected and Apply is enabled; line 19 still shows two units. The recording goes from the review table to the cart with all four lines.', 'На постере выбран KX-7608NXI-K2 и активно «Применить», в строке 19 по-прежнему две единицы. Запись идёт от таблицы проверки до корзины со всеми четырьмя строками.'),
      sequence: [
        { term: t('Parse', 'Разбор'), value: t('The file has four lines. Three match exactly and line 19 needs review.', 'В файле четыре строки. Три совпали точно, строку 19 нужно проверить.') },
        { term: t('Confirm', 'Подтверждение'), value: t('The buyer selects the recorder with object detection and clicks Apply. The receipt confirms all four lines.', 'Закупщик выбирает регистратор с распознаванием и нажимает «Применить». Сводка подтверждает все четыре строки.') },
        { term: t('Review the Cart', 'Проверка корзины'), value: t('The Cart receives four lines, including two units of the selected recorder.', 'В корзину переходят четыре позиции, в том числе две единицы выбранного регистратора.') },
      ],
    },
    purchase: {
      title: t('The quote carries into the cart', 'Расчёт цены сохраняется в корзине'),
      text: t(
        'In a separate example, the buyer opens a camera from the filtered catalog and changes the quantity from one to three. The quote updates to $447.00 excluding tax. After adding the camera, the Cart shows the same three units and line total.',
        'В отдельном примере закупщик открывает камеру из отфильтрованного каталога и меняет количество с одной единицы до трёх. Цена обновляется: 38 700 ₽ без НДС, 7 740 ₽ НДС, 46 440 ₽ всего. В корзине сохраняются и три единицы, и расчёт.',
      ),
      label: t('Product Details and Cart', 'Карточка товара и корзина'),
      caption: t('Three units on Product Details, then the same quantity and total in the cart.', 'Три единицы в карточке товара, затем то же количество и сумма в корзине.'),
    },
    system: {
      title: t('One buying row across widths', 'Одна строка каталога на любой ширине'),
      text: t(
        'Columns on a wide screen. Stock sits below specs in the narrow row. Quantity and Add to cart stay together.',
        'На широком экране — колонки. В узкой строке наличие под характеристиками. Счётчик и «В корзину» остаются рядом.',
      ),
      wide: t('Desktop row', 'На большом экране'),
      narrow: t('Narrow row', 'На узком экране'),
      wideCaption: t('Specifications, price, stock, quantity and the action in one row.', 'Характеристики, цена, остаток, количество и действие в одной строке.'),
      wideAlt: t('Desktop catalog row with specifications, price and stock in columns, then the quantity stepper next to Add to cart.', 'Строка каталога на широком экране: характеристики, цена и остаток по колонкам, затем счётчик рядом с кнопкой «В корзину».'),
      narrowAlt: t('The same camera shows its specifications, then availability and the quantity and Add to cart controls.', 'У той же камеры сначала идут характеристики, затем наличие, счётчик количества и кнопка «В корзину».'),
    },
    outcome: {
      title: t('Outcome and limits', 'Итог и границы проверки'),
      text: t(
        'The commercial redesign shipped in 2025. I verified the three 2026 buying flows in a browser with synthetic data. Buying time and conversion were unmeasured.',
        'Коммерческий редизайн вышел в 2025 году. Три сценария 2026 года я проверил в браузере на синтетических данных. Время закупки и конверсию не измерял.',
      ),
    },
    next: t('Next case', 'Следующий кейс'),
    contact: t('Contact', 'Контакты'),
  };
}
