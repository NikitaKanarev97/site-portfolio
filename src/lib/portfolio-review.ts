import type { Locale } from '../copy/routes';

export type ReviewAsset = { src: string; width: number; height: number };
declare const __portfolioMedia: Readonly<Partial<Record<string, ReviewAsset>>>;

export function reviewAsset(id: string): ReviewAsset | undefined {
  return __portfolioMedia[id];
}

export function portalReviewAsset(id: string, locale: Locale): ReviewAsset | undefined {
  return reviewAsset(locale === 'ru' ? `${id}-ru` : id);
}
