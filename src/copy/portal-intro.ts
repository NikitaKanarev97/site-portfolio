/**
 * Одна строка о Partner Portal — интро карточки на главной и description
 * страницы кейса (11.12.2026, NEW-01). Отдельный модуль без импортов:
 * home.ts тянет cases/index.ts, и обратный импорт из portfolio.ts дал бы цикл.
 */
export const PORTAL_INTRO = {
  en: 'A dealer portal for buyers comparing equipment, checking stock and preparing orders.',
  ru: 'Кабинет дилера для сравнения оборудования, проверки остатков и подготовки заказов.',
} as const;
