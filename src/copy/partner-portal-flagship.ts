import type { Locale } from './routes';

// Russian text binds short words to the next one with U+00A0; article codes are kept whole by src/middleware.ts.
export function partnerPortalFlagship(locale: Locale) {
  const t = (en: string, ru: string) => locale === 'ru' ? ru : en;
  return {
    summary: [
      t(
        'The department director commissioned the redesign through my manager. Buyers struggled to scan equipment and stock in a catalog that scrolled sideways, and the home page was hard to navigate.',
        'Директор отдела поручил редизайн через моего менеджера. В каталоге было сложно быстро найти нужное оборудование и проверить остатки. Таблица прокручивалась по горизонтали, а на главной было трудно ориентироваться.',
      ),
      t(
        'I designed most of the dealer portal, drawing on buyer conversations, user testing, surveys, feedback forms, competitor analysis and input from colleagues. After launch, feedback pointed to easier product selection and ordering.',
        'Я спроектировал бо́льшую часть дилерского кабинета. Опирался на разговоры с закупщиками, пользовательские тесты, опросы, формы обратной связи, анализ конкурентов и отзывы коллег. После запуска в отзывах отмечали, что выбирать товары и оформлять заказ стало проще.',
      ),
    ],
    facts: [
      { term: t('My role', 'Моя роль'), value: t('Product Designer at DSSL', 'Продуктовый дизайнер в DSSL') },
      { term: t('Worked with', 'С кем работал'), value: t('Manager and developers, mainly frontend', 'Менеджер и разработчики, в основном фронтенд') },
      { term: t('Commercial redesign', 'Коммерческий редизайн'), value: t('2024–2025 · Shipped', '2024–2025 · В проде') },
    ],
    source: t('2026 rework · synthetic data', 'Переработка 2026 · синтетические данные'),
    stages: [
      {
        id: 'before',
        step: t('1 · The portal before me · 2024', '1 · Кабинет до меня · 2024'),
        title: t('What slowed buyers down', 'Что мешало закупке'),
        text: t(
          'In the 2024 catalog, buyers identified equipment by name and checked a separate stock column for each warehouse.',
          'В каталоге 2024 года закупщики различали товары по названиям, а остатки искали в отдельной колонке каждого склада.',
        ),
      },
      {
        id: 'process',
        step: t('2 · Commercial redesign · in production since 2025', '2 · Коммерческий редизайн · в проде с 2025'),
        title: t('How I redesigned it', 'Как я делал редизайн'),
        text: t(
          'I reviewed wireframes with my manager and frontend developers, and we shipped the agreed flow for unavailable items, where buyers confirmed any replacement. Existing functionality had to stay in place, and any changes required agreement. Order tracking gained named steps. Comparing technical specs still meant opening individual product pages.',
          'Я обсудил каркасы интерфейса с менеджером и фронтенд-разработчиками, и в прод ушёл согласованный сценарий, в котором закупщик сам подтверждал замену недоступного товара. Действующие функции нужно было сохранить, а изменения согласовывать. У этапов заказа появились названия. Для сравнения характеристик всё ещё приходилось открывать карточки товаров.',
        ),
        // C04: two documented decisions. Sources: Figma СХЕМЫ 9390:32888 (F-S1, purchase rules are DSSL business rules),
        // АРХИВ 9716:55239 (F-C3, five stock layouts). The stock layout rationale comes from the owner's Stage B statement.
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
              'The old table had a column for each of five warehouses. I compared five layouts: warehouse columns with scrolling, the main warehouse plus regional ones, and a single column with details in a side panel or popover. The shipped version used one Available column for quick stock checks and a separate setting for warehouse detail. In 2026 I put the warehouse back into the row: “24 pcs · Central DC”.',
              'В старой таблице у каждого из пяти складов была своя колонка. Я сравнил пять вариантов: колонки складов с прокруткой, основной склад и региональные, одну колонку с деталями в боковой панели или всплывающем окне. В проде для быстрой проверки остатков служила одна колонка «Доступно», а для детализации — отдельная настройка складов. В 2026 году я вернул склад в строку: «24 шт. · РЦ Москва».',
            ),
          },
        ],
      },
    ],
    commercialEvidence: t(
      'The commercial redesign was in production by 2025. The archival images on this page show the previous portal.',
      'К 2025 году коммерческий редизайн работал в проде. Архивные кадры на этой странице показывают прежний кабинет.',
    ),
    inherited: {
      title: t('The original cart', 'Исходная корзина'),
      catalog: {
        label: t('Original catalog, 2024', 'Исходный каталог, 2024'),
        caption: t('Quantity comes first, with a stock column for each warehouse. Warehouse names and counts are masked.',
          'Сначала счётчик количества, затем отдельная колонка остатков на каждый склад. Названия складов и остатки скрыты.'),
        alt: t('A dense catalog table with quantity controls, product names and five warehouse columns. Warehouse names and counts are masked.',
          'Плотная таблица каталога со счётчиками, названиями товаров и пятью колонками складов. Названия складов и остатки скрыты.'),
      },
      cart: {
        label: t('Original cart · 2024', 'Исходная корзина · 2024'),
        caption: t('The buyer could open a suggested replacement from a cart item. Product codes and quantities are masked.',
          'Закупщик мог раскрыть предложенную замену в позиции корзины. Коды товаров и количество скрыты.'),
        alt: t('The dealer cart with product rows and an expanded suggested replacement. Item identifiers and quantities are masked.',
          'Корзина дилера со списком товаров и раскрытой рекомендацией по замене. Коды товаров и количество скрыты.'),
      },
    },
    reworkStep: t('3 · 2026 rework · synthetic data', '3 · Переработка 2026 · синтетические данные'),
    rework: t("How I’d push it today", 'Как я развил бы решение сегодня'),
    catalog: {
      title: t('Compare and buy from the catalog row', 'Сравнить и выбрать товар в строке каталога'),
      text: t(
        'In the 2025 catalog, a row showed the name, code, prices and stock, but no specs. In 2026 I put resolution, lens type, stock and quantity in the same row. The 4 MP filter narrows eight cameras to five. The buyer adds two units from the row and sees an immediate confirmation, with the quantity still visible.',
        'В каталоге 2025 года строка показывала название, код, цены и остаток, но не характеристики. В 2026 году я собрал разрешение, тип объектива, остаток и количество в одной строке. Фильтр «4 Мп» оставляет пять камер из восьми. Закупщик добавляет две единицы из строки и тут же видит подтверждение и добавленное количество.',
      ),
      label: t('Catalog interaction', 'Работа с каталогом'),
      caption: t('Starts on all eight cameras: filter by 4 MP, set two units and add them from the row.', 'Начало — все восемь камер. Фильтр «4 Мп», две единицы и добавление прямо из строки.'),
    },
    decision: {
      title: t('Let the buyer confirm the replacement', 'Закупщик подтверждает замену'),
      source: t('2026 rework · synthetic data', 'Переработка 2026 года · синтетические данные'),
      text: t(
        'I separated choosing a model from applying it. The buyer can compare two matches and check the original request before committing a replacement.',
        'Я разделил выбор модели и её применение. Закупщик может сравнить два совпадения и сверить исходный запрос перед подтверждением замены.',
      ),
      // The private specimen still shows the original comparison and recording.
      options: [
        { term: t('Apply on selection', 'Применить при выборе'), value: t('One action. Choosing a model immediately replaces the original line.', 'Одно действие. Выбор модели сразу заменяет исходную позицию.') },
        { term: t('Select, then Apply', 'Выбрать и нажать «Применить»'), value: t('One extra click gives the buyer a chance to check the model before replacing the line.', 'Ещё одно нажатие даёт закупщику время сверить модель перед заменой.') },
      ],
      label: t('Specification resolution', 'Замена в спецификации'),
      caption: t('On the poster, KX-7608NXI-K2 is selected and Apply is enabled; line 19 still shows two units. The recording goes from the review table to the cart with all four lines.', 'На постере выбран KX-7608NXI-K2 и активно «Применить», в строке 19 по-прежнему две единицы. Запись идёт от таблицы проверки до корзины со всеми четырьмя строками.'),
      evidence: [
        {
          key: 'parse' as const,
          label: t('Start from the parse result', 'Начать с результата разбора'),
          caption: t('The prepared result contains four rows. Three are already confirmed and one needs review.', 'В подготовленном результате четыре строки. Три уже подтверждены, одну нужно проверить.'),
          alt: t('The receipt for site_access_phase1.xlsx lists four rows read and one to review.', 'Сводка по site_access_phase1.xlsx показывает четыре считанные строки и одну на проверку.'),
        },
        {
          key: 'ambiguous' as const,
          label: t('Inspect line 19', 'Проверить строку 19'),
          caption: t('Two catalog items match “nvr 8ch poe”. The original request for two units stays visible.', 'Запросу «nvr 8ch poe» соответствуют два товара. Исходное количество — две штуки — остаётся в строке.'),
          alt: t('Line 19 is marked Ambiguous, with a choice between two candidates.', 'Строка 19 отмечена как неоднозначная, на выбор два варианта.'),
        },
        {
          key: 'compare' as const,
          label: t('Choose the recorder with detection', 'Выбрать регистратор с распознаванием'),
          caption: t('Both have eight channels and two drive bays. KX-7608NXI-K2 adds object detection on every channel. The buyer selects it, then clicks Apply.', 'У обеих моделей восемь каналов и два дисковых отсека. У KX-7608NXI-K2 есть распознавание объектов на всех каналах. Закупщик выбирает его и нажимает «Применить».'),
          alt: t('Side-by-side comparison with KX-7608NXI-K2 selected and Apply to line 19 available.', 'Две модели рядом. Выбран KX-7608NXI-K2, доступна кнопка «Применить к строке 19».'),
        },
        {
          key: 'confirmed' as const,
          label: t('Keep the original request beside the match', 'Сохранить исходный запрос рядом с выбранным товаром'),
          caption: t('All four rows are confirmed. Line 19 keeps the original wording, two units and the buyer’s choice.', 'Подтверждены все четыре строки. В строке 19 сохранены исходная формулировка, две штуки и выбор закупщика.'),
          alt: t('The confirmed record shows the source text and quantity beside the selected SKU.', 'В подтверждённой записи видны исходный текст, количество и выбранный артикул.'),
        },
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
        'I chose the Procurement Workspace direction and set the scope for its design system and catalog pilot. The reusable Availability component keeps stock status separate from changes to price or delivery terms. On narrow screens, stock moves below the specifications and quantity stays beside Add to cart.',
        'Я выбрал направление Procurement Workspace и определил объём работ по дизайн-системе и пилотному каталогу. Компонент Availability показывает наличие отдельно от изменений цены и срока поставки. На узком экране остатки идут под характеристиками, а счётчик остаётся рядом с кнопкой «В корзину».',
      ),
      comparisonTitle: t('The same buying task in 2024 and 2026', 'Одна задача закупщика в 2024 и 2026 годах'),
      comparisonText: t(
        'Find a product, check stock and choose a quantity. In 2024, the quantity control came first and stock was split across warehouse columns. In 2026, the row puts specifications and availability next to the buying action.',
        'Найти товар, проверить наличие и выбрать количество. В 2024 году строка начиналась со счётчика, а остатки были разнесены по складам. В 2026 году характеристики и наличие видны в той же строке, где закупщик добавляет товар.',
      ),
      wide: t('Catalog rework, 2026', 'Переработка каталога, 2026'),
      narrow: t('Catalog rework, 2026', 'Переработка каталога, 2026'),
      wideCaption: t('4 MP object-detect bullet camera. Compare resolution and lens type, then set the quantity and choose Add to cart.',
        'Цилиндрическая камера 4 Мп с распознаванием объектов. Сравните разрешение и объектив, задайте количество и нажмите «В корзину».'),
      wideAlt: t('Desktop catalog row with specifications, price and stock in columns, then the quantity stepper next to Add to cart.', 'Строка каталога на широком экране: характеристики, цена и остаток по колонкам, затем счётчик рядом с кнопкой «В корзину».'),
      narrowAlt: t('The same camera shows its specifications, then availability and the quantity and Add to cart controls.', 'У той же камеры сначала идут характеристики, затем наличие, счётчик количества и кнопка «В корзину».'),
    },
    outcome: {
      title: t('Outcome and limits', 'Итог и границы проверки'),
      text: t(
        'By 2025, the commercial redesign was in production. Post-launch feedback described choosing products and placing orders as easier. Purchase time and conversion were not measured. I tested the three flows in the separate 2026 rework in a browser with synthetic data.',
        'К 2025 году коммерческий редизайн работал в проде. По отзывам после запуска выбирать товары и оформлять заказы стало проще. Время закупки и конверсию не измерял. Три сценария отдельной переработки 2026 года я проверил в браузере на синтетических данных.',
      ),
    },
    next: t('Next case', 'Следующий кейс'),
    contact: t('Contact', 'Контакты'),
  };
}
