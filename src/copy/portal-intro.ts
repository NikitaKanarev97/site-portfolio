/**
 * Одна строка о Partner Portal — интро карточки на главной и description
 * страницы кейса (11.12.2026, NEW-01). Отдельный модуль без импортов:
 * home.ts тянет cases/index.ts, и обратный импорт из portfolio.ts дал бы цикл.
 */
export const PORTAL_INTRO = {
  en: 'My redesign of the dealer portal where buyers compare equipment, check stock and prepare orders. In production since 2025.',
  ru: 'Мой редизайн кабинета дилера, в котором закупщики сравнивают оборудование, проверяют остатки и готовят заказы. Работает с 2025 года.',
} as const;
