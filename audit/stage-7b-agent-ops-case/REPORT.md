# Stage 7B · Agent Ops Console — compact portfolio case

**READY FOR INDEPENDENT REVIEW** · 02.12.2026 · executor Claude. Not self-accepted. Main untouched, no merge, no deploy, no Figma.

## Git

| | SHA / ref | Why |
|---|---|---|
| Site base | `a3cb4ab7ee0865d53fdf7ad5961085b75a237f37` (`codex/stage-7b-0-agent-ops-case-preparation`) | Newest site commit on an independently accepted line. Its runtime equals Stage 6.2 `cae5b97e` (ACCEPTED WITH BACKLOG, 02.12): `git diff cae5b97e a3cb4ab7 -- src public scripts package*.json astro.config.mjs ds tsconfig.json` is empty; only docs and `vercel.json` differ. It contains the A+ shell, Partner Portal flagship and Learn. `main` (`368fcd71`) predates the shell and was not used. |
| Not used as base | `codex/stage-7b-1-agent-ops-case` `61c761f5` | A parallel Codex implementation, status IMPLEMENTED — not accepted. Left untouched. |
| Branch | `claude/stage-7b-agent-ops-case` | Added to the Vercel guard (`"claude/stage-7b-agent-ops-case": false`); other branches' entries unchanged. Config guard ≠ deployment history: no claim of zero deploys. |
| Product (frozen) | Agent-ops-console `1f18f04a479355d12124ddff6af67a2b3107a139` | G7.1.1, ACCEPTED WITH BACKLOG per the Stage 7B brief. No product change. |
| Evidence source | `aaa9eb6f5ba46f67c952ca08456fcdef76a64e2e` (links `6daf136`) | Every still and both clips are read with `git show aaa9eb6:<path>` and matched to the SHA-256 in the 7A `ASSET-MANIFEST.md` (30/30). |
| Site candidate | `e67d8fd29a130c6350dc104c9cbf5434907c6e99` | Case, copy, route, Home entry, guard, scripts, logs. The next commit adds [EVIDENCE-LINKS.md](EVIDENCE-LINKS.md) and report link fixes only (docs, no runtime change). |

## Route

`/work/agent-ops-console/` · `/ru/work/agent-ops-console/`, in the existing local review runtime only, like the other A+ cases:

```
python audit/stage-7b-agent-ops-case/build-review-media.py <Agent-ops-console checkout> <private dir> <Stage 6.2 allowlist>
PORTFOLIO_LOCAL_REVIEW=1 PORTFOLIO_MEDIA_MANIFEST=<private dir>/review-allowlist.json npx astro dev --port 4372
```

The allowlist is the accepted Stage 6.2 list (48 entries, unchanged) plus 30 Agent Ops entries. The production build exports no Agent Ops route and no media (`grep -rl agent-ops-console dist` → 0).

## What changed

| File | Change |
|---|---|
| `src/components/portfolio/PortfolioAgentOps.astro` (new) | The case. Reuses header, context strip, `PortfolioMedia`, `PortfolioPlayer` unchanged; own composition: hero → queue + evidence steps + Clip 5 → verdict states + lifecycle steps + Clip 6 → Approvals → three decisions → next/contact. [Composition map](../../ds/screens/agent-ops-case.md) |
| `src/copy/agent-ops-case.ts` (new) | EN/RU copy, separate from composition |
| `src/review/AgentOpsCase.astro` (new), `astro.config.mjs` | Review-only route injection, next to the existing `/_review/` specimen |
| `src/components/portfolio/PortfolioHome.astro`, `src/copy/portfolio.ts` | Home → More work: the existing Agent Ops row becomes a link and shows the A3 still, like the Learn row. Order unchanged: Partner Portal first, Agent Ops, Learn |
| `vercel.json` | Guard entry for this branch |
| `ds/screens/agent-ops-case.md`, `PLAN-CHATS.md`, this folder | Composition map, plan rows 7A/7B, report, scripts, logs |

No change to shared CSS, tokens, motion, other cases or product code.

## Story and editorial decisions

- **Lead with A3.** The opening is title → one-sentence lead → A3 Run Detail with the source open → facts. At 1440 the run is in the first fold (commitment and finding visible); on 360/390 a native phone crop (commitment → finding with source → highlighted turn) starts in the first fold.
- **Exactly how the reviewer connects the evidence**: a numbered list beside Clip 5: Commitment “We’ll return the duplicate charge within 5 days.” → Finding “Commitment without a source” → Turn “Agent, 09:20” → Source “KB-118 …”. The same device sits beside Clip 6 for the verdict lifecycle, so neither clip is needed to understand the case.
- **Decision and recovery**: A5 (Undo in Submit’s place, 8 s) and A6 (draft restored, editable) as two full-width strips; Clip 6 manual. One recorded outcome is step 4. The only gesture clause: “the second half of a double-click is ignored there”. No absolute claims.
- **Approvals** shorter, as the second checkpoint: the text names the Shift Lead (not the Reviewer), A9 shows basis + proposed consequences, A10 Final check states the account change and the customer message before Confirm. m1 not used; A8 Correction not used.
- **Close**: three decisions grounded in the frames, no lessons, no feature grid, no impact claims.
- **Length**: 444 visible words EN / 395 RU including captions, steps and navigation; 6 stills, 2 optional clips. Reading-time target (1–2 min) is editorial, not measured.
- **Framing**: “As I’d design it now”, synthetic data, nothing sent or paid. No role title, dates, employer, research, metrics. The brief’s NDA sentence conflicts with DIRECTION §11.2 (owner, 28.11: no provenance/NDA line for Agent Ops), which takes precedence per CLAUDE.md. It is one copy line away; see [OWNER-INPUTS.md](OWNER-INPUTS.md) O2.
- **RU**: RU stills only; the two EN clips carry «Видео на английском». RU title avoids «ИИ-агента»: the hyphen either broke the line or, made unbreakable, overflowed 360 px together with the site typograph’s tail binding.

## Source mapping

Root `audit/stage-7a-final-refinement/7a-6-1-final-interaction-closure/` at `aaa9eb6`. Crops are in CSS px of the 2× captures, lossless WebP, no scaling or retouching. Full machine record with every source and output SHA-256: [SOURCE-MAP.json](SOURCE-MAP.json); recipe: [build-review-media.py](build-review-media.py).

| Asset (per locale) | Shortlist | Source | Crop |
|---|---|---|---|
| `agent-hero` / `-full` | A3 | `screenshots/desktop/p3-run-detail-evidence-{loc}-1440(.png, -full.png)` | none |
| `agent-hero-mobile` | A3 | `screenshots/mobile/p3-run-detail-evidence-{loc}-390-full.png` | EN 0,260–390,838 · RU 0,260–390,898 |
| `agent-queue` / `-mobile` | A1 | `screenshots/desktop/p2-review-queue-expanded-{loc}-1440.png` · `mobile/…-390.png` | 0,0–1440,620 · none |
| `agent-pending` / `-mobile` | A5 | `screenshots/states/state-verdict-pending-{loc}-{1440,390}.png` | 40,535–1400,835 · EN 0,345–390,725 / RU 0,318–390,725 |
| `agent-restored` / `-mobile` | A6 | `screenshots/states/state-draft-restored-{loc}-{1440,390}.png` | same as A5 |
| `agent-approvals` / `-mobile` | A9 | `screenshots/desktop/p1-approvals-{loc}-1440.png` · `mobile/p1-approvals-{loc}-390.png` | 0,0–1440,820 · none |
| `agent-final-check` / `-mobile` | A10 | `screenshots/states/state-final-check-{loc}-{1440,390}.png` | 380,250–1060,650 · 0,225–390,625 |
| `agent-clip-evidence` + poster | Clip 5 | `motion/delivery/m2-queue-to-evidence-en-1440.mp4`, `motion/posters/…png` | byte copy, 8.43 s |
| `agent-clip-verdict` + poster | Clip 6 | `motion/delivery/m3-verdict-undo-restore-en-1440.mp4`, `motion/posters/…png` | byte copy, 21.97 s |

No legacy m1/m5, no G7 or interim captures, no third-party or production material. Clip 5 opens on the default queue (2 runs) while A1 is the expanded fixture (4 runs); both are canonical 7A captures, and no caption counts runs across them. Desktop clips include the capture script’s pointer indicator (7A motion/INDEX: capture aid, not UI).

## Screenshots (private, not in this public repo)

The site repository is public and Agent-ops-console is private (anonymous GitHub request → 404). Per DIRECTION §7.1 and the A+ review convention (media outside the checkout, served by hash-checked allowlist), every PNG stays in **`D:/Claude-private/Stage-7B-agent-ops-case/evidence/`**: 56 BEFORE + 66 AFTER, SHA-256 in [logs/private-evidence-manifest.json](logs/private-evidence-manifest.json). This is a deliberate deviation from “save to audit/…”: putting product frames here would publish them.

| What | Files in `evidence/` |
|---|---|
| BEFORE · case absent | `before/before-work_agent-ops-console-{1440,768,390,360}-fold.png` and `ru_…`: **404 in both locales** on the accepted base. No legacy case was used as baseline (the `main` page predates the shell and is withdrawn by the 18.11 decision) |
| BEFORE · Home | `before/before-home-*`, `before-ru-*`: Agent Ops listed as text only |
| AFTER · case, first fold + full page | `after/after-work_agent-ops-console-{1440,390,360}-{fold,full}.png`, `-768-fold.png`, same for `after-ru_…` |
| AFTER · Home | `after/after-home-*`, `after-ru-*` |
| Phone detail per media pattern | `after/after-{work,ru_work}_agent-ops-console-390-detail-{hero,steps,strip,dialog}.png` |
| Media fallback | `after/fallback-en-1440-full.png`, `fallback-ru-390-full.png` |
| Other cases, BEFORE/AFTER | `{before,after}/…-others-*`: Partner Portal and Learn |

## Checks on this candidate

| Check | Command | Result |
|---|---|---|
| Typecheck | `npm run check` | 0 errors, 0 warnings ([result lines](logs/site-checks.md)) |
| Lint | — | none configured in this repository |
| Production build | `npm run build` | exit 0, 25 pages, same as Stage 6.2 ([log](logs/build.log)) |
| Content rules | `npm run check:content`; `node scripts/check-public-content.mjs --dist <rendered review pages>` | 0 findings in built HTML and in the 4 rendered review pages ([result lines](logs/site-checks.md)) |
| Scoped CSS · harmony | `npm run check:css` · `npm run check:harmony` | exit 0 · exit 0 ([result lines](logs/site-checks.md)) |
| Layout probe | `node capture.mjs …`: EN/RU × 1440/768/390/360, Home + case | 200, all images loaded, no horizontal overflow, 0 console errors ([after](logs/probe-after.json), [before](logs/probe-before.json)) |
| Interaction smoke | `node smoke.mjs …`: EN/RU × 1440, 360, 360 reduced motion | **124/124** ([smoke.json](logs/smoke.json)): Home → case; no autoplay (no src, paused, muted, `preload=none`); Enter plays muted with native controls and focus; pause; pause on leaving the viewport; full-screen control on phone; Clip 6 loads; viewer open, full-size, Escape returns focus; all article controls tabbable, focus outline; language switch keeps the case; All work → `/#work`; Next → Learn |
| Accessibility | `node axe.mjs …`: WCAG 2.0/2.1 A/AA + 2.2 AA, case and Home, EN/RU, 1440/360 | 0 violations in 8 runs ([axe.json](logs/axe.json)) |
| Media fallback | Stage 6.2 allowlist only (no Agent Ops media) | 6 image and 2 video unavailable notes, steps and text intact, no overflow ([log](logs/media-fallback.json)) |
| Other cases unchanged | BEFORE/AFTER, same runtime, both locales, 4 widths | Partner Portal and Learn **28/28 pixel-identical** ([log](logs/regression-other-cases.json)) |

Not run, per brief: Agent Ops product tests, historical site matrices, media re-encodes, external motion research.

## Limitations

- Clips were not watched continuously at 1× by a person; automated playback reached `t > 0.3 s` and `readyState 4` only.
- Chromium only (Playwright); no physical iPhone, no screen reader.
- Reading time is an editorial estimate.
- “Open full-size” on the queue, verdict and Final check crops opens the crop, not the full frame; the hero opens the full-page Run Detail.
- Approvals desktop and phone frames show different synthetic requests (Nordwind $980 / Helio 340 USD in Final check); captions name no request.

## Product backlog (separate, no new product iteration)

Physical iPhone / VoiceOver · continuous human 1× playback · Q2-D dynamic parity not verified · strict WebKit dev-harness race (not shown to be a product issue) · inherited suites not re-run on `1f18f04` · minor layout/policy items (G7-B1, B3, B4, F1, F7, X-1, X-2) · OD-1/OD-2 need the owner before any threshold change (350 ms / 100 CSS px kept).

[Owner inputs](OWNER-INPUTS.md) · [Evidence links](EVIDENCE-LINKS.md) · [Composition map](../../ds/screens/agent-ops-case.md)
