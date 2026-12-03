import type { Locale } from '../copy/routes';

export type ReviewAsset = { src: string; width: number; height: number; seconds?: number; ownerReview?: boolean };
declare const __portfolioMedia: Readonly<Partial<Record<string, ReviewAsset>>>;

export function reviewAsset(id: string): ReviewAsset | undefined {
  return __portfolioMedia[id];
}

export function portalReviewAsset(id: string, locale: Locale): ReviewAsset | undefined {
  return reviewAsset(locale === 'ru' ? `${id}-ru` : id);
}

/** Stage 10 media: `s10-<scene>-<locale>-<device>` from the private Stage 10 archive. */
export function stage10Asset(id: string): ReviewAsset | undefined {
  return reviewAsset(`s10-${id}`);
}

/** m:ss from the clip's own duration, so the label matches the file. */
export function clipDuration(asset?: ReviewAsset): string | undefined {
  if (!asset?.seconds) return undefined;
  const total = Math.round(asset.seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}
