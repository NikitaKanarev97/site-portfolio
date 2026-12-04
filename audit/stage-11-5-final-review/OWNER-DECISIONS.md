# Stage 11.5 · Owner decisions

Each item needs a written owner answer, with a date. An AI reviewer cannot close any of them.

## 1. Home portrait: A or B

Recommendation: **B**, see [PORTRAIT-DECISION](PORTRAIT-DECISION.md). Answer: `A` / `B`.

## 2. About facts: confirm or replace

Current EN copy (`src/copy/about.ts:36–40`): *"Russian citizen, currently based in Armenia (UTC+4). I'm open to relocation — visa sponsorship required. Until then I'm available for remote work, and I'm flexible about the contracting arrangement: happy to work through whatever setup your company uses. My afternoons overlap with the European morning — four to five hours of shared working time, more if the team is flexible."*

RU About has no such section, and this stage keeps it that way.

| Fact as currently published | Confirm? | If not, the exact replacement |
|---|---|---|
| Citizenship: Russian | ☐ | |
| Current residence: Armenia | ☐ | |
| Time zone: UTC+4 | ☐ | |
| Relocation: open, visa sponsorship required | ☐ | |
| Remote availability: available now | ☐ | |
| Contracting: flexible, works through the company's setup | ☐ | |
| Overlap: afternoons overlap the European morning, 4–5 hours | ☐ | |
| Same facts in the OG footnote ("Armenia, open to relocation") and meta description ("Based in Armenia, available remotely") | ☐ | |

Note: `cv/fact-sheet.md` already records "Current location: Armenia" as owner-verified on 28.10.2026, and `ia/authorization-copy.md` is stale (Kazakhstan, UTC+5). Confirming here closes the loop. The stale document should then be updated (D1).

## 3. Historical B02: publish or not

**Exact assets: four files, canonical set from Stage 10.4.1.** They live outside Git in `D:/Claude-projects/Site-portfolio-stage-10-4-1/.tmp/owner-review-media/`, with manifest `.tmp/owner-review-media.json`.

| ID | Generation | Source | Size | SHA-256 |
|---|---|---|---|---|
| `history-l1-catalog` | 2024, cabinet before the owner | `pages-default/Каталог(список).png`, 01.11.2024 | 2690 × 1005 | `0b4561d0cebbeddff3f0fa3147b4ddfc8120719f03cdefa8c57ffcce025332a4` |
| `history-l1-cart` | 2024 | `pages-default/Корзина.png` | 2130 × 1185 | `63c90f89c00df384e79c4b84f28433078e5aa151c74a16974335c6834f2c6463` |
| `history-l2-catalog` | 2025, production design | Figma `DSSL-b2b-V2` · CATALOG . LIST `2551:6288` @2x | 2230 × 1490 | `f9f35b7029def298ef67c190c764fb8941470e44c8e59b79ad21dc31b6ca8ee4` |
| `history-l2-cart` | 2025 | Figma `DSSL-b2b-V2` · CART `2694:18100` @2x | 1600 × 1690 | `555becfdbf6848039364df4b8605891d6a5d8ae4eba23b89624a6ff1a29e96ec` |

Do **not** confuse these with the earlier Stage 10 copies in `D:/Claude-projects/Site-portfolio-stage-10/.tmp/owner-review-media/`. Those have the same file names but different crops, sizes and hashes (gen-2 frames there are 1440 × 900 production shots), and they are superseded.

What is visible, checked on the pixels: gen 1 shows DSSL warehouse names and product codes, with prices hidden. Gen 2 shows demo prices from the mock-up and placeholder product names. No person's name, balance or order number appears in any of the four crops.

Status in the candidate: 0 files and 0 references in public `dist`. The block renders only in the owner build (`STAGE10_OWNER_REVIEW=1`).

Decision required for **each** frame: publish / publish with mask / do not publish, plus confirmation that showing DSSL interface material does not breach obligations to DSSL. Handing files over for review is not permission.

Reviewer's view: the case already stands without B02. If permission is uncertain, **do not publish**, and keep the textual three-generation history that is already public.

## 4. Optional corrections

Approve, defer or reject each one. None of them is required for release, but V1 is recommended.

| ID | Change | Recommendation |
|---|---|---|
| V1 | Cap the mobile Creative work visual at or below the product-case visuals | Approve before release |
| M1 | Trim 0.5 s from the start of Common desktop | Approve (cheap) |
| M2 | Common mobile poster from 8.0 s or 19.5–20.0 s | Approve (cheap) |
| V2 | Poster click launches playback | Defer or approve |
| V4 | Show clip duration | Defer or approve |
| V3 | Larger desktop playback | Owner taste; defer |
| D1 | Update the stale `ia/authorization-copy.md` | Approve after item 2 |

## 5. Release

See [RELEASE-CHECKLIST](RELEASE-CHECKLIST.md). Status: **NOT AUTHORIZED**.
