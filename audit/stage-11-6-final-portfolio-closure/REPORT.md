# Stage 11.6 · Final portfolio closure

**READY FOR INDEPENDENT REVIEW**

Stage 11.6 integrates the December 4 owner decisions and the targeted Stage 11.5 changes. The integration base is cf23405e798fa9646c46f38caac91e0f805e3c0c. It is the immediate child of afb87b98680ef81c02c2694549f7c5a6258ba4b2 and changes only seven review documents and Vercel protection.

## Implementation

- Creative work keeps three desktop previews and uses 242 px portrait previews with adjacent text on phones. It occupies 22.7% to 26.2% of mobile Home in the test matrix, below the directional 30% target. The two-column tablet treatment is preserved.
- Posters and buttons launch the same native dialog. The dialog offers a 1248 × 780 desktop playback area at 1440, native controls, Close, Escape and focus restoration. Duration comes from the active source. Both width and rotation changes are covered.
- Common desktop starts at the old poster frame. The mobile poster uses the actual 19.76 s Madonna frame. The other five recordings match their Stage 11.4 hashes.
- The owner-approved small portrait is canonical in both locales. The About copy is preserved, and the authorization document now records the current facts.
- The Partner Portal inherits two masked documentary frames from 2024. The existing text identifies the 2025 commercial redesign and 2026 rework.

## Changed areas

| Area | Files |
|---|---|
| Home and playback | PortfolioHome.astro, PortfolioCreativeWork.astro, PortfolioPlayer.astro, creative-work-media.json |
| Partner Portal | PortfolioPortal.astro, partner-portal-flagship.ts, portfolio-review.mjs, portfolio-review.ts and two masked WebPs under public/media/partner-portal/ |
| Common media | common-desktop.mp4 and common-mobile.webp |
| About and design-system records | about.ts comment, ia/authorization-copy.md, ds/components.md and ds/screens/home.md |
| Release | vercel.json and this review package |

## Evidence

- [Before and after](BEFORE-AFTER.md)
- [Final candidate and preview commands](FINAL-CANDIDATE.md)
- [Confirmed decisions](OWNER-DECISIONS.md)
- [Release checklist](RELEASE-CHECKLIST.md)
- [Media manifest](MEDIA-MANIFEST.md)
- [Historical sources and masks](HISTORICAL-ASSETS.md)
- [Regression results](REGRESSION-RESULTS.md)
- [Reference comparison](REFERENCE-COMPARISON.md)

The independent decision and production release are separate, open gates.
