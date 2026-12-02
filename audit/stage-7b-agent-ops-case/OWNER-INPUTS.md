# Stage 7B · owner inputs

The page is built only from known facts and does not wait on these. Nothing below is shown as a placeholder.

| # | Open fact or decision | What the page does now | If the owner answers |
|---|---|---|---|
| O1 | **Role and context of the original work** [O]: what the product was, for whom, when; the owner's title and responsibilities; original constraints | The lead says only “I designed the two places where a person steps in” (supported by DIRECTION §7 and the 7B.0 claim ledger C01). No role strip, dates, employer or team | Add a role/period line to the context strip, as Partner Portal does |
| O2 | **NDA sentence.** The Stage 7B brief asks for “production version not shown given NDA”. DIRECTION §11.1–11.2 (owner decision 28.11.2026) struck the NDA explanation and the provenance line for Agent Ops (variant B), and CLAUDE.md gives DIRECTION precedence unless the owner records a new decision there | The page keeps DIRECTION §7: “As I’d design it now” plus “synthetic data; nothing is sent or paid”. No NDA or production mention | One copy change in `src/copy/agent-ops-case.ts` → `facts[2]`, e.g. EN “As I’d design it now; the production version isn’t shown under NDA.” Record the decision with its date in DIRECTION first |
| O3 | **RU clips.** Use the EN Clips 5/6 on the RU page, or record RU versions | EN clips with the label «Видео на английском»; RU stills throughout. No new capture cycle | Record RU clips at the same SHA and swap two allowlist entries |
| O4 | **OD-1 / OD-2** (350 ms / 100 CSS px double-tap region), pending in 7A | The page says one clause, “the second half of a double-click is ignored there”, true at any threshold. Thresholds stay as frozen in `1f18f04` | No page change unless the behaviour itself changes |
| O5 | **Publication.** The case runs only in local review mode, with media outside the public repository (DIRECTION §7.1) | Production build exports no Agent Ops route or media | Permission record in `evidence-inventory`, then a separate release step (Stage 9) |
