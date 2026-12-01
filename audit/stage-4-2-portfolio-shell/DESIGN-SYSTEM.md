# Stage 4.2 · Design system

A+ keeps the Stage 4.1 A hierarchy and uses C’s wider evidence field. White, ink and tomato use the existing semantic colors. Onest remains the Latin and Cyrillic font. The NK mark, existing contact destinations, language URLs and canonical metadata are reused. The portrait stays on About. Moving it beside the name like the baseline would add an object to the first scan while the flagship needs the space.

| Role | Contract |
|---|---|
| Canvas and copy | White canvas, `--text-default` #1B1B18, `--text-subtle` for supporting copy, tomato `--text-link` #D43220. Caption label stays ink. |
| Measure | `--portfolio-max` 78 rem, gutter min 1.25 rem, one reading column at narrow widths. Learn uses 5 and 7 of 12 tracks at ≥1024. The reading chapter stops at 56 rem, paragraphs at 60 ch. |
| Hierarchy | Fluid Onest intro 34–74 px, case title 34–64 px, section heading 26–44 px, body from existing 16 px role. EN and RU wrap naturally. |
| Spacing | Gutter, lane (24–48 px), rhythm (24–72 px), section (48–96 px) and existing increments for optical alignment. Thin rules mark transitions. Images use the small existing radius. |
| State | The existing tomato focus ring and active treatment carry interaction feedback. Navbar language identifies the current page and names each choice in its own language. Programmatic fragment focus follows matching anchors. |
| Motion | Native page navigation and history, no content entrance animation. Color feedback uses shared hover tokens on fine pointers and stops in reduced motion. Media starts only on explicit Play. |
| Media | Intrinsic dimensions reserve space. Alternate sources switch at the mobile breakpoint. Focusable dialog offers fit and pixel-size viewing, Escape and return to trigger. Captions and unavailable/error text carry the story. |
| Playback | 16:10 poster, no video request before Play, then inline native controls, seek and pause. Leaving the viewport pauses the clip. Error state returns to still and adjacent text. |

`ds/tokens.css` and `src/styles/tokens.css` are identical. Shared typography is defined alongside the original roles. `PortfolioLayout` reuses site metadata and Footer. Portfolio navigation, cover, context/comparison, image and player live in `src/components/portfolio/`. They form a small component set for Home and the two compositions. The loopback specimen shows both evidence sizes, context, comparison, viewer, player and failure states.

The loopback-only route is injected by Astro in dev mode. A public build has no review route or delivery endpoint. The public Home renders the A+ hierarchy with its cleared route links. The pinned public Partner Portal and Learn case implementations continue at their existing routes pending case approval. The review server shows the Stage 4.2 compositions at those paths.

## Local run

Install the lockfile dependencies with `npm ci`. Run ordinary `npm run build` for the public-safe output. To inspect the specimen and case samples, set `PORTFOLIO_LOCAL_REVIEW=1` in the terminal and run `npm run dev -- --host 127.0.0.1`. An optional `PORTFOLIO_MEDIA_MANIFEST` points to a local external JSON allowlist keyed by slot ID, with an absolute file path, intrinsic dimensions and verified SHA-256. The authorized per-slot register is kept with the private evidence. Without an allowlist the review renders unavailable states. The private run never creates a static review output.

**Stage 4.2.3 media keys.** Extend the Stage 4.2 external manifest with `catalog-ru`, `catalog-mobile-ru`, `resolution-ru`, `resolution-detail-ru`, `resolution-poster-ru` and `resolution-video-ru`. The original English keys remain valid. RU reads only its suffixed keys. The full desktop still remains the dialog target at either width. The delivery endpoint supports byte ranges for both MP4s. The RU WebM master and its timing-matched delivery are documented in the private Stage 4.2.3 intake.
