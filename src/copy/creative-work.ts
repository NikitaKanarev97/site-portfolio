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
    play: 'Play demo',
    live: 'Live demo',
    demos: {
      synk: 'A furniture studio site with an interactive lamp gallery.',
      common: 'An editorial site for a design studio, with a walkthrough of its opening sections.',
      scrib3: 'A Web3 marketing studio site with bold type and a tour of its services.',
    },
  },
  ru: {
    title: 'Творческие работы',
    role: 'Дизайн и разработка в Webflow',
    play: 'Смотреть видео',
    live: 'Открыть сайт',
    demos: {
      synk: 'Сайт мебельной студии с интерактивной галереей светильников.',
      common: 'Сайт дизайн-студии с редакционной вёрсткой. В видео — первые разделы.',
      scrib3: 'Сайт маркетинговой студии в Web3. В видео — крупная типографика и раздел услуг.',
    },
  },
};

export function creativeWork(locale: Locale) {
  const { demos, ...copy } = workCopy[locale];
  return { ...copy, projects: projects.map(project => ({ ...project, description: demos[project.id] })) };
}
