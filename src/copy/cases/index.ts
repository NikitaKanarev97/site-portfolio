import { partnerPortal, partnerPortalStory } from './partner-portal.ts';
import { learn, learnStory } from './learn.ts';

/** Cases served by the shared [slug] route. Agent Ops uses a dedicated page. */
export const cases = [
  { ...partnerPortal, theme: partnerPortalStory.theme, story: partnerPortalStory, meta: { ...partnerPortal.meta, description: partnerPortalStory.cover.outcome } },
  { ...learn, theme: learnStory.theme, story: learnStory, meta: { ...learn.meta, description: learnStory.cover.outcome } },
];

export type Case = (typeof cases)[number];
