# Stage 4.2 · Portfolio shell

**PARTIAL — independent product visual review needs authorized access to the local evidence.** A+ is the working implementation candidate. PF-3/O1 was approved; 4.1/4.1.1 accepted the editorial foundation with backlog. The prompt authorizes local construction and review. Final visual and release decisions remain owner gates.

- Base `cf42a839ff92f7e7e163e4fcfd04bc6e533b5735` from `research/portfolio-first-strategy`. Main `368fcd71cd87345ec41071973647dd89e35a1d9a`. Implementation branch `codex/stage-4-2-portfolio-shell`. The exact tip and worktree appear in the private handoff receipt.
- Astro static site. `src/pages/index.astro` and its RU mirror use the A+ Home. The case slug router selects two candidate compositions in loopback review mode. Existing About, CV, case routes, sitemap, robots and OG paths are preserved in the static build. `BaseLayout` still supplies localized metadata and the accessibility entry point. Existing legacy layouts retain their routes.
- A+ keeps NK, Onest and the warm tomato accent. The first fold contains the author, role, direct flagship path and contact actions. Media is full-width where dense data needs it. Learn makes the reader chapter a separate reading measure. The name, role and supporting copy reuse their approved sources. Portrait remains on About. Agent Ops is a text position in review mode only.
- `src/components/portfolio/`, `src/layouts/PortfolioLayout.astro`, `src/styles/portfolio.css` and the matched DS token files implement the reusable shell. The dev allowlist and endpoint are defined in `astro.config.mjs` and `scripts/portfolio-review.mjs`. The active branch has an explicit Vercel Git-deployment opt-out as defense in depth.
- Source evidence from Stage 4.1 was inspected in place. The original 4.1.1 archive matched its published size and SHA-256. All 54 manifest size rows and 36 corresponding original copies matched. The separately reported received copy was unavailable, so the earlier discrepancy stays unresolved.
- The proposed plan patch conflicts against the verified base because its context differs. The canonical plan receives the O1 update and 4.1/4.2 sequence by a narrow edit. Later stage entry gates remain as recorded.
- Applied skills were `redesign-existing-projects` and `emil-design-eng`. Browser QA used Playwright with installed Chrome, WebKit and Firefox. QA, screenshots, source receipt and asset register are in the local handoff.

| Gate | Status |
|---|---|
| PF-3 / O1 | Owner approved 28.11.2026 |
| 4.1 / 4.1.1 | Editorial foundation accepted with backlog |
| 4.2 Q1 / Q2 | Independent judgment and owner confirmation pending. Transferable product proof gated. |
| 5 | Partner Portal 4 screens / 3 clips, rights and final editorial copy, continuous independent viewing of clips |
| 6 / O6 | Design Lead and approved recipient/access path |
| 7A / 8A | Product closure in parallel under their respective briefs |
| 7B / 8B | Case writing after Stage 6 and product readiness |
| G7.2 | Q2/Q3 PARTIAL, F27 BLOCKED, continuous independent 1× PENDING. Native Safari, VoiceOver and NVDA NOT RUN. |
| O2/P0 / O3 / O7 / O8 | Release and access plan, historical and asset-level rights, merge and production authorization remain open |
| O4 / O5 | Approvals Q2 PARTIAL and historical reshoot session remain open |
| 9 | Release QA, rights, routing, rollback, separate publication approval |

See [design system](DESIGN-SYSTEM.md), [compositions](COMPOSITION-MAP.md), [benchmark](BENCHMARK.md) and [lead traceability](TEAM-LEAD-TRACEABILITY.md).
