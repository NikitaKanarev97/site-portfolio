import { partnerPortalRu, partnerPortalStoryRu } from './partner-portal.ts';
import { learnRu, learnStoryRu } from './learn.ts';
import { PORTAL_INTRO } from '../../portal-intro.ts';

/** Cases served by the shared [slug] route. Agent Ops uses a dedicated page. */
export const casesRu = [
  { ...partnerPortalRu, theme: partnerPortalStoryRu.theme, story: partnerPortalStoryRu, meta: { ...partnerPortalRu.meta, description: PORTAL_INTRO.ru } },
  { ...learnRu, theme: learnStoryRu.theme, story: learnStoryRu, meta: { ...learnRu.meta, description: learnStoryRu.cover.outcome } },
];
