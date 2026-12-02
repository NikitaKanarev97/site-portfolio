# Stage 6.1 · Technical readiness and release safety

**02.12.2026 · PARTIAL.** The compatible dependency patches, Learn verification and regression evidence are ready for independent review. The remaining Astro dependency findings and confirmed public historical access keep release on HOLD. External Hiring Review remains PREPARATION BLOCKED.

| Revision | SHA |
| --- | --- |
| Stage 6 base and original owner-review worktree | `d2e8b1bab4d092a5ad68736f9f03acbd3b22a000` |
| Final tested technical SHA | `9a5acd58869065bf73588276ab3c0a73bc4d81c1` |
| Accepted Stage 5.2.1 runtime | `42401393c8cc00d1107cbf46711624f3cb27e50f` |
| Local and observed public `main` | `368fcd71cd87345ec41071973647dd89e35a1d9a` |

The isolated branch is `codex/stage-6-1-technical-readiness`. The first tracked edit set its exact Vercel deployment rule to `false`. Vercel read-only metadata returned zero deployments for both Stage 6 branches and GitHub's anonymous heads contained neither branch. This work performed zero pushes, merges, deployments, promotions, access changes or external transfers. [Vercel Git configuration](https://vercel.com/docs/project-configuration/git-configuration#gitdeploymentenabled)

## Changed paths

| Path | Change |
| --- | --- |
| `vercel.json` | Exact branch deployment guard |
| `package.json` | Direct build-tool sharp range floor `^0.35.5` |
| `package-lock.json` | Targeted resolved versions and their required subdependencies |
| `scripts/verify-learn-integration.mjs` | Visible Home Learn link, locale URL and click assertion |
| `PLAN-CHATS.md` | Stage 6 acceptance and separate technical status |
| `audit/stage-6-1-technical-readiness/REPORT.md` | This evidence index |

## Reproducible checks

Windows, Node `24.18.0`, npm `11.16.0`, Astro `5.18.2`, Chrome `158.0.8127.89` and Playwright `1.62.1`. The baseline was built from Stage 6's exact lockfile with the branch guard as the sole tracked edit. Exit codes and command logs are in the private evidence.

| Command or gate | Baseline | Technical candidate |
| --- | --- | --- |
| `npm ci --no-audit --no-fund` and both `npm ls` inventories | 0 | 0 |
| `npm audit --json` | 1 · 15 package findings (1 critical, 10 high, 3 moderate, 1 low) | 1 · 8 (1 critical, 3 high, 3 moderate, 1 low) |
| `npm audit --omit=dev --json` | 1 · 12 (1 critical, 9 high, 1 moderate, 1 low) | 1 · 6 (1 critical, 3 high, 1 moderate, 1 low) |
| `npm run build` | 0 · 25 pages | 0 · 25 pages |
| `npm run check` | 0 · 0 errors, 0 warnings, 164 hints | 0 · same diagnostics |
| `npm run check:content`, `check:css`, `check:harmony` | 0 each | 0 each |
| `npm run verify:learn` on public preview | 1 · stale `Missing Learn card` assertion | 0 · 110 page checks, 12 CTA click-and-reload checks |
| Learn card removal with a same-name link elsewhere | — | Harness 0 · verifier fails as expected |
| `git diff --check` | 0 | 0 |
| Owner route and viewer matrix | 10/10 | 10/10 |
| Owner playback to native `ended` at 1× | 30/30 | 30/30 |
| Reduced-motion browser flows | 10 public + 10 owner | 10 public + 10 owner |
| axe WCAG A/AA sampling on three routes | 24 runs, 0 violations | 24 runs, 0 violations |
| Public and owner mode isolation | Local boundary verified | Local boundary verified |

## Dependency remediation

Patched `devalue` 5.9.1 → 5.9.3, `fast-uri` 3.1.6 → 3.1.9, `js-yaml` 4.3.1 → 4.3.2, `source-map-js` 1.2.1 → 1.2.2, `svgo` 4.0.2 → 4.1.0, `undici` 8.10.0 → 8.12.2, `vite` 6.4.3 → 6.4.6 and direct sharp 0.35.3 → 0.35.5. Vite 6.4.6 clears the original high findings and the advisory affecting 6.4.4. npm resolves the targeted lockfile without active overrides. The underlying SVGO selector packages and sharp native binaries moved with their parents. [Vite advisory](https://github.com/advisories/GHSA-8g5g-mxqh-grgj)

| Remaining package | Severity | Chain, use and owner gate |
| --- | --- | --- |
| Astro 5.18.2 | Critical | Direct build and local dev dependency. The verified local output consists of static files. It contains no adapter or dynamic image service. The critical AVIF advisory affects versions below 7.2.8 and other Astro findings require up to 7.4.7. npm proposed 7.4.14. A new local migration task needs owner scope because Astro 7 changes the bundler and compiler. [Critical advisory](https://github.com/advisories/GHSA-26w7-cxv4-gfx2) · [Image endpoint advisory](https://github.com/advisories/GHSA-r3h5-4585-7x3w) · [Astro 7 migration](https://docs.astro.build/en/guides/upgrade-to/v7/) |
| sharp 0.34.5 | High | Astro's nested `^0.34.0` image parser. Fixes span 0.35.0–0.35.5. Trusted build/review inputs and no on-demand image endpoint in the static build bound the observed path. Resolve with the Astro upgrade. |
| Zod 3.25.76 and zod-to-ts 1.2.0 | High | Astro → Zod 3 and Astro → zod-to-ts → Zod 3. npm traces both rows to a Zod advisory fixed at 4.6.6. Configuration and validation are local tooling paths. Test migration with a compatible upstream graph. |
| esbuild 0.27.7 | Low | Astro → esbuild `^0.27.3`. Advisory concerns the Windows esbuild dev-server feature. Fix 0.28.1 crosses Astro's range. Stage 6.1 runs Astro/Vite on loopback. Re-evaluate the parent during migration. |
| smol-toml 1.8.0 | Moderate | Astro and Astro Markdown → TOML parser. Fix 1.9.0. The parser sees trusted project inputs in this build. Track separately or include in the Astro follow-up. |
| Satori 0.33.4 and fflate 0.7.3 | Moderate, dev-only | Satori renders generated images and pins fflate. OpenType also depends on fflate. Fixes start at Satori 0.33.5 and fflate 0.7.5. Resolve both edges and verify generated assets in a tooling follow-up. |

The npm production graph includes the Astro build toolchain because Astro is a direct dependency. The private ledger records all 21 remaining advisory IDs, official affected and patched versions, possible inputs and owner gates. Internet reachability was assessed through the checked local build and review process.

## Learn and visual regression

The old check searched every Home href for a string without the trailing slash. The approved A+ supporting-work row in `PortfolioHome.astro` links to the real locale-specific case with a trailing slash. The new check locates exactly one accessible, visible `TRASSIR Learn` link in that Home section, validates the same-origin locale route and clicks it. All existing prototype, reload, language and CTA coverage runs afterward. The negative control removed the supporting-work row and kept a same-name link elsewhere. It failed at the new assertion. The test passed against both the baseline public build and the candidate public build.

Each owner pass covered EN and RU at 1440, 1024, 768, 390 and 360 CSS px. The browser exercised Home → Partner Portal → decision anchor → all six full-size image viewers → locale switch → Learn → Home. It verified media decode, keyboard focus and Escape return, locale and overflow, console and local network. The public route sequence reaches Learn through the Home link. Both variants were tested with reduced motion, and axe sampled Home, Partner Portal and Learn at 1440 and 390. Public Learn retains its existing public composition.

All 16 matched first/full-page image pairs for Home and Partner Portal at 1440 and 390 are pixel-identical. All 962 public dist files are byte-identical. The captures use Chrome desktop plus mobile viewport/touch emulation. WebKit, native devices, screen readers and external motion parity remain unverified in this stage. Q1 remains PASS, static Q2 remains PASS WITH BACKLOG and motion parity remains PENDING under the earlier independent decisions.

## O2 and owner artifacts

The public build produced zero owner review routes, direct review media URLs, source maps or archives. Eight known Learn demo images match the prior intake inventory; the inventoried private Portal media and original master clips have zero public hash matches. The owner server listened on `127.0.0.1` with its configured default, served all 48 checked manifest entries with matching hashes, and rejected an unrelated Host and unknown ID. The public build succeeded with the review flag set and an intentionally missing manifest path. Local separation and the three production controls were assessed independently.

All three documented production controls returned anonymous 200 with actual image bytes that match the corresponding public Git `main` objects. These exact historical controls are absent from both local Stage 6.1 modes. The P0 access issue remains open across the historical publication surfaces. The private evidence includes exact paths, payload digests, Git history and owner options. O2 calls for owner-approved containment followed by anonymous retests and independent review. O3 and O6 require explicit decisions on crop permission and pilot audience, content and channel.

The original Stage 6 ZIP SHA-256 matched its original receipt and the initial hash. The original launcher validated the accepted runtime ancestry and file equality, checked all manifest entries and served Home and a video on loopback at the original checkout. The Stage 6.1 toolchain requires its own SHA-bound launch instructions. Using Stage 6.1 for a future pilot requires fresh owner review.

## Evidence index

| Private evidence | What it contains |
| --- | --- |
| `logs/baseline-exits.txt`, `logs/after-exits.txt` | Commands, exit codes, rerun and failure records |
| `logs/*audit*.log`, `logs/verified-advisories.json`, `logs/targeted-lock-delta.txt` | Audits, official ranges and resolution differences |
| `logs/*learn-integration.json`, `logs/positive-learn-before-toolchain.json` | Baseline failure, repaired verification and negative control |
| `screens/baseline/`, `screens/candidate/`, `logs/baseline-vs-candidate.json` | Real captures, route/video results and pixel/build comparison |
| `logs/*a11y*json`, `logs/boundary-*.json` and `logs/*-dist.sha256` | Reduced motion, accessibility, local isolation and public build manifests |
| `SECURITY-PRIVATE.md`, `OWNER-DECISIONS.md`, `VERIFY-CANDIDATE.md` | P0, per-advisory ledger, decision matrix and local reproduction |
| Private evidence manifest and review ZIP receipt | File integrity, final branch HEAD, archive scope and hash |

## Progress map

- **Stage 4** · A+ direction retained. Prior motion limitations remain.
- **Stage 5 / 5.2.1** · Partner Portal flagship ACCEPTED WITH BACKLOG. Accepted runtime frozen.
- **Stage 6** · Owner-only pilot preparation ACCEPTED WITH BACKLOG. External Hiring Review PREPARATION BLOCKED, real feedback AWAITING, O2/O3/O6 OPEN.
- **Stage 6.1** · PARTIAL. Technical evidence is ready for independent review. Dependency migration and P0 containment remain open.
- **Stage 7A** · The Agent Ops 7A.4 quality gate handoff at `c7dfd2a` reports READY FOR INDEPENDENT REVIEW. Implementation `6241ef1`. Owner and independent acceptance are unverified here.
- **Stage 8A** · Learn Program B8/G6 closure is unverified. The local Learn main at `e9ac4b0` and recorded origin/main at `64872ab` show previous product work. An accepted Stage 8A Program handoff was unavailable in the checked local evidence.
- **Stage 7B / 8B** · Await the flagship Hiring Review, owner direction and their PF-3 gates, including the applicable product, clip and evidence approvals.
- **Stage 9** · HOLD pending technical closure, permissions, independent review and owner release decisions.
