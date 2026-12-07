import type { Locale } from '../routes';

export function learnCaseCopy(locale: Locale) {
  const t = (en: string, ru: string) => locale === 'ru' ? ru : en;
  return {
    title: 'TRASSIR Learn',
    description: t(
      'Product design for installers who need an answer on site and a clear way to complete technical training.',
      'Продуктовый дизайн для монтажников: ответ на объекте и понятный путь до завершения технического обучения.',
    ),
    question: t('Why isn’t the camera showing up?', 'Почему камера не появляется в списке?'),
    role: t(
      'At DSSL I proposed design solutions for the customer learning platform based on the product manager’s plan and requirements. In 2026 I reworked the navigation, interface and working prototype around an installer’s tasks.',
      'В DSSL я предлагал дизайн-решения для платформы обучения клиентов, опираясь на план и требования менеджера продукта. В переработке 2026 года я выстроил навигацию, интерфейс и рабочий прототип вокруг задач монтажника.',
    ),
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
    readerTitle: t('One guide for the site and the program', 'Один материал для объекта и программы'),
    readerBody: t(
      'When TRASSIR can’t discover an ONVIF camera, the guide puts the network check first and shows which software version it applies to. The reference library and the programs use the same material. For example, the archive retention guide also serves as step 04 of the commissioning program.',
      'Если TRASSIR не обнаруживает камеру по ONVIF, инструкция предлагает сначала проверить сеть и указывает, к какой версии ПО относится проверка. В справочнике и программах используются одни и те же материалы. Например, инструкция по глубине архива также входит в программу пусконаладки как шаг 04.',
    ),
    readerLabel: t('Material Reader', 'Страница материала'),
    readerAlt: t(
      'ONVIF guide with the software version and two diagnostic branches. The case starts with a camera missing from the list.',
      'Инструкция по ONVIF с версией ПО и двумя вариантами диагностики. В примере камера отсутствует в списке.',
    ),
    programTitle: t('Pick up at the next step', 'Продолжить со следующего шага'),
    programBody: t(
      'For signed-in learners, opening an available guide records a visit. The player remembers the current step, and “Complete and continue” counts it once toward progress. Partner-only guides show a preview until the company is verified.',
      'У вошедшего пользователя открытие доступного материала сохраняется в истории. Плеер запоминает текущий шаг, а «Завершить и далее» засчитывает его один раз. До подтверждения компании материалы для партнёров доступны во фрагменте.',
    ),
    programLabel: t('Program · in progress', 'Начатая программа'),
    programAlt: t(
      'Troubleshooting program with two of six units complete and Continue from step 3.',
      'Программа разбора отказов: завершено две единицы из шести, можно продолжить с шага 3.',
    ),
    clipLabel: t('Troubleshooting · completing step 03', 'Разбор отказов · завершение шага 03'),
    clipCaption: t(
      '“Complete and continue” opens step 04. Back in the program, 3/6 means three units have been completed.',
      '«Завершить и далее» открывает шаг 04. При возврате в программу счётчик 3/6 показывает три завершённые единицы.',
    ),
    comparison: t('Compare the mobile overview before and after', 'Сравнить мобильный обзор до и после'),
    comparisonText: t(
      'In the separate System Design program, the guest overview shrank from 451 to 365 px at a 390 px viewport. The Start button and sign-in note both fit in the first screen.',
      'В отдельной программе «Проектирование» высота гостевого паспорта при ширине экрана 390 px уменьшилась с 451 до 365 px. Кнопка старта и условие входа теперь видны на первом экране.',
    ),
    before: t('Before', 'До'),
    beforeAlt: t(
      'Guest System Design overview before the update. The sign-in note extends below the first screen.',
      'Гостевой паспорт программы проектирования до правки. Условие входа уходит за первый экран.',
    ),
    after: t('After', 'После'),
    afterAlt: t(
      'Guest System Design overview after the update. The start button and sign-in note fit on screen.',
      'Гостевой паспорт программы проектирования после правки. Кнопка старта и условие входа видны целиком.',
    ),
    outcome: t(
      'In the demo, passing the assessment issues a completion document. The flow shows how an installer can find an answer on site, then return to a saved step and finish the program.',
      'В демонстрации Learn выдаёт документ о прохождении после сдачи зачёта. Монтажник может найти ответ на объекте, а позже вернуться к сохранённому шагу и закончить программу.',
    ),
  };
}
