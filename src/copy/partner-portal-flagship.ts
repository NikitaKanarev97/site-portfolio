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
      title: t('What was broken', 'Что мешало закупке'),
      text: t(
        'Dealers used the portal to find and order equipment. My 2024 notes flagged two problems in the catalog list. Products were hard to identify in the table, and checking stock meant moving between warehouse columns. The buyer had to piece together what the item was, where it was available and what to do next.',
        'Дилеры искали и заказывали оборудование через личный кабинет. В разборе 2024 года я выделил две проблемы списка товаров. Позиции было сложно различать в таблице, а для проверки остатков приходилось переключаться между колонками складов. Название товара, его наличие и следующее действие нужно было искать в разных местах.',
      ),
    },
    process: {
      title: t('How the redesign was made', 'Как шёл редизайн'),
      text: t(
        'I designed most of the dealer portal and worked through wireframes and alternatives with the manager and frontend developers. The brief required us to preserve existing functions and make the case for any change. I explored five stock layouts, including separate warehouse columns and a single column with warehouse details in a side panel or popover.',
        'Я спроектировал большую часть дилерского кабинета. С менеджером и фронтенд-разработчиками мы обсуждали черновые схемы и варианты интерфейса. Действующие функции нужно было сохранить, а любые изменения обосновать и согласовать. Я рассмотрел пять способов показать остатки, от отдельных колонок по складам до одной колонки с деталями в боковой панели или всплывающем окне.',
      ),
    },
    shipped: {
      title: t('What shipped, and where it fell short', 'Что вышло и где остались ограничения'),
      text: t(
        'The redesign was in production by 2025. Order tracking gained named steps, and the catalog gave each product a thumbnail and a clear next action, such as adding it to the cart or asking for a back-in-stock alert. The shipped list condensed stock into one availability column. Warehouse settings were separate, and technical comparison still meant opening the product details.',
        'Редизайн вышел в прод к 2025 году. У этапов заказа появились названия, у товаров в каталоге — фото и явное следующее действие, например добавление в корзину или подписка на уведомление о поступлении. Остатки в списке свели в одну колонку. Настройку складов вынесли отдельно, а для сравнения характеристик по-прежнему требовалось открывать карточки.',
      ),
    },
    rework: t("How I’d push it today", 'Как я развил бы решение сегодня'),
    catalog: {
      title: t('Compare and buy from the catalog row', 'Сравнить и выбрать товар в строке каталога'),
      text: t(
        'In the 2026 rework, I aligned resolution, lens type, stock and quantity across the catalog rows. This puts the information for the first buying decision in one place. In the walkthrough, a 4 MP filter narrows the sample from eight cameras to five. The buyer can then add two units from the row.',
        'В переработке 2026 года я выровнял по строкам разрешение, тип объектива, остаток и количество. Всё, что нужно для первого выбора, видно в списке. В видео фильтр «4 Мп» сужает выдачу с восьми камер до пяти. Затем закупщик добавляет две единицы прямо из строки.',
      ),
      label: t('Catalog interaction', 'Работа с каталогом'),
      caption: t('Filter to 4 MP and add two units from the list.', 'Фильтр «4 Мп» и добавление двух единиц из списка.'),
      duration: t('13.04 s', '10,96 с'),
    },
    decision: {
      title: t('Compare the matches, then confirm the substitution.', 'Сравнить варианты, затем подтвердить замену.'),
      text: t(
        'When two models match the same line in a specification, selecting one and applying it can be a single action. For this rework I chose a separate confirmation. It costs one click and gives the buyer a chance to check the original request, the two-unit quantity and the difference in object detection before the substitution takes effect.',
        'Когда строке спецификации соответствуют две модели, выбор и замену можно объединить в одно действие. В переработке я выбрал отдельное подтверждение. Это дополнительное нажатие, за которое закупщик успевает сверить исходный запрос, количество в две единицы и разницу в детекции объектов до применения замены.',
      ),
      options: [
        { term: t('Apply on selection', 'Применить при выборе'), value: t('One action. Selecting a model immediately changes the matched line.', 'Одно действие. Выбор модели сразу меняет соответствующую строку.') },
        { term: t('Select, then Apply', 'Выбрать и нажать «Применить»'), value: t('Two actions. The buyer can inspect the selected model before committing the change.', 'Два действия. Выбранную модель можно проверить перед заменой.') },
      ],
      caption: t(
        'The buyer opens the ambiguous line from a four-line file, selects a match, applies it, then reviews the four quantities in the cart.',
        'Из файла на четыре позиции закупщик открывает неоднозначную строку, выбирает модель, подтверждает замену и проверяет количества в корзине.',
      ),
      duration: t('24.04 s', '21,76 с'),
    },
    purchase: {
      title: t('Check the quote, then verify the cart', 'Проверить цену и состав корзины'),
      text: t(
        'Product Details puts the technical record and quote together. In a separate buying example, the quantity changes from one to three. The quote recalculates before the buyer adds the item. The Cart shows the same three units and amount, so the buyer can review the line before checkout.',
        'В карточке товара рядом видны характеристики и расчёт цены. В отдельном примере закупщик меняет количество с одной единицы до трёх. Сумма пересчитывается до добавления товара, а в корзине для этой позиции сохраняются и количество, и сумма. Позицию можно проверить перед оформлением.',
      ),
      still: t('Product Details', 'Карточка товара'),
      alt: t('Camera details with technical specifications and a quantity and price summary.', 'Карточка камеры с техническими характеристиками, количеством и расчётом цены.'),
      stillCaption: t('Technical details and the quote for the current quantity.', 'Характеристики и цена для выбранного количества.'),
      label: t('Product Details and Cart', 'Карточка товара и корзина'),
      caption: t('Change the quote to three units, add them, then verify quantity and amount in the cart.', 'Пересчёт на три единицы, добавление и проверка количества и суммы в корзине.'),
      duration: t('13.32 s', '12,28 с'),
    },
    system: {
      title: t('Design system', 'Дизайн-система'),
      text: t(
        'The catalog row is the unit of comparison. On desktop, technical attributes line up in columns. On a phone, the same fields move into a stacked product row, with quantity next to the buying action. In code, both layouts read the same product and row action rules, so responsive layout changes leave that decision intact. The quantity stepper and buying button also carry the purchase rules. If the supplier has returned no stock figure, the row says the quantity is unconfirmed and disables adding the item to the cart.',
        'Единица сравнения в каталоге — строка товара. На большом экране характеристики выровнены по колонкам. На телефоне те же поля идут друг за другом, а количество остаётся рядом с действием покупки. Обе раскладки в коде используют одну модель товара и одни правила действий. При смене ширины экрана порядок выбора сохраняется. Счётчик количества и кнопка покупки учитывают и доступность позиции. Например, если источник не вернул данные об остатке, строка сообщает, что количество не подтверждено, и блокирует добавление товара в корзину.',
      ),
    },
    outcome: {
      title: t('Outcome and limits', 'Итог и границы проверки'),
      text: t(
        'The commercial redesign shipped. The 2026 browser walkthroughs demonstrate catalog filtering, a confirmed substitution and quantity carried into the cart on synthetic data. Buying time and conversion were unmeasured. The catalog comparison suggests putting the fields for each decision where the buyer acts on them.',
        'Коммерческий редизайн вышел в прод. В браузере на синтетических данных проверены фильтрация каталога, подтверждение замены и перенос количества в корзину. Время закупки и конверсию не измеряли. Сравнение каталогов показало, что данные для выбора стоит размещать рядом с действием закупщика.',
      ),
    },
    next: t('Next case', 'Следующий кейс'),
    contact: t('Contact', 'Контакты'),
  };
}
