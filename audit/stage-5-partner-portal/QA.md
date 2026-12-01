# Stage 5 verification

Raw output, per-scenario JSON and unaltered browser frames travel in the offline handoff. The repository records the method and outcome. Archive capture paths are relative to its root.

## Configured checks

In the clean isolated worktree, `npm ci`, `npm run check`, `npm run build`, `npm run check:css`, `npm run check:content` and `git diff --check` ran in that order. The production build ran with the review flag and manifest absent. Astro built 25 legacy static pages. The install used the existing lockfile. The [security audit](SECURITY.md) records 15 findings, including the release blocker.

## Browser coverage

- Stage 4.2.3's 33 and 13 scenarios were rerun with the original assertions. Selectors now target the V02 section explicitly, the routes expected three clips and RU V02 expected 21.76 s. The localized link check uses the preserved required routes. Extra link checks in Stage 5 cover the actual navigation and CV asset. Chrome, Playwright Firefox and Playwright WebKit passed the prior assertions.
- Chromium captured 64 matched route/viewport cases across before and after. The set covers EN/RU Portal, Home and Learn at 1440×900, 1024×768, 768×1024, 390×844, 360×800, plus Portal at 844×390. Narrow captures preserve the native product aspect ratio and one readable P3 before playback. The 320 px shared-shell reflow is in the prior suite. English and Russian are verified in the independently localized product frames.
- The Stage 5 interaction checks cover the seven headings, 44 px targets, dialog open, actual-size pan, Escape focus restore, fragment Back/Forward, localized anchor focus, next-case, CV links and no unexpected page errors. Tested with the actual route on EN/RU 1440/390/360. Media failures include missing image and missing/invalid video, stable layout, error status and focus. The Chromium landscape fullscreen test and WebKit/Firefox capability checks are in the localized suite.
- axe-core ran WCAG 2 A/AA and 2.1 A/AA in 16 scenarios. There were zero automated violations. The evidence includes rest, viewer, paused player and failed media. Manual checks cover reading order, labels, keyboard, touch geometry, focus and native aspect ratio. Physical phones, native Safari and assistive technology remain untested.

## Motion

All six deliveries are tested from manual start through `ended` at 1×. Desktop checks passed in 18 runs across Chromium, Firefox and WebKit. Six additional Chromium runs completed at 390 px, for 24 full playbacks. Chromium recorded two dropped frames on desktop EN V01 and zero on the other runs. Firefox recorded zero across all six runs. Chromium browser recordings include the initial poster and the end state. Native chronological frames preserve the visible product actions separately from browser event assertions. The exact counts, dropped frames, engine metadata and reruns are in the raw log and `motion/playback-*.json`. Windows Playwright WebKit completes playback and paints the video, but provides no useful decoded/drop counters and can report display geometry as intrinsic size. Source dimensions and frames are independently verified by ffprobe. Timing tolerances in the rerun reflect WebKit's one-frame end/metadata rounding.

The first capture queried a hidden duplicate catalog count. The rerun checks the visible native control. The first type check exposed stale specimen bindings after copy extraction and the bindings were migrated. The initial browser motion sweep overlapped a render iteration and recorded timeouts and dropped frames. The final sweep used stable media and repeated all six per engine. The author walkthrough first matched the dialog image and was scoped to the inline P1 on rerun. A fresh Astro server resolved a stale component stylesheet during a render iteration. Final composition captures and the full interaction suites were repeated after the restart. Raw attempts are retained.

## Privacy and release checks

32 externally stored allowlist IDs were verified by SHA-256 from the review server. A tampered hash was rejected. Unknown IDs, encoded traversal path, unapproved Host and unsupported method returned 404. Standard, suffix and invalid byte ranges were exercised. The private routes and asset IDs were absent in public preview. A byte scan across 1,861 `dist/` and `public/` files checked 30 private Portal master, derivative and still digests and private markers. The Git diff contains no restricted binaries. The prior version's public routes passed separately.

The existing Vercel Git config disables the earlier Stage 4.2 branch by name and has no rule for Stage 5. The local GitHub workflows target their own branch or manual dispatch. This worktree and commit are local. Cloud project settings and remote deployment history were outside this check.
