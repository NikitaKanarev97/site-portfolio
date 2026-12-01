# Stage 5.1 · verification

## Commands and browser suites

`npm ci`, `npm run check`, `npm run build`, `npm run check:css`, `npm run check:content` and `git diff --check` exited 0. No review environment variables in the production build. Astro generated 25 static pages. The install used the unchanged lockfile. The private evidence includes raw command logs and exit summaries.

| Run | Result | Offline record |
| --- | --- | --- |
| Prior functional suite | 33/33. Chromium, Firefox and Playwright WebKit across 320–1440 px. Includes public routes in a separate production preview. | `qa/functional.json` |
| Prior localized suite | 13/13. EN/RU fragment, localized source IDs, 1440 × 900 viewer, panning, controls, errors and byte checks. | `qa/localized-qa.json` |
| New candidate cases | 16/16. Choice and consequence, static facts and no initial MP4, crop/original selection, 52 asset IDs, system pair, ratio and reflow. 200% reflow simulated with 640 CSS px at deviceScaleFactor 2 for a 1280 px surface. | `qa/new-regressions.json` |
| Actual 200% zoom | 2/2 on bundled Chromium 151.0.7922.34. An isolated profile set native tab zoom to 2. At 1,280 physical px both locales reflowed at 627 CSS px with zero page overflow. | `qa/browser-200-percent.json` |
| Matched render | 32 route/viewport cases per revision. EN/RU Home and Learn at 1440/1024/768/390/360, Portal at those widths and 844×390. All 40 protected images and 12 Portal first-folds byte- and pixel-identical under stabilized capture. | `before/matrix.json`, `after/matrix.json`, `qa/protected-pixels.json` |
| Accessibility | 16 axe-core WCAG 2/2.1 A/AA states, zero automated violations. | `qa/accessibility.json` |
| Motion | 24/24 full manual starts at 1×, including six mobile Chromium cases. | `motion/INDEX.md` |
| Separate public preview | 12/12 matched route pairs for Home, Learn and Portal at 1440/390 in both locales. Comparison normalizes only the local preview origin in links. A stabilized capture matched all 12 first folds. | `qa/public/results.json`, `qa/public/pixel-results.json` |
| Boundary | 52 media allowlist IDs checked and 1,861 dist/public files scanned. | `qa/boundaries.json` |

The functional suite retains the 33 prior scenarios. The localized suite changes expected filenames to match the proved Stage 5.1 crop, full source and poster and keeps the checks on decoding, geometry, viewer, playback, keyboard and locale. The separate interaction suite applies the Stage 5.1 narrative ceiling and waits for the full image to decode before measuring panning. The first interaction pass measured the lazy full image before decoding. It passed after decode was awaited. The new suite initially failed on the typography layer’s non-breaking spaces and a CSS zoom experiment. The rerun normalizes whitespace for fact matching and uses the device-scale reflow simulation above. A subsequent run was stopped when lazy-image decode waited on an offscreen element. The final suite scrolls the target before decoding. Raw attempts are retained.

The initial matched render produced three transient Learn first-fold differences isolated to the asynchronously painted hero. All matching full-page renders were already equal. Exact base and candidate were recaptured at the three affected widths with matched image decode, two animation frames and a 150 ms paint wait. They then matched byte-for-byte. The preserved initial images, deltas and decoded-source trace are under `logs/first-paint/` and `qa/learn-first-paint-recheck.json`.

`npm run check:harmony` exited 0 on both private case routes from 320 to 1440. Its legacy `data-h` selectors have no matches in the A+ case, so this run contributes the reflow check. The legacy `npm run verify:learn` was repeated against both stock binaries. Both the exact base and candidate stopped at `Missing Learn card` on the first Home check and exited 1. The specialized CTA suite remains open. Separate public route assertions and matched Home/Learn captures passed. Public supplement paint differences were transient on EN Portal media. The initial and repeat files are retained in `logs/first-paint/`.

## Manual and motion checks

Reviewed reading order, visible focus, the 44 px controls, accessible names, copy-language match and the localized source-derived P3 at 360/390. The three silent videos each point to a visible text alternative via `aria-describedby`. Catalog describes the filter, count, addition and feedback. The specification list describes parse, selection, Apply, receipt and the Cart. The purchase description names quantity, quote and transfer. Browser tests check keyboard play, pause, ended, viewport exit, video/image failures, focus restoration, Back/Forward, actual-size panning, reduced motion and capability-dependent fullscreen in landscape.

All six MP4 deliveries and six WebM masters match the Stage 5 hashes. Chromium recordings retain the actual poster-to-Play-to-ended sequence on both desktop and 390. Browser-reported drops were one on EN V02 desktop and two on RU V01 mobile. Firefox reported zero. Windows Playwright WebKit playback completed, with no meaningful decoded/drop counters and one-frame duration rounding in two cases. The native 1440×900 dimensions and durations come from retained ffprobe files. No product videos were re-encoded.

Manual evidence checks and axe results cover the recorded states. Physical phones, native Safari, assistive technology and independent reading/continuity judgment remain open.
