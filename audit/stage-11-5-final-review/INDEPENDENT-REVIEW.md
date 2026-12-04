# Stage 11.5 · Independent review

**Reviewer:** Claude (Opus 5.5), acting as an independent Senior Product Designer / Design Engineer reviewer. Review only; no implementation.
**Date:** 04.12.2026
**Candidate:** `afb87b98680ef81c02c2694549f7c5a6258ba4b2` on `codex/stage-11-4-targeted-closure` (base 11.3 `c215e05e8132550a662e49432864395d2e0fee16`)
**Private evidence:** `D:/Codex-private/Stage-11-5-final-review/` (outside Git, outside `dist`)

## Verdict

| Axis | Verdict |
|---|---|
| Implementation quality | **ACCEPTED.** Every functional check I ran passed. The one apparent WebKit failure was traced to the test harness, not the site. |
| Visual quality | **ACCEPTED WITH BACKLOG.** Desktop is ready. Mobile has one hierarchy problem worth fixing before release (V1 below), but it is not a blocker. |
| Motion (six Creative work clips) | **ACCEPTED WITH BACKLOG.** No recapture is justified. Two optional trims and one optional poster swap can all be made from the existing MP4s. |
| Release authorization | **NOT AUTHORIZED.** Six owner actions are open (see [RELEASE-CHECKLIST](RELEASE-CHECKLIST.md)). An AI review cannot close them. |
| **Overall** | **ACCEPTED WITH BACKLOG** |

The candidate is good enough to stop the cycle. The remaining items are small, named and localized. None of them needs another research or recapture stage.

## Prioritized corrections (not implemented here)

| ID | Priority | What | Where | Effort |
|---|---|---|---|---|
| V1 | **Recommended before release** | On mobile, each Creative work item (573–595 px, 416 px visual) is taller than Agent Ops (562 px, 350 px visual) and TRASSIR Learn (473 px, 261 px visual). Secondary Webflow work outweighs two of the three product cases on a phone, which contradicts the product-first positioning. Fix: cap the mobile preview visual at or below the smallest product-case visual, for example a landscape crop of the existing poster or a shorter portrait. | `src/components/portfolio/PortfolioCreativeWork.astro` (base `picture` rule `inline-size: min(60%, var(--space-48))`) | CSS only, one file |
| V2 | Backlog | The poster image is not a launch target (cursor `auto`, click does nothing). R27 makes the demo surface itself the interaction. Make the poster a pointer-only alias of the existing button: no second tab stop, same accessible name. | `PortfolioCreativeWork.astro` / `PortfolioPlayer.astro` | Small |
| V3 | Backlog | Desktop playback stays inline at 400 × 250 px, so a 1440 × 900 recording plays at 28% scale. Body text in Common and Scrib3 is unreadable inline. Native fullscreen is available. Owner decision whether to offer a larger desktop playback state. | `PortfolioCreativeWork.astro` `[data-playing] video` | Design decision |
| M1 | Backlog | Common desktop frame 0.00–0.50 s is an empty white page with only the logo. Pressing "Watch demo" jumps from the image-rich poster (1.12 s) to blank white. Fix: start trim of about 0.5 s on the existing MP4 (still one continuous fragment) and shift the poster offset. | `public/media/creative-work/common-desktop.mp4`, `src/data/creative-work-media.json` | Re-encode, no recapture |
| M2 | Backlog | Common mobile poster (0.20 s) is a small uppercase list plus a text headline. The same MP4 has stronger frames at 8.0 s (green type on black) and 19.5–20.0 s (Madonna project). | `common-mobile.webp` | Poster re-extract |
| V4 | Backlog | Clip durations (16–24 s) appear nowhere before playback, in text or in the accessible name. Product players do show them. The source deliberately disables them for Creative work (`creative ? undefined : clipDuration(clip)`). | `PortfolioPlayer.astro:34` | Trivial |
| D1 | Backlog, documentation | `src/copy/about.ts:35` cites `ia/authorization-copy.md` as the source, but that file still says Kazakhstan, UTC+5. The rendered "Armenia (UTC+4)" is recorded as owner-verified on 28.10.2026 in `cv/fact-sheet.md`. Update the stale source document or the comment. | `ia/authorization-copy.md`, `src/copy/about.ts:35` | Text |
| S1 | Post-release backlog | 8 npm advisories. None has a runtime surface in a static build (see below). Resolving them requires an Astro 5 → 7 major migration. | `package.json` | Separate stage |

Everything else from ChatGPT's five hypotheses and Codex's open questions is answered in [FINAL-VISUAL-REVIEW](FINAL-VISUAL-REVIEW.md) and [MOTION-REVIEW](MOTION-REVIEW.md).

## What I verified, and how

### Independently verified (by me, in this stage)

| Area | Result | Evidence (private root) |
|---|---|---|
| ZIP integrity | SHA-256 `7bd48ddb…0224c71` matches; **823/823** manifest entries re-hashed OK (manifest is CRLF; verified after stripping `\r`) | `logs/`, `zip/` |
| Served build = tested build | `dist` byte-identical to Codex's `testedInventory` and `finalInventory` (1 082/1 082, 0 extra). Build B differs from A in exactly two files, `index.html` and `ru/index.html` | `scripts/verify_dist.py` |
| MP4 identity | The six Creative work MP4s are identical in Git `afb87b98`, in the ZIP and in what the server returns | — |
| Metadata | H.264, yuv420p, 25 fps, desktop 1440 × 900 and mobile 390 × 844, total 125.20 s; matches the media inventory | — |
| Low-motion intervals | My own frame-difference pass (96 × 60 grey) reproduces Codex's 0.22 windows exactly. It also finds two windows Codex did not list: Synk desktop 12.08–16.40 s and Common desktop 5.08–6.64 s. Both were then judged on actual frames | `motion-energy.json` |
| Frame inspection | 0.5-second contact sheets for all six clips, full-resolution frames at the suspect timestamps, posters, and 1:1 and 3× text crops | `evidence/motion/`, `evidence/frames/`, `evidence/posters/` |
| Home geometry | A/B × EN/RU × 1440/390/360: horizontal overflow 0 everywhere, first case in the first fold everywhere, Creative work share as measured | `evidence/browser/capture-results.json` |
| Creative work interaction (Chromium) | Poster click does nothing (H3). No duration shown (H4). Expansion at 390 adds +331 px with a 91 px scroll compensation, and the video then fills 98–844 of 844 px. Close returns focus to the launch button. 0 MP4 requests before an action | same |
| Group pausing | Starting a second clip pauses the first: Chromium, Firefox and WebKit | `evidence/browser/smoke-results.json` |
| Error → Retry | Chromium and Firefox via a routed 404. WebKit with a real missing source, since Playwright WebKit on Windows does not route media requests: error shown, label switches to Retry, Retry plays the correct source at 390 and 1440, focus moves to the video | `scripts/webkit404.mjs`, `scripts/webkit-retry.mjs` |
| Case routes | 6/6 EN/RU case pages return 200 with 0 JS errors and 0 broken internal links, and the first product player plays | `smoke-results.json` |
| Home links | 18/18 internal links from Home EN/RU return 200 | `capture-results.json` |
| 30 review videos | 30/30 links return 206; 30 distinct SHA-256 values | `logs/videos-30-status.txt` |
| Reference parity | R18, R22, R27, R28 and R29 originals opened and compared with candidate captures | `evidence/boards/` |
| Dependency advisories | `npm audit`: 8 in total, 6 in production dependencies. Build is `output: 'static'` with no adapter | `logs/npm-audit*.json` |
| About copy | Rendered EN/RU text extracted; Work authorization traced to its source and its provenance | `evidence/browser/about-text.txt` |
| B02 | Four canonical frames identified by SHA-256; an earlier, superseded set distinguished; 0 references in public `dist` | `evidence/b02/` (private) |

### Verified by Codex and supported by evidence (not repeated)

- 36/36 launch and recovery runs, 12/12 group isolation and 18/18 resize/orientation runs across three engines. My targeted reruns of group pausing and recovery agree.
- axe: 0 violations in 24 states.
- Learn replacement coverage: 110/110 route checks and 4 CTA reloads. Legacy `verify:learn` fails identically on base and candidate (`Expected one Learn card link in Home supporting work`). It asserts the pre-4.2 Home composition, so this is a stale test, not a regression. Classification: **SUPERSEDED / BACKLOG**, agreed.
- 992 prior media and prototype hashes are unchanged since Stage 10.4.4.
- Six full 1× Chromium playbacks with 0 dropped decoded frames. This is a decoder measurement, not human viewing.

### Dependency advisories: severity and release relevance

| Package | Severity | Path | Relevance to this release |
|---|---|---|---|
| astro 5.18.2 | critical (aggregate of 13 GHSAs) | direct | **Low.** Server islands, SSRF in error-page fetch, the `@astrojs/node` image endpoint and the reflected-XSS cases need a server runtime. This site is `output: 'static'` with no adapter. The build-time XSS cases (`define:vars`, spread attributes, dynamic tags) need untrusted input, and all content is owner-authored. The AVIF RCE case applies to build-time processing of untrusted images, and only the owner's assets are processed. |
| sharp (via astro) | high | transitive | Low: build-time only, owner's assets |
| zod, zod-to-ts | high | transitive | Low: memory exhaustion while validating oversized input at build time |
| esbuild | low | transitive | Dev server on Windows only; not in production |
| fflate, satori | moderate | direct | Build-time OG generation from owner strings |
| smol-toml | moderate | transitive, dev | None |

The full fix path is `astro@7.4.14`, a semver-major migration. That belongs in its own post-release stage with a full regression run, not in this gate.

### Owner action required

Portrait A/B · About facts · B02 publication · human playback of 30 videos at 1× · physical iPhone Safari · release decision. Details are in [OWNER-DECISIONS](OWNER-DECISIONS.md).

### NOT RUN

| Item | Why |
|---|---|
| Human viewing of the 30 videos at 1× | I inspected decoded frames, contact sheets and full-resolution stills. That is frame inspection, not continuous human viewing. |
| Physical iPhone Safari | No device. Playwright WebKit on Windows is a different engine build and does not count. |
| External human Design Lead review | This is an AI review. It is not a substitute and is not claimed as one. |
| Live-site re-crawl of Synk, Common and Scrib3 | Not needed. Codex's source recordings, animation map and shot lists were sufficient to judge fidelity, and no fidelity defect called for a fresh visit. |
| Mobbin / SCRN | Not needed. No evidence gap required new references. |

## Hiring-manager pass (5–7 minutes)

Desktop journey, EN: Home → Partner Portal → Agent Ops → Learn → Creative work → About.

- **Positioning.** The H1 "Product designer who turns design decisions into working interfaces" plus the three-verb subline makes the role clear within five seconds. CV and Email sit in the first fold.
- **Partner Portal (flagship).** It leads Selected work with the largest visual (700–826 px) and real product UI, and it stays in the first fold at every width. Strongest piece.
- **Agent Ops.** A distinct visual language, with a commitment-review quote card that conveys domain thinking at a glance.
- **TRASSIR Learn.** A smaller card with a clear task framing. Of the three cases it gets the least visual weight, which is also why V1 matters on mobile.
- **Creative work.** On desktop it reads as range, not as the main offer: three compact equal columns at 19% of Home height, with an honest "Design & Webflow development" credit. On mobile it currently competes with the cases (V1).
- **About.** 214 words in EN. Role, approach with one evidenced example, authorization, design-to-code and AI use. Lean and hiring-focused. See FINAL-VISUAL-REVIEW §About for two minor notes.
- **Credibility.** Dates, "synthetic data" labels and "rework 2026" are stated plainly. No inflated outcome claims spotted.
- **Craft.** Consistent typographic system, restrained colour, correct focus handling, no layout overflow. Pacing between sections is calm.

On balance, product design clearly dominates on desktop and is diluted on mobile until V1 is fixed.

## Limitations

- Captures used Chromium with `reducedMotion: 'reduce'` for geometry and default motion for interaction probes. My first section capture showed an empty Scrib3 poster. That was lazy loading during a fast scroll pass, and a recheck in three engines showed all posters load once in view.
- Mobile captures use a DPR of 2 in emulation. The source mobile recordings are 390 × 844 at 1×, so on DPR-3 phones the expanded playback is upscaled about 2.65×. Fine text stayed legible in my 3× crop, but this should be confirmed on the physical iPhone.
- Durations and timestamps refer to the published MP4 timebase (25 fps).
