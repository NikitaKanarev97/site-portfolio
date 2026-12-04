# Stage 11.5 · Final visual review

Captures: Chromium, builds A (`:17614`) and B (`:17615`), EN/RU, at 1440 / 390 / 360. First fold, full page and Creative work section for each. Private paths are relative to `D:/Codex-private/Stage-11-5-final-review/`.

## Home hierarchy: measured

| Width | Home EN | Selected work | Creative work | Creative / Home |
|---|---:|---:|---:|---:|
| 1440 | 3 094 px | 1 624 px (52.5%) | 591 px | **19.1%** |
| 390 | 4 799 px | 2 085 px (43.4%) | 1 890 px | **39.4%** |
| 360 | 4 769 px | 2 012 px (42.2%) | 1 905 px | **39.9%** |
| 390 RU | 4 900 px | 2 136 px (43.6%) | 1 912 px | **39.0%** |

Per-item heights at 390 EN, card and visual (`evidence/browser/media-heights.txt`):

| Item | Card | Visual |
|---|---:|---:|
| B2B Partner Portal | 967 | 700 |
| Agent Ops Console | 562 | 350 |
| TRASSIR Learn | 473 | 261 |
| Synk / Common / Scrib3 (each) | 573–595 | **416** |

At 1440 the order is correct: Agent Ops and Learn cards are 518 px with a 300 px visual, and Creative items are 435 px with a 250 px visual.

**Finding V1.** On a phone each secondary Webflow project gets a larger visual than Agent Ops or Learn. The section is about 2.2 screens of three stacked 192 × 416 portraits inside full-width grey fields. The issue isn't that Creative work exists. It's the hierarchy inversion against the two smaller product cases. Stage 11.4 already reduced the section from 2 455 to 1 890 px, but it stopped above the product-case scale.

## The five ChatGPT hypotheses

| # | Hypothesis | Result | Evidence | Recommendation |
|---|---|---|---|---|
| 1 | Creative work is about 39% of Home at 390 | **Confirmed.** 39.4% EN, 39.0% RU, 39.9% at 360. Each item is taller than Agent Ops and Learn | `capture-results.json`, `media-heights.txt` | V1: cap the mobile visual at or below the smallest product visual (≤ 260–300 px) |
| 2 | Common mobile could use a more expressive poster | **Confirmed visually.** The poster is a list plus a headline, with the image cut off | `evidence/posters/mobile-posters.png` | M2: re-extract at 8.0 s or 19.5–20.0 s |
| 3 | Clicking the poster does not launch playback | **Confirmed.** Cursor `auto`, 0 MP4 requests, no `data-playing` (EN/RU, 1440/390) | `capture-results.json` → `posterClickStartsPlayback: false` | V2: pointer-only alias of the button; keep one tab stop |
| 4 | Durations are not visible | **Confirmed.** Not in text, not in `aria-label` ("Watch demo: Common"). Product players include it. Disabled in source by `creative ? undefined : clipDuration(clip)` | `PortfolioPlayer.astro:34` | V4: show it like product players do |
| 5 | Expanded mobile playback causes too much layout movement | **Partly confirmed, not a defect.** +331 px section growth, 91 px scroll compensation, video 345 × 746 fills 98–844 of the 844 px viewport, user-initiated, focus moves to the video, and Close returns focus to the button. That is the expected behaviour of an expand pattern | `evidence/boards/mobile-expand-390.png` | Keep |

## Section craft

**Desktop, 1440.** Three equal columns with title, credit, a 400 × 250 poster with a 1 px border, a "Watch demo" / "Live site ↗" row and a caption. Alignment, spacing and border treatment match the case cards. Visual rhythm across the row: Synk is warm and bold, Common is white and editorial, Scrib3 is black and bold, which reads as three distinct languages. Common is the weakest poster in the row but acceptable. **Ready.**

**Mobile, 390/360.** Readability, spacing and 44 px action targets are good. The 60%-width portrait inside a grey field reads as a phone frame. It's tidy, but V1 applies.

**Affordances.** "Watch demo" with a red play glyph is clear. "Live site ↗" has the right external glyph but opens **in the same tab** (`target` is not set). That's a common and defensible choice for a portfolio, because the back button returns. Flagged for owner awareness only.

**Focus and scroll.** After launch, focus moves to the `<video>` and it is scrolled into view with `nearest`. After Close, focus returns to "Watch demo". Group pausing works in all three engines. Good.

**Playback size (V3).** On desktop the video plays in place at 400 × 250. Native fullscreen is available, but the inline size makes body text in Common and Scrib3 unreadable and makes Scrib3's black intro read as an empty box. Owner decision: keep inline (fine as a teaser plus "Live site"), or offer a larger playback state.

## Reference parity (originals inspected)

| Ref | What the original shows | Candidate | Parity |
|---|---|---|---|
| R18 (390 full) | Primary product cards large; secondary works compact, shorter than the primaries | 1440: yes. 390: **inverted** (secondary taller than two primaries) | **Partial.** Desktop matches, mobile doesn't (V1) |
| R22 (1440 full) | Practice range as one compact horizontal strip under the intro | Three-column row at 19% of Home | Desktop: yes, in spirit |
| R29 (1440 archive) | Additional work as dense text rows | Not adopted; candidate keeps visual previews | Not required. Valid alternative |
| R28 (demo first) | Primary action placed directly with the result | "Watch demo" and "Live site" directly under each poster | **Yes** |
| R27 (craft) | The demo surface itself is the interaction | The poster is inert | **No** (V2) |

Codex's REFERENCE-MAP states that R18, R29 and R22 "confirm compact presentation". That holds at 1440 and not at 390.

## Selected work vs Creative work

Desktop: the relationship is right. Creative work is clearly a range section under a heavier Selected work, with an honest credit ("Design & Webflow development") and no claim of product impact. Mobile: the relationship is right in order but wrong in weight (V1). After V1, I expect the 390 share to drop to roughly 25–28%.

## About

| Check | EN (214 words) | RU (126 words) |
|---|---|---|
| Role | "I'm a product designer. I design tools people use at work…" First sentence. Clear | Same. Clear |
| Approach | "Working with constraints" plus one concrete Partner Portal decision and a link to the catalog | Same |
| Implementation | "From design to code": prototypes in the browser plus Webflow sites. Thin (two sentences) but true, and it now connects to Creative work | Same |
| Evidence | One deep link (Partner Portal catalog) | Same |
| Authorization | Present (see below) | **Absent by design** (`authorization: null`) |
| Repetition | Two slogan triplets back to back ("Understand first. Then design." and "Research. Design. Build.") | Same pattern |

Assessment: hiring-focused and lean. Two optional notes for the owner, not required:

1. The two slogan blocks say similar things. Keeping one would tighten the intro.
2. "From design to code" could link to a working prototype, the same way the constraints section links to Partner Portal. Only with an existing link; no new claims.

### Exact current Work authorization copy (EN)

Source: `src/copy/about.ts:36–40`, rendered on `/about/`:

> **Work authorization**
> Russian citizen, currently based in Armenia (UTC+4). I'm open to relocation — visa sponsorship required. Until then I'm available for remote work, and I'm flexible about the contracting arrangement: happy to work through whatever setup your company uses. My afternoons overlap with the European morning — four to five hours of shared working time, more if the team is flexible.

Other rendered residence strings in EN:

- OG/meta footnote on 14 pages: "B2B product design · Armenia, open to relocation" (`src/copy/og.ts:66`, `site.footer.location`).
- Meta description on 2 pages: "…Based in Armenia, available remotely." (`src/copy/home.ts:47`).
- `home.ts:67` holds "Armenia (UTC+4) · remote now, open to relocation with visa sponsorship." (authorization line).

RU pages render no residence or authorization copy.

**Provenance (D1).** The code comment cites `ia/authorization-copy.md`, which still says Kazakhstan, UTC+5. "Armenia (UTC+4)" came in with commit `ad79a4e8` (28.09.2026) and is recorded as **VERIFIED, owner instruction 2026-10-28** in `cv/fact-sheet.md`. The rendered copy is therefore supported, and the cited source document is stale. I have not changed any text.
