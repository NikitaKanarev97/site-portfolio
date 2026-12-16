import type { Locale } from './routes';

// Russian text binds short words to the next one with U+00A0; article codes are kept whole by src/middleware.ts.
export function partnerPortalFlagship(locale: Locale) {
  const t = (en: string, ru: string) => locale === 'ru' ? ru : en;
  return {
    summary: [
      t(
        'Dealers order DSSL security equipment through its partner portal: find a product, check stock, order. In 2024 the catalog scrolled sideways and the home page was hard to navigate. The department director commissioned the redesign.',
        'Дилеры закупают оборудование DSSL через партнёрский кабинет: найти товар, проверить остатки, заказать. В 2024 году каталог прокручивался по горизонтали, а на главной было трудно ориентироваться. Редизайн поручил директор отдела.',
      ),
      t(
        'I designed most of the dealer portal, drawing on buyer conversations, user testing, surveys, feedback forms, competitor analysis and input from colleagues. After launch, feedback pointed to easier product selection and ordering.',
        'Я спроектировал бо́льшую часть дилерского кабинета. Опирался на разговоры с закупщиками, пользовательские тесты, опросы, формы обратной связи, анализ конкурентов и отзывы коллег. После запуска в отзывах отмечали, что выбирать товары и оформлять заказ стало проще.',
      ),
    ],
    // B6: the role line every case repeats — Role · Scope · Year · Team.
    facts: [
      { term: t('Role', 'Роль'), value: t('Product Designer at DSSL', 'Продуктовый дизайнер в DSSL') },
      { term: t('Scope', 'Объём'), value: t('Most of the dealer portal; 2026 rework', 'Бо́льшая часть дилерского кабинета; переработка 2026') },
      { term: t('Year', 'Год'), value: t('2024–2025, shipped · rework 2026', '2024–2025, выпущен · переработка 2026') },
      { term: t('Team', 'Команда'), value: t('Manager and developers, mainly frontend', 'Менеджер и разработчики, в основном фронтенд') },
    ],
    source: t('2026 rework · synthetic data', 'Переработка 2026 · синтетические данные'),
    // Stage 14.6 (PP-03, MOBILE-04): the three periods and the outcome, one jump each, so the shipped product is a click away.
    contents: {
      label: t('Case sections', 'Разделы кейса'),
      items: [
        { href: '#before', text: t('1 · The portal before me', '1 · Кабинет до меня') },
        { href: '#process', text: t('2 · Commercial redesign', '2 · Коммерческий редизайн') },
        { href: '#rework', text: t('3 · 2026 rework', '3 · Переработка 2026') },
        { href: '#outcome', text: t('Outcome and limits', 'Итог и ограничения') },
      ],
    },
    stages: [
      {
        id: 'before',
        step: t('1 · The portal before me · 2024', '1 · Кабинет до меня · 2024'),
        title: t('What I found in the old portal', 'Что я нашёл в старом кабинете'),
        text: t(
          'In 2024, buyers told equipment apart by name and checked stock warehouse by warehouse.',
          'В 2024 году закупщики различали товары по названиям и проверяли остатки склад за складом.',
        ),
        // B2: the owner's own audit (Проблемы.txt, December 2024), not attributed to buyers. Each fix shows in the production frames of stage 2.
        audit: {
          label: t('My audit of the old portal, December 2024', 'Мой аудит старого кабинета, декабрь 2024'),
          fix: t('In the redesign', 'В редизайне'),
          items: [
            {
              found: t('Catalog list: no images, items hard to tell apart; stock in another city meant clicking through warehouse columns.',
                'Каталог списком: нет изображений, товары трудно различить; остатки в другом городе — листать колонки складов кнопками.'),
              fix: t('Photo and type in every row; one Available column, warehouses in a setting.',
                'Фото и тип в каждой строке; одна колонка «Доступно», склады — в настройке.'),
            },
            {
              found: t('Catalog cards and product page: no availability status and no button for the next step.',
                'Каталог карточками и карточка товара: нет статусов доступности и кнопки целевого действия.'),
              fix: t('Status tags and one purchase-rule action in the row and the product window.',
                'Теги статуса и одно действие по правилу покупки — в строке и в окне товара.'),
            },
            {
              found: t('Cart: no main action and no summary of quantity, price or discount.',
                'Корзина: нет кнопки целевого действия и сводки по количеству, цене и скидке.'),
              fix: t('Item count, discount and total beside one checkout button.',
                'Количество, скидка и итог рядом с одной кнопкой оформления.'),
            },
          ],
        },
      },
      {
        id: 'process',
        step: t('2 · Commercial redesign · in production since 2025', '2 · Коммерческий редизайн · работает с 2025 года'),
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
              'The old table had a column for each of five warehouses. That made large tables hard to scan, yet buyers still needed to check specific warehouses. I compared five layouts, from a column per warehouse to a single column with details on demand. The shipped version used one Available column for quick checks in the catalog and a separate setting for warehouse detail. In 2026 I put the warehouse back into the row: “24 pcs · Central DC”.',
              'В старой таблице у каждого из пяти складов была своя колонка. Большие таблицы с ними было трудно просматривать, но закупщикам всё равно нужно было проверять конкретные склады. Я сравнил пять вариантов: от колонки на каждый склад до одной колонки с деталями по запросу. В проде для быстрой проверки в каталоге служила одна колонка «Доступно», а для детализации — отдельная настройка складов. В 2026 году я вернул склад в строку: «24 шт. · РЦ Москва».',
            ),
          },
        ],
      },
    ],
    // DIRECTION §8, confirmed by the owner 18.11.2026.
    commercialEvidence: t(
      'Designed in autumn 2024, in production since 2025 and still running unchanged.',
      'Спроектировал осенью 2024-го, в проде с 2025-го, работает без изменений.',
    ),
    // B1: three masked production frames, captured 18.11.2026; owner permission 15.12.2026 (DIRECTION §14).
    // Stage 15 (PP-02): the EN captions say what the Russian interface shows, in the words of the alt texts.
    shipped: {
      catalog: {
        label: t('Catalog, in production since 2025', 'Каталог, работает с 2025 года'),
        caption: t('This category is request-only: every row has a Request button, Project and Made-to-order tags, dashes instead of prices and “On request” under Available. Captured in November 2026; the user name is masked.',
          'Снято в ноябре 2026 года. Имя пользователя скрыто.'),
        alt: t('Production catalog of video recorders: each row has a Request button, photo, name, code and type, status tags, prices shown as dashes and “On request” in the Available column.',
          'Каталог видеорегистраторов в проде: в каждой строке кнопка «Запрос», фото, название, код и тип, теги статуса, прочерки вместо цен и «Под запрос» в колонке «Доступно».'),
      },
      product: {
        label: t('Product quick view, in production since 2025', 'Окно товара, работает с 2025 года'),
        caption: t('The same tags and Request button as the catalog row, plus the description and full specs. Retail price masked.',
          'Те же теги и «Запрос», что в строке, и все характеристики. Розничная цена скрыта.'),
        alt: t('Product quick view for a TRASSIR video recorder with status tags, a Request button, a description and a two-column list of specifications.',
          'Окно видеорегистратора TRASSIR: теги статуса, кнопка «Запрос», описание и характеристики в две колонки.'),
      },
      cart: {
        label: t('Cart, in production since 2025', 'Корзина, работает с 2025 года'),
        caption: t('One camera with a quantity stepper, the order summary with Proceed to checkout, and recommended products. Prices and the buyer are masked.',
          'Цены и покупатель скрыты.'),
        alt: t('Production cart with one camera, a summary panel with a Proceed to checkout button and a list of recommended products. Prices are blurred.',
          'Корзина в проде: одна камера, сводка с кнопкой «Перейти к оформлению» и список рекомендованных товаров. Цены размыты.'),
      },
    },
    // PP06: a redrawn schema of the five variants in the Figma archive (F-C3), not the original mockups.
    stockSchema: {
      label: t('Schema', 'Схема'),
      caption: t('Redrawn for this page, not the original mockups.',
        'Перерисовано для этой страницы, это не исходные макеты.'),
      items: [
        t('A column per warehouse, scrolling sideways', 'Колонка на каждый склад, прокрутка вбок'),
        t('Main warehouse and a regional total', 'Основной склад и сумма по регионам'),
        t('One column: main / other', 'Одна колонка: основной / остальные'),
        t('One column, details in a side panel', 'Одна колонка, детали в боковой панели'),
        t('One column, details in a popover', 'Одна колонка, детали во всплывающем окне'),
      ],
    },
    inherited: {
      catalog: {
        label: t('Original catalog, 2024', 'Исходный каталог, 2024'),
        caption: t('Quantity first, a stock column per warehouse. Warehouse names and counts are masked.',
          'Сначала счётчик, затем колонка остатков на каждый склад. Названия складов и остатки скрыты.'),
        alt: t('A dense catalog table with quantity controls, product names and five warehouse columns. Warehouse names and counts are masked.',
          'Плотная таблица каталога со счётчиками, названиями товаров и пятью колонками складов. Названия складов и остатки скрыты.'),
      },
      cart: {
        label: t('Original cart, 2024, enlarged fragment', 'Исходная корзина, 2024, увеличенный фрагмент'),
        caption: t('“Best alternative” opens a suggested replacement for an out-of-stock item. Codes are masked.',
          '«Лучшая альтернатива» раскрывает замену для отсутствующего товара. Коды скрыты.'),
        alt: t('Two rows of the old cart: an out-of-stock card reader with a Best alternative toggle, and the expanded replacement with a green in-stock dot and its advantages.',
          'Две строки старой корзины: отсутствующий считыватель с переключателем «Лучшая альтернатива» и раскрытая замена с зелёной точкой наличия и преимуществами.'),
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
        'On narrow screens, stock moves below the specifications and quantity stays beside Add to cart. A reusable availability component keeps stock status separate from changes to price or delivery terms. The catalog was the pilot for the rework’s design system.',
        'На узком экране остатки идут под характеристиками, а счётчик остаётся рядом с кнопкой «В корзину». Наличие показывает отдельный компонент: статус остатка не смешивается с изменениями цены и срока поставки. Каталог стал пилотом дизайн-системы переработки.',
      ),
      wide: t('Desktop row, 2026 rework', 'Строка на десктопе, переработка 2026'),
      narrow: t('Mobile row, 2026 rework', 'Строка на телефоне, переработка 2026'),
      wideCaption: t('4 MP object-detect bullet camera. Compare resolution and lens type, then set the quantity and choose Add to cart.',
        'Цилиндрическая камера 4 Мп с распознаванием объектов. Сравните разрешение и объектив, задайте количество и нажмите «В корзину».'),
      wideAlt: t('Desktop catalog row with specifications, price and stock in columns, then the quantity stepper next to Add to cart.', 'Строка каталога на широком экране: характеристики, цена и остаток по колонкам, затем счётчик рядом с кнопкой «В корзину».'),
      narrowAlt: t('The same camera shows its specifications, then availability and the quantity and Add to cart controls.', 'У той же камеры сначала идут характеристики, затем наличие, счётчик количества и кнопка «В корзину».'),
    },
    outcome: {
      title: t('Outcome and limits', 'Итог и ограничения'),
      text: t(
        'The commercial redesign still runs unchanged. Post-launch feedback described choosing products and placing orders as easier. Purchase time and conversion were not measured. I tested the three flows in the separate 2026 rework in a browser with synthetic data.',
        'Коммерческий редизайн работает без изменений. По отзывам после запуска выбирать товары и оформлять заказы стало проще. Время закупки и конверсию не измерял. Три сценария отдельной переработки 2026 года я проверил в браузере на синтетических данных.',
      ),
    },
  };
}
