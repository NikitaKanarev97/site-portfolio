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
    readerTitle: t('Check the network first', 'Сначала проверить сеть'),
    readerBody: t(
      'The Reader puts a quick diagnostic next to the software version. If TRASSIR can’t discover the ONVIF camera, check the network path before changing camera settings. The same guide is step 02 in the troubleshooting program.',
      'В начале материала видны краткий порядок действий и версия ПО. Если TRASSIR не обнаруживает камеру по ONVIF, сначала проверяем сетевой путь до неё. Этот же материал входит в программу разбора отказов как шаг 02.',
    ),
    readerLabel: t('Material Reader', 'Страница материала'),
    readerAlt: t(
      'ONVIF guide with the software version and two diagnostic branches. The case starts with a camera missing from the list.',
      'Инструкция по ONVIF с версией ПО и двумя вариантами диагностики. В примере камера отсутствует в списке.',
    ),
    programTitle: t('Pick up at the next step', 'Продолжить со следующего шага'),
    programBody: t(
      'In a separate demo training session, the engineer has completed two of six units. The Program overview puts progress and Continue beside the curriculum. Opening a guide records a read. Completing it in the Player advances the program.',
      'В отдельной демонстрационной сессии инженер уже завершил две единицы из шести. На странице программы видны прогресс, кнопка «Продолжить» и состав. При открытии инструкции сохраняется факт просмотра. Прогресс программы меняется после завершения шага в плеере.',
    ),
    programLabel: t('Program · in progress', 'Начатая программа'),
    programAlt: t(
      'Troubleshooting program with two of six units complete and Continue from step 3.',
      'Программа разбора отказов: завершено две единицы из шести, можно продолжить с шага 3.',
    ),
    clipLabel: t('Completing step 03', 'Завершение шага 03'),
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
      'The assessment checks the program’s requirements. Passing it produces a demo completion document valid within the prototype only.',
      'Зачёт проверяет знания по программе. После сдачи выдаётся демонстрационный документ о прохождении, действительный только в прототипе.',
    ),
  };
}
