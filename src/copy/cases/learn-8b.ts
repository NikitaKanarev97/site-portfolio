import type { Locale } from '../routes';

// Stage 14.2 (B3): the business task first (owner, DIRECTION §14), who reads Learn and how its parts connect
// (schema from the product's access rules), the end of the program (assessment result) and an outcome with limits.
// Stage 14.3 (B6): the role line agreed 27.11 moves into the shared form (Role · Scope · Year · Team) with the same
// meaning: product designer at DSSL, design solutions for the customer learning platform to the product manager's
// requirements, the navigation, interface and working prototype around an installer's tasks in 2026.
// No authorship chronology (DIRECTION §11.3). Stage 14.6 (LEARN-01): the line separates the DSSL work from the 2026
// rework, as Home and the CV do (§11.2: commercial work and the 2026 rework are not mixed).
export function learnCaseCopy(locale: Locale) {
  const t = (en: string, ru: string) => locale === 'ru' ? ru : en;
  return {
    title: 'TRASSIR Learn',
    description: t(
      'Product design for the platform where DSSL trains and certifies its partners: reference guides for the site, programs, an assessment and a completion document.',
      'Продуктовый дизайн платформы, где DSSL обучает и сертифицирует партнёров: справочник для объекта, программы, зачёт и документ о прохождении.',
    ),
    task: t(
      'TRASSIR Learn is where DSSL trains and certifies its partners. Reference guides are part of that training: a guide that answers a question on site is also a program step.',
      'TRASSIR Learn — платформа, где DSSL обучает и сертифицирует партнёров. Справочник — часть этого обучения: инструкция, которая отвечает на вопрос на объекте, входит в программу как шаг.',
    ),
    facts: [
      { term: t('Role', 'Роль'), value: t('Product Designer at DSSL', 'Продуктовый дизайнер в DSSL') },
      {
        term: t('Scope', 'Объём'),
        value: t(
          'At DSSL: design solutions for the learning platform. 2026 rework: navigation, interface and a working prototype',
          'В DSSL: дизайн-решения для платформы обучения. Переработка 2026: навигация, интерфейс и рабочий прототип',
        ),
      },
      { term: t('Year', 'Год'), value: t('2026 rework', 'Переработка 2026') },
      { term: t('Team', 'Команда'), value: t('At DSSL: the product manager set the requirements', 'В DSSL: требования ставил менеджер продукта') },
    ],
    homeLabel: t('Home', 'Главная'),
    homeCaption: t(
      'Choose commissioning and open the ONVIF troubleshooting guide from the reference library.',
      'Монтажник выбирает пусконаладку и открывает инструкцию по диагностике ONVIF из справочника.',
    ),
    homeAlt: t(
      'Commissioning home with task choices and the ONVIF troubleshooting guide.',
      'Главная пусконаладки с выбором задачи и инструкцией по диагностике ONVIF.',
    ),
    readerLink: t('See the answer', 'Посмотреть инструкцию'),
    structureTitle: t('One library, two ways in', 'Один справочник, два способа читать'),
    structureBody: t(
      'An installer needs one answer on site, signed in or not. A learner works through a program and resumes where they stopped.',
      'Монтажнику нужен один ответ прямо на объекте, с входом или без. Учащийся проходит программу и возвращается туда, где остановился.',
    ),
    structureWhy: t(
      'The library is searched by task, product and version; a program is a fixed order with an end. So they stay apart, and a program step points to a guide instead of copying it: a fix in the guide reaches every program.',
      'Справочник ищут по задаче, продукту и версии, программа — заданный порядок с концом. Поэтому они разделены, а шаг программы ссылается на инструкцию, а не копирует её: исправление в инструкции попадает во все программы.',
    ),
    schema: {
      label: t('Schema', 'Схема'),
      caption: t(
        'Redrawn for this page from the access rules in Learn.',
        'Перерисована для этой страницы по правилам доступа Learn.',
      ),
      levels: [t('Guest', 'Гость'), t('Signed in', 'После входа'), t('Verified partner', 'Подтверждённый партнёр')],
      unavailable: t('Not available', 'Недоступно'),
      parts: [
        {
          name: t('Guide library', 'Справочник'),
          note: t('By task, product, version', 'По задаче, продукту, версии'),
          states: [t('Partner guides as preview', 'Партнёрские — фрагментом'), t('Visits saved to history', 'Просмотры в истории'), t('All guides', 'Все материалы')],
        },
        {
          name: t('Programs', 'Программы'),
          note: t('Steps are library guides', 'Шаги — материалы справочника'),
          states: [t('Read only', 'Только чтение'), t('Progress saved', 'Прогресс сохраняется'), t('Partner steps too', 'И партнёрские шаги')],
        },
        {
          name: t('Final assessment', 'Итоговый зачёт'),
          note: t('After every step', 'После всех шагов'),
          states: [t('Sign in first', 'Нужен вход'), t('Verify the company first', 'Нужно подтвердить компанию'), t('Open', 'Доступен')],
        },
        {
          name: t('Completion document', 'Документ о прохождении'),
          note: t('Issued after a pass', 'Выдаётся после сдачи'),
          states: [null, null, t('Saved in the account', 'Сохраняется в аккаунте')],
        },
      ],
    },
    readerTitle: t('One guide for the site and the program', 'Один материал для объекта и программы'),
    readerBody: t(
      'When TRASSIR can’t discover an ONVIF camera, the guide puts the network check first and shows which software version it applies to. The same guide is step 3 of the commissioning program and step 2 of the Troubleshooting program.',
      'Если TRASSIR не обнаруживает камеру по ONVIF, инструкция предлагает сначала проверить сеть и указывает, к какой версии ПО относится проверка. Эта же инструкция — шаг 3 программы пусконаладки и шаг 2 программы разбора отказов.',
    ),
    readerLabel: t('Material Reader', 'Страница материала'),
    readerCaption: t('The ONVIF guide with the software version and two diagnostic branches.', 'Инструкция по ONVIF с версией ПО и двумя вариантами диагностики.'),
    readerAlt: t(
      'ONVIF guide with the software version and two diagnostic branches. The case starts with a camera missing from the list.',
      'Инструкция по ONVIF с версией ПО и двумя вариантами диагностики. В примере камера отсутствует в списке.',
    ),
    programTitle: t('Pick up at the next step', 'Продолжить со следующего шага'),
    programBody: t(
      'The Troubleshooting program shows how progress works. For a signed-in learner the player remembers the current step, and “Complete and continue” counts it once toward progress.',
      'Как работает прогресс, видно на программе разбора отказов. У вошедшего учащегося плеер запоминает текущий шаг, а «Завершить и далее» засчитывает его один раз.',
    ),
    programLabel: t('Troubleshooting program', 'Программа разбора отказов'),
    programCaption: t('Two of six units complete; the program continues from step 3.', 'Завершены две единицы из шести, программа продолжается с шага 3.'),
    programAlt: t(
      'Troubleshooting program with two of six units complete and Continue from step 3.',
      'Программа разбора отказов: завершено две единицы из шести, можно продолжить с шага 3.',
    ),
    clipLabel: t('Troubleshooting · completing step 03', 'Разбор отказов · завершение шага 03'),
    clipCaption: t(
      '“Complete and continue” opens step 04. Back in the program, 3/6 means three units have been completed.',
      '«Завершить и далее» открывает шаг 04. При возврате в программу счётчик 3/6 показывает три завершённые единицы.',
    ),
    comparison: t('Mobile program overview, before and after', 'Мобильный обзор программы до и после'),
    comparisonText: t(
      'Guest view of the System Design program at 390 px: 365 px tall instead of 451 px, so Start and the sign-in note fit on the first screen.',
      'Гостевой экран программы «Проектирование» при ширине 390 px: 365 px вместо 451 px, и кнопка старта с условием входа помещаются на первом экране.',
    ),
    before: t('Before', 'До'),
    beforeCaption: t('The sign-in note extends below the first screen.', 'Условие входа уходит за первый экран.'),
    beforeAlt: t(
      'Guest System Design overview before the update. The sign-in note extends below the first screen.',
      'Гостевой паспорт программы проектирования до правки. Условие входа уходит за первый экран.',
    ),
    after: t('After', 'После'),
    afterCaption: t('Start and the sign-in note fit on the first screen.', 'Кнопка старта и условие входа помещаются на первом экране.'),
    afterAlt: t(
      'Guest System Design overview after the update. The start button and sign-in note fit on screen.',
      'Гостевой паспорт программы проектирования после правки. Кнопка старта и условие входа видны целиком.',
    ),
    resultTitle: t('Finish with an assessment', 'Закончить зачётом'),
    resultBody: t(
      'Every program ends with an assessment; the example is System Design. It opens once every step is complete. The result shows the score against the pass mark and the rules fixed at the start. A pass issues a numbered completion document.',
      'Каждая программа заканчивается зачётом, пример — программа «Проектирование». Зачёт открывается, когда пройдены все шаги. Результат сравнивает баллы с порогом и показывает условия, зафиксированные при старте. После сдачи выдаётся документ о прохождении с номером.',
    ),
    resultLabel: t('Assessment result', 'Результат зачёта'),
    resultCaption: t('The System Design final assessment passed: 17 of 20 correct against a pass mark of 16.', 'Итоговый зачёт по проектированию сдан: 17 верных из 20 при пороге 16.'),
    resultAlt: t(
      'System Design final assessment passed: 17 of 20 correct against a pass mark of 16.',
      'Итоговый зачёт по проектированию сдан: 17 верных ответов из 20 при пороге 16.',
    ),
    outcomeTitle: t('Outcome and limits', 'Итог и ограничения'),
    outcome: t(
      'Checked in the browser on synthetic data, in English and Russian: search, guide, program, assessment and result. There are no usage metrics or business results for this work.',
      'Сценарий проверен в браузере на синтетических данных, на английском и русском: поиск, инструкция, программа, зачёт и результат. Метрик использования и бизнес-результатов по этой работе нет.',
    ),
  };
}
