# Stage 11.6 · Regression results

## Build and static checks

| Check | Result |
|---|---|
| `npm run build` | PASS. Canonical static build with 27 Astro pages, 173 HTML files and 1,084 total files. The prebuild verified 78 private stage media assets and the Stage 8B originals. |
| `npm run check` | PASS. 0 errors, 0 warnings, 164 informational hints. |
| `npm run check:css` | PASS. Zero dead scoped rules on the checked routes. |
| `npm run check:harmony` | PASS. The repository's harmony check passed. |
| `npm run check:content` | PASS. Zero findings, 173 built HTML files scanned. |
| Current Learn suite reused from Stage 11.4 | PASS. 110 checks and 4 CTA clicks with reloads. |
| Legacy `npm run verify:learn` | SUPERSEDED / BACKLOG. Candidate and frozen baseline both fail at “Expected one Learn card link in Home supporting work”. The command is preserved. |

## Browser and accessibility

| Engine | Creative launch and controls | HTTP 404 → Retry | Product players | Rotation and resize |
|---|---:|---:|---:|---:|
| Chromium 151.0.7922.34 | 12 | 4 | 24 | 4 |
| Firefox 153.0 | 12 | 4 | 24 | 4 |
| Playwright WebKit 26.5 on Windows | 12 | 4 | 24 | 4 |

The browser cases covered EN/RU at 1440 and 390. A real HTTP fault was used for Retry in each engine. Tests checked the selected poster, one named launch button per player, active duration, zero video requests before an action, pointer and button activation, native controls, pause and seek, focus restoration, source stability during rotation, and the next launch using the new breakpoint. Group isolation remained in effect and the closed clip's source was cleared before starting another. All six localized case routes responded and their visible product players ran. No page errors or horizontal overflow appeared in those runs.

- Four additional Chromium recovery captures covered 768 and 360 px in both languages.
- 6 further keyboard runs traversed Creative work by Tab, entered playback using Enter, kept page focus inside the modal, and closed it with Escape in all three engines at 1440 and 390.
- 11 distinct internal Home link destinations per locale returned successful responses at both tested widths in each engine. The prior navigation suite passed 24/24 across the frozen baseline and final candidate. It verifies fragment focus, language switching, CV, contact, case-card navigation and the About cross-link.
- The Stage 11.4 cross-case suite passed 24/24 against the candidate, including 16 Partner Portal/Agent Ops recovery suites in Chromium and WebKit and eight normal Chromium suites. The two visible product players were checked for isolation in the recovery scenarios.
- axe checked 28 EN/RU desktop and mobile states across Home, expanded and Retry, About and the three product cases against WCAG 2.0 and 2.1 A/AA tags. It reported zero violations.
- The canonical portrait rendered at all four widths and both locales. The approved historical derivatives appeared on exactly the two Partner Portal pages with native aspect ratios, lazy markup and reserved geometry. The two excluded 2025 originals and their identifiers were absent from the built files.

## Media and decoded playback

Six full sequential 1× Chromium runs reported end-of-file with native controls. Total reported frames were 3,102 with three drops across the runs. Synk desktop reported two drops out of 410 and the Common desktop trim one out of 576. The other four recorded zero. The earlier concurrent evidence capture had more dropped frames under load and is recorded separately. FFmpeg decoded all 576 frames of the modified Common clip and compared them directly with the retained original fragment. The 30 review streams returned byte ranges and had 30 distinct hashes.

The current media inventory preserves all 992 earlier Stage 10.4.4 hashes and 1,002 of the 1,004 Stage 11.4 asset hashes. The two stage changes and two additions are itemized in the manifest.

## Open verification

Human playback, physical iPhone Safari, independent Stage 11.6 review and explicit merge/deploy authorization remain open. The browser results are Windows-based. The 390 px source limits fine type detail on high-DPR phones. Dependency advisories remain separate maintenance work. The npm audit result was 8 advisories, including 1 critical, 3 high, 3 moderate and 1 low, with no dependency upgrades in this change.
