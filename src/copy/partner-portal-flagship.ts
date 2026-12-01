import type { Locale } from './routes';

export function partnerPortalFlagship(locale: Locale) {
  const t = (en: string, ru: string) => locale === 'ru' ? ru : en;
  return {
    premise: t(
      'Equipment buyers need to compare models, check stock and turn a list of parts into an order.',
      'Закупщики оборудования сравнивают модели, проверяют остатки и собирают заказ по списку позиций.',
    ),
    facts: [
      { term: t('My role', 'Моя роль'), value: t('Product Designer at DSSL', 'Продуктовый дизайнер в DSSL') },
      { term: t('Team', 'Команда'), value: t('Manager and frontend developers', 'Менеджер и фронтенд-разработчики') },
      { term: t('Commercial redesign', 'Коммерческий редизайн'), value: t('2024–2025 · Shipped', '2024–2025 · В проде') },
    ],
    source: t('2026 rework · synthetic data', 'Переработка 2026 · синтетические данные'),
    jump: t('See how buyers confirm a substitution', 'Как закупщик подтверждает замену'),
    broken: {
      title: t('What slowed buyers down', 'Что мешало закупке'),
      text: t(
        'In my 2024 review, I found that buyers had to identify equipment by text and scan a separate column for each warehouse. The product names and warehouse columns gave buyers separate places to look for one purchasing decision.',
        'В разборе 2024 года я заметил, что товары приходилось различать по тексту, а остатки искать в отдельных колонках складов. Информация о товаре и его наличии была разбросана по таблице.',
      ),
    },
    process: {
      title: t('How I redesigned it', 'Как я делал редизайн'),
      text: t(
        'I designed most of the dealer portal. I worked through wireframes and alternatives with the manager and frontend developers. We had to preserve existing functions and justify and agree on changes. I explored five stock layouts, including warehouse columns and a single column with details in a side panel or popover.',
        'Я спроектировал большую часть дилерского кабинета. С менеджером и фронтенд-разработчиками мы обсуждали черновые схемы и варианты интерфейса. Действующие функции нужно было сохранить, а изменения обосновать и согласовать. Я рассмотрел пять способов показать остатки, включая колонки по складам, боковую панель и всплывающее окно.',
      ),
    },
    shipped: {
      imageLabel: t('Production Catalog', 'Каталог в проде'),
      imageAlt: t('Warehouse settings sit above one availability column. The displayed product is available on request.', 'Настройка складов над единой колонкой «Доступно». Показанный товар доступен под запрос.'),
      imageCaption: t('Original Russian interface · captured Nov 18, 2026. Warehouse settings above the “Available” column, with stock marked “on request”.', 'Кадр интерфейса от 18.11.2026.'),
      title: t('What shipped in 2025', 'Что вышло в 2025 году'),
      text: t(
        'Order tracking gained named steps. Catalog rows gained a thumbnail and a clear action: add to cart or request a stock alert. The shipped list used one availability column and a separate warehouse setting. Comparing technical characteristics still meant opening individual product pages.',
        'У этапов заказа появились названия, у товаров в каталоге — фото и явное действие: добавить в корзину или подписаться на уведомление. Остатки свели в одну колонку, а настройку складов вынесли отдельно. Для сравнения характеристик всё ещё приходилось открывать карточки.',
      ),
    },
    rework: t("How I’d push it today", 'Как я развил бы решение сегодня'),
    catalog: {
      title: t('Compare and buy from the catalog row', 'Сравнить и выбрать товар в строке каталога'),
      text: t(
        'I put resolution, lens type, stock and quantity in the same row. The 4 MP filter narrows eight cameras to five. The buyer adds two units from the row and sees an immediate confirmation, with the quantity still visible.',
        'Я собрал разрешение, тип объектива, остаток и количество в одной строке. Фильтр «4 Мп» оставляет пять камер из восьми. Закупщик добавляет две единицы из строки и тут же видит подтверждение и добавленное количество.',
      ),
      label: t('Catalog interaction', 'Работа с каталогом'),
      caption: t('Cropped frame · filtered results and add-to-cart confirmation.', 'Фрагмент кадра · выдача после фильтрации и подтверждение добавления.'),
      duration: t('13.04 s', '10,96 с'),
    },
    decision: {
      title: t('Let the buyer confirm the replacement', 'Закупщик подтверждает замену'),
      text: t(
        'Two recorders fit line 19 of the specification. Both have eight channels and PoE, but only one detects objects. I kept the original request and its two-unit quantity visible while the buyer checks which recorder will replace it.',
        'Строке 19 спецификации соответствуют два регистратора. У обоих восемь каналов и PoE, но только один распознаёт объекты. Я оставил исходный запрос и количество — две единицы — рядом со сравнением моделей.',
      ),
      chosen: t('My choice for 2026', 'Мой выбор в 2026 году'),
      options: [
        { term: t('Apply on selection', 'Применить при выборе'), value: t('One action. Choosing a model immediately replaces the original line.', 'Одно действие. Выбор модели сразу заменяет исходную позицию.') },
        { term: t('Select, then Apply', 'Выбрать и нажать «Применить»'), value: t('One extra click gives the buyer a chance to check the model before replacing the line.', 'Ещё одно нажатие даёт закупщику время сверить модель перед заменой.') },
      ],
      proof: t('Line 19 · two units', 'Строка 19 · две единицы'),
      proofAlt: t('Two recorders side by side. KX-7608NXI-K2, with object detection on every channel, is selected over KX-7608NI-K2 without object detection. Apply to line 19 is enabled.', 'Два регистратора рядом. Выбран KX-7608NXI-K2 с распознаванием на всех каналах. У KX-7608NI-K2 распознавания нет. Кнопка «Применить к строке 19» активна.'),
      proofCaption: t('Cropped comparison · KX-7608NXI-K2 selected, Apply enabled.', 'Фрагмент сравнения · KX-7608NXI-K2 выбран, «Применить» активно.'),
      sequence: [
        { term: t('Parse', 'Разбор'), value: t('The file has four lines. Three match exactly and line 19 needs review.', 'В файле четыре строки. Три совпали точно, строку 19 нужно проверить.') },
        { term: t('Confirm', 'Подтверждение'), value: t('The buyer selects the recorder with object detection and clicks Apply. The receipt confirms all four lines.', 'Закупщик выбирает регистратор с распознаванием и нажимает «Применить». Сводка подтверждает все четыре строки.') },
        { term: t('Review the Cart', 'Проверка корзины'), value: t('The Cart receives four lines, including two units of the selected recorder.', 'В корзину переходят четыре позиции, в том числе две единицы выбранного регистратора.') },
      ],
      receipt: t('Confirmation', 'Подтверждение'),
      receiptAlt: t('Four of four specification lines confirmed. Ready for commercial review.', 'Подтверждено 4 из 4 строк. Можно проверить условия закупки.'),
      receiptCaption: t('All four lines confirmed before transfer to Cart.', 'Все четыре строки подтверждены до переноса в корзину.'),
      caption: t('Cropped parse result · three exact matches, one line to review.', 'Фрагмент результата разбора · три точных совпадения, одна строка на проверку.'),
      duration: t('24.04 s', '21,76 с'),
    },
    purchase: {
      title: t('The quote carries into the cart', 'Расчёт цены сохраняется в корзине'),
      text: t(
        'In a separate example, the buyer changes the quantity from one to three in Product Details. The quote updates to $447.00 excluding tax. After adding the camera, the Cart shows the same three units and line total.',
        'В отдельном примере закупщик меняет количество в карточке товара с одной единицы до трёх. Цена обновляется: 38 700 ₽ без НДС, 7 740 ₽ НДС, 46 440 ₽ всего. В корзине сохраняются и три единицы, и расчёт.',
      ),
      still: t('Product Details', 'Карточка товара'),
      alt: t('The camera photo and quote for one unit at $149.00 excluding tax. The full view also shows key specifications.', 'Фото камеры и расчёт для одной единицы: 12 900 ₽ без НДС. В полном кадре видны и ключевые характеристики.'),
      stillCaption: t('Starting quote for one camera.', 'Исходный расчёт для одной камеры.'),
      label: t('Product Details and Cart', 'Карточка товара и корзина'),
      caption: t('Cropped Cart frame · quantity and line total after adding.', 'Фрагмент корзины · количество и сумма после добавления.'),
      duration: t('13.32 s', '12,28 с'),
    },
    system: {
      title: t('One buying row across widths', 'Одна строка каталога на любой ширине'),
      text: t(
        'Open the desktop row for columns. Stock sits below specs in the narrow row. Quantity and Add to cart stay together.',
        'Откройте широкую строку, чтобы увидеть колонки. В узкой строке наличие под характеристиками. Счётчик и «В корзину» остаются рядом.',
      ),
      wide: t('Desktop row', 'На большом экране'),
      narrow: t('Narrow row', 'На узком экране'),
      wideCaption: t('Quantity and action. Open for full context.', 'Количество и действие. Полная строка в увеличении.'),
      wideAlt: t('Desktop quantity controls next to Add to cart. The full row also shows specifications and availability in columns.', 'На широком экране счётчик рядом с кнопкой «В корзину». В полной строке характеристики и наличие показаны по колонкам.'),
      narrowAlt: t('The same camera shows its specifications, then availability and the quantity and Add to cart controls.', 'У той же камеры сначала идут характеристики, затем наличие, счётчик количества и кнопка «В корзину».'),
    },
    outcome: {
      title: t('Outcome and limits', 'Итог и границы проверки'),
      text: t(
        'The commercial redesign shipped in 2025. I verified the three 2026 buying flows in a browser with synthetic data. Buying time and conversion were unmeasured.',
        'Коммерческий редизайн вышел в 2025 году. Три сценария 2026 года я проверил в браузере на синтетических данных. Время закупки и конверсию не измерял.',
      ),
    },
    next: t('Next case', 'Следующий кейс'),
    contact: t('Contact', 'Контакты'),
  };
}
