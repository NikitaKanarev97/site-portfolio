import { home } from './home';
import { homeRu } from './ru/home';
import { site } from './site';
import { siteRu } from './ru/site';
import type { Locale } from './routes';

export function portfolioCopy(locale: Locale) {
  const t = (en: string, ru: string) => locale === 'ru' ? ru : en;
  const original = locale === 'ru' ? homeRu : home;
  const shared = locale === 'ru' ? siteRu : site;
  const prefix = locale === 'ru' ? '/ru' : '';
  return {
    locale, prefix, site: shared, meta: original.meta, author: original.hero.name,
    headline: original.hero.headline.join(' '),
    lead: original.hero.specialization,
    about: t('About me', 'Обо мне'),
    cv: original.hero.cv,
    emailLabel: t('Email', 'Почта'),
    work: t('Selected work', 'Избранные работы'),
    more: t('More work', 'Другие работы'),
    back: t('All work', 'Все работы'),
    contact: t('Get in touch', 'Связаться со мной'),
    open: t('Open full-size image', 'Открыть в полном размере'),
    fit: t('Fit to window', 'По размеру окна'),
    actual: t('Full size', 'Исходный размер'),
    close: t('Close image', 'Закрыть изображение'),
    unavailable: t('Image unavailable in this review.', 'Кадр недоступен в этой версии для ревью.'),
    imageError: t('The image could not load.', 'Не удалось загрузить кадр.'),
    play: t('Play walkthrough', 'Смотреть видео'),
    loading: t('Loading video…', 'Загрузка видео…'),
    videoError: t('The video could not load. The still and description above show the decision.', 'Не удалось загрузить видео. Решение показано на кадре и описано выше.'),
    videoUnavailable: t('Walkthrough unavailable in this review.', 'Видео недоступно в этой версии для ревью.'),
    videoNoScript: t('Enable JavaScript to play the clip.', 'Для воспроизведения видео нужен JavaScript.'),
    portal: {
      title: 'B2B Partner Portal',
      href: prefix + '/work/partner-portal/',
      intro: t('A dealer portal for buyers comparing equipment, checking stock and preparing orders.', 'Кабинет дилера для сравнения оборудования, проверки остатков и подготовки заказов.'),
      cta: t('Read the Partner Portal case', 'Читать кейс Partner Portal'),
      caseMeta: [
        { term: t('My role', 'Моя роль'), value: t('Product design, research and prototyping', 'Продуктовый дизайн, исследование и прототипирование') },
        { term: t('Team', 'Команда'), value: t('Manager and frontend team', 'Менеджер и команда фронтенда') },
        { term: t('Commercial redesign', 'Коммерческий редизайн'), value: '2024–2025' },
      ],
      catalog: t('Catalog', 'Каталог'),
      catalogAlt: t('Equipment catalog with model, technical specifications, stock and quantity controls.', 'Каталог оборудования с моделями, характеристиками, остатками и выбором количества.'),
      caption: t('The 2026 rebuild uses sample data. Buyers can compare specifications, price and availability in the same row.', 'В переработке 2026 года используются демонстрационные данные. Характеристики, цена и наличие собраны в одной строке.'),
      homeCaption: t('Catalog · Compare equipment and stock before ordering.', 'Каталог · Сравнение оборудования и остатков перед заказом.'),
      localeUnavailable: t('The Catalog still is unavailable in this review.', 'Русский кадр каталога этой версии недоступен для ревью.'),
      proof: t('Key decision', 'Ключевое решение'),
      decision: t('The buyer confirms the substitution.', 'Покупатель подтверждает замену.'),
      decisionIntro: t('For an ambiguous specification match, I kept the source row and requested quantity beside the candidates. The buyer can compare both and check the choice before updating the order.', 'Если для позиции подходит несколько товаров, исходная строка и нужное количество остаются рядом с вариантами. Покупатель сравнивает их и проверяет выбор перед изменением заказа.'),
      options: [
        { term: t('Apply on selection', 'Применять при выборе'), value: t('Fewer actions. A candidate changes the order as soon as it is selected.', 'Меньше действий. Заказ меняется сразу при выборе варианта.') },
        { term: t('Confirm with Apply', 'Подтверждать кнопкой «Применить»'), value: t('One extra action. The buyer checks the match before committing it to the original line.', 'На одно действие больше. Покупатель проверяет соответствие, прежде чем заменить товар в исходной строке.') },
      ],
      detail: t('Resolution Center', 'Разбор спецификации'),
      detailAlt: t('Row 19 requests two units. The candidates differ on object detection. Apply is unavailable before selection.', 'Для строки 19 запрошены две единицы. Варианты различаются наличием детекции объектов. До выбора кнопка «Применить» недоступна.'),
      detailCaption: t('Line 19 requests two units. One match supports object detection. Apply stays disabled until the buyer selects a candidate.', 'Для строки 19 запрошены две единицы. Один из вариантов поддерживает детекцию объектов. Кнопка «Применить» становится доступна после выбора.'),
      detailUnavailable: t('The comparison still is unavailable in this review.', 'Русский кадр сравнения этой версии недоступен для ревью.'),
      video: t('Specification resolution', 'Замена в спецификации'),
      videoCaption: t('A four-line sample shows the original quantities carrying through to the cart after confirmation.', 'На примере из четырёх строк видно, как после подтверждения исходные количества переносятся в корзину.'),
      purchase: t('From catalog to cart', 'От каталога до корзины'),
      purchaseCopy: t('Product Details brings together the technical record and quote. Cart keeps the agreed quantity visible before checkout.', 'В карточке товара собраны характеристики и цена, а в корзине можно проверить выбранное количество перед оформлением.'),
      limit: t('The sample demonstrates the interaction. Its effect on buying time is unmeasured.', 'Этот пример показывает работу интерфейса. Время закупки не измерялось.'),
    },
    learn: {
      title: 'TRASSIR Learn',
      href: prefix + '/work/learn/',
      intro: t('Help installers find an answer on site and pick up structured training when they need it.', 'Помочь монтажникам найти ответ на объекте и при необходимости перейти к обучению.'),
      question: t('What would you check first on site?', 'Что проверить первым на объекте?'),
      role: t('I designed the entry by task and the link between reference material and guided training.', 'Я спроектировал вход по рабочей задаче и переход от справочного материала к программе.'),
      homeLabel: t('Starting from the task', 'Вход по рабочей задаче'),
      homeAlt: t('Home with commissioning selected and a link to the ONVIF diagnostic sequence.', 'На главной выбрана пусконаладка и видна ссылка на порядок диагностики ONVIF.'),
      material: t('An answer you can use on site', 'Ответ, который пригодится на объекте'),
      materialIntro: t('An installer missing an ONVIF camera can open the diagnostic sequence and check the network before changing settings. The answer gives a next step and keeps its version in view.', 'Если камера не находится по ONVIF, монтажник открывает инструкцию и первым делом проверяет сеть. В материале сразу видны следующий шаг и версия.'),
      readerLabel: t('Material Reader', 'Страница материала'),
      readerAlt: t('ONVIF troubleshooting article with version, steps and related programs.', 'Материал по диагностике ONVIF с версией, шагами и связанными программами.'),
      program: t('Continue with a program', 'Продолжить в программе'),
      programIntro: t('The same material can be part of a program. Reading gives the installer a reference. Progress is recorded when a program step is completed.', 'Тот же материал может входить в программу. Его можно открыть как справку. Прогресс засчитывается после завершения шага программы.'),
    },
    agent: {
      title: 'Agent Ops Console',
      intro: t('Review an automated run and decide when an action needs human approval.', 'Разобрать автоматический прогон и решить, когда действие требует подтверждения человеком.'),
    },
  };
}
export type PortfolioCopy = ReturnType<typeof portfolioCopy>;
