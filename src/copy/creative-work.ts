import type { Locale } from './routes';

const projects = [
  { id: 'synk', title: 'Synk', href: 'https://synk-battle-prod.webflow.io/' },
  { id: 'common', title: 'Common', href: 'https://common---digital-design-studio.webflow.io/' },
  { id: 'scrib3', title: 'Scrib3', href: 'https://scrib3-prod.webflow.io/' },
] as const;

const workCopy = {
  en: {
    title: 'Creative work',
    role: 'Design & Webflow development',
    play: 'Watch demo',
    close: 'Back to preview',
    live: 'Live site',
    demos: {
      synk: 'A furniture studio site with a cactus-lamp gallery, scrolling studio photography and a collection reveal.',
      common: 'A design studio site that moves from a white editorial grid to green type on black, then into a project gallery.',
      scrib3: 'A Web3 marketing studio site with pink display type, stacking service cards, case artwork and a blue illustrated scene.',
    },
  },
  ru: {
    title: 'Творческие работы',
    role: 'Дизайн и разработка в Webflow',
    play: 'Смотреть видео',
    close: 'К превью',
    live: 'Открыть сайт',
    demos: {
      synk: 'Сайт мебельной студии с галереей лампы-кактуса, сменой фотографий студии при прокрутке и появлением коллекции.',
      common: 'Сайт дизайн-студии. За белой редакционной сеткой следуют зелёный текст на чёрном фоне и галерея проектов.',
      scrib3: 'Сайт маркетинговой студии в Web3. В видео — розовая типографика, стопка карточек услуг, графика кейсов и синяя иллюстрация.',
    },
  },
};

export function creativeWork(locale: Locale) {
  const { demos, ...copy } = workCopy[locale];
  return { ...copy, projects: projects.map(project => ({ ...project, description: demos[project.id] })) };
}
