import { home } from './home';
import { homeRu } from './ru/home';
import { site } from './site';
import { siteRu } from './ru/site';
import type { Locale } from './routes';
import { PORTAL_INTRO } from './portal-intro';

export function portfolioCopy(locale: Locale) {
  const t = (en: string, ru: string) => locale === 'ru' ? ru : en;
  const original = locale === 'ru' ? homeRu : home;
  const shared = locale === 'ru' ? siteRu : site;
  const prefix = locale === 'ru' ? '/ru' : '';
  return {
    locale, prefix, site: shared, meta: original.meta, author: original.hero.name,
    headline: original.hero.headline.join(' '),
    lead: t('I design B2B workflows for procurement, operations and technical learning, then turn them into interactive prototypes.', 'Проектирую B2B-интерфейсы для закупок, операционных задач и технического обучения и довожу их до рабочих прототипов.'),
    about: t('About me', 'Обо мне'),
    cv: original.hero.cv,
    emailLabel: t('Email', 'Почта'),
    work: t('Selected work', 'Избранные работы'),
    more: t('More work', 'Другие работы'),
    back: t('All work', 'Все работы'),
    contact: t('Get in touch', 'Связаться со мной'),
    open: t('View larger', 'Посмотреть крупнее'),
    close: t('Close image', 'Закрыть изображение'),
    readCase: t('Read the case', 'Читать кейс'),
    // Stage 14.3 (B6): the one case ending, PortfolioCaseNext.
    nextCase: t('Next case', 'Следующий кейс'),
    contactShort: t('Contact', 'Контакты'),
    unavailable: t('Image unavailable in this review.', 'Кадр недоступен в этой версии для ревью.'),
    imageError: t('The image could not load.', 'Не удалось загрузить кадр.'),
    play: t('Play walkthrough', 'Смотреть видео'),
    videoRetry: t('Retry playback', 'Повторить запуск'),
    loading: t('Loading video…', 'Загрузка видео…'),
    videoError: t('The video could not load.', 'Не удалось загрузить видео.'),
    videoUnavailable: t('Walkthrough unavailable in this review.', 'Видео недоступно в этой версии для ревью.'),
    videoNoScript: t('Enable JavaScript to play the clip.', 'Для воспроизведения видео нужен JavaScript.'),
    portal: {
      title: 'B2B Partner Portal',
      href: prefix + '/work/partner-portal/',
      meta: t('DSSL · commercial redesign 2024–2025 · rework 2026', 'DSSL · коммерческий редизайн 2024–2025 · переработка 2026'),
      intro: t(PORTAL_INTRO.en, PORTAL_INTRO.ru),
      cta: t('Read the Partner Portal case', 'Читать кейс Partner Portal'),
      catalog: t('Catalog', 'Каталог'),
      catalogAlt: t('Equipment catalog with model, technical specifications, stock and quantity controls.', 'Каталог оборудования с моделями, характеристиками, остатками и выбором количества.'),
      source: t('2026 rework · synthetic data', 'Переработка 2026 года · синтетические данные'),
      localeUnavailable: t('The Catalog still is unavailable in this review.', 'Русский кадр каталога этой версии недоступен для ревью.'),
      detail: t('Resolution Center', 'Разбор спецификации'),
      detailUnavailable: t('The comparison still is unavailable in this review.', 'Русский кадр сравнения этой версии недоступен для ревью.'),
      video: t('Specification resolution', 'Замена в спецификации'),
    },
    learn: {
      title: 'TRASSIR Learn',
      href: prefix + '/work/learn/',
      meta: t('Technical learning · 2026 rework', 'Техническое обучение · переработка 2026'),
      intro: t('A knowledge base for installers: answers to use on site and training programs built from the same materials.', 'База знаний для монтажников: ответы для работы на объекте и учебные программы из тех же материалов.'),
      homeHook: t('What do you check when a camera isn’t discovered?', 'Что проверить, если камера не находится?'),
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
  };
}
export type PortfolioCopy = ReturnType<typeof portfolioCopy>;
