# Stage 11.6 · Before and after

Both builds were captured in Chromium with the same viewport, device scale, locale and reduced-motion setting. Heights below are CSS pixels. Desktop and tablet used a 900 px viewport height at 1×. Phones used 844 px at 2×. The Stage 11.4 canonical build is the before state. Image and font loading were settled for full-page captures.

| Locale | Width | Home height | Creative work height | Share of Home | First case top | Historical block |
|---|---:|---:|---:|---:|---:|---:|
| EN | 1440 | 3,094 → 3,116 | 591 → 591 | 19.1% → 19.0% | 486 → 508 | 358 |
| EN | 768 | 2,690 → 2,729 | 902 → 902 | 33.5% → 33.0% | 379 → 419 | 763 |
| EN | 390 | 4,799 → 3,772 | 1,890 → 857 | 39.4% → 22.7% | 497 → 504 | 447 |
| EN | 360 | 4,769 → 3,817 | 1,905 → 946 | 39.9% → 24.8% | 525 → 532 | 423 |
| RU | 1440 | 3,141 → 3,163 | 591 → 591 | 18.8% → 18.7% | 486 → 508 | 358 |
| RU | 768 | 2,743 → 2,801 | 902 → 920 | 32.9% → 32.9% | 407 → 447 | 763 |
| RU | 390 | 4,900 → 3,896 | 1,912 → 902 | 39.0% → 23.1% | 525 → 532 | 447 |
| RU | 360 | 4,859 → 3,979 | 1,928 → 1,041 | 39.7% → 26.2% | 525 → 532 | 423 |

The Partner Portal card begins in the first fold throughout the matrix. The approved portrait measures 60 × 80 px at 1440 and 768, and 36 × 48 px at 390 and 360. Horizontal overflow was 0 px in all 16 Home captures. The 768 px two-column preview layout and 1440 px three-column preview geometry remain at their Stage 11.4 dimensions.

## Individual Creative work cards

All cells show before → after with card / image height. At 390 px the product covers retain their existing heights of 700, 350 and 261 px. The secondary visuals are 242 px, with the original 390 × 844 artwork visible in full.

| Locale | Width | Synk card / visual | Common card / visual | Scrib3 card / visual |
|---|---:|---:|---:|---:|
| EN | 1440 | 435 / 250 → 435 / 250 | 435 / 250 → 435 / 250 | 435 / 250 → 435 / 250 |
| EN | 768 | 389 / 205 → 389 / 205 | 389 / 205 → 389 / 205 | 389 / 205 → 389 / 205 |
| EN | 390 | 573 / 416 → 246 / 242 | 595 / 416 → 246 / 242 | 595 / 416 → 246 / 242 |
| EN | 360 | 593 / 413 → 268 / 242 | 593 / 413 → 268 / 242 | 593 / 413 → 291 / 242 |
| RU | 1440 | 435 / 250 → 435 / 250 | 435 / 250 → 435 / 250 | 435 / 250 → 435 / 250 |
| RU | 768 | 389 / 205 → 399 / 205 | 389 / 205 → 399 / 205 | 389 / 205 → 399 / 205 |
| RU | 390 | 595 / 416 → 268 / 242 | 595 / 416 → 246 / 242 | 595 / 416 → 268 / 242 |
| RU | 360 | 593 / 413 → 300 / 242 | 593 / 413 → 300 / 242 | 615 / 413 → 322 / 242 |

## Playback

| Viewport | Before | Expanded |
|---|---:|---:|
| 1440 × 900 | 400 × 250 inline | 1248 × 780 |
| 768 × 900 | 328 × 205 inline | 736 × 460 |
| 390 × 844 | 345 × 746 inline | approximately 346 × 748 |
| 360 × 844 | Inline phone player | 328 × 710 |

Chromium measured 136 × 294 px for a portrait source held through 844 × 390 rotation. The source and native ratio stayed fixed, and the next launch used the applicable breakpoint. The desktop playback comparison uses Common source time 10.00 s and Scrib3 source time 2.60 s in both builds.

## Evidence

Open the private HUB at D:/Codex-private/Stage-11-6-final-portfolio-closure/HUB.html. Full-page and first-fold Home captures, individual Creative work cards, About, product first folds and Partner Portal full-page captures are grouped by build, locale and width. The mobile experiments, historical block comparisons, retry and playback images are linked beside the corresponding states. Raw measurements are in evidence/geometry.json.
