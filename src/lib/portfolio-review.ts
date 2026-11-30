export type ReviewAsset = { src: string; width: number; height: number };
declare const __portfolioReview: boolean;
declare const __portfolioMedia: Readonly<Record<string, ReviewAsset>>;

export const portfolioReview = __portfolioReview;
export function reviewAsset(id: string): ReviewAsset | undefined {
  return portfolioReview ? __portfolioMedia[id] : undefined;
}
