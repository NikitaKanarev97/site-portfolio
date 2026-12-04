# Stage 11.5 · Home portrait A/B

Identical conditions: same Chromium, same viewport, reduced motion, images settled. A = `:17614` (canonical, no portrait), B = `:17615` (`PORTFOLIO_REVIEW_HOME_PORTRAIT=1`). B differs from A in exactly two files, `index.html` and `ru/index.html`.

Side-by-side boards (private): `evidence/boards/portrait-{en,ru}-{1440,390}.png`.

## Measured

| | A · 1440 | B · 1440 | A · 390 | B · 390 |
|---|---:|---:|---:|---:|
| Portrait | — | 60 × 80 beside the name | — | 36 × 48 beside the name |
| H1 top | 150 | 172 (+22) | 126 | 132 (+6) |
| First case card top | 486 | 508 | 497 | 504 |
| First case in first fold | yes | yes | yes | yes |
| Home height EN | 3 094 | 3 116 | 4 799 | 4 805 |

## Criteria

| Criterion | A | B |
|---|---|---|
| Immediate understanding of the role | Same H1 and subline | Same |
| Personal identity and trust | Name only | Name plus face. A hiring decision is a decision about a person; the face is the cheapest trust signal on the page |
| First-fold composition | Purely typographic, very clean | The small portrait anchors the name line and doesn't compete with the H1 |
| Flagship visibility | In the first fold | In the first fold (+22 px / +6 px) |
| Hiring relevance | Neutral | Matches recruiter expectation (R22 and R37 place the portrait beside the name) and matches About, which already uses the same photo |
| Visual distraction | None | Minimal. Neutral background, head-and-shoulders, small |

## Recommendation: **B**

B adds a human anchor at a cost of 22 px on desktop and 6 px on mobile, keeps the flagship case in the first fold at every width, and makes Home consistent with About. The 11.3 reviewer reached the same conclusion independently. A remains a valid choice if the owner prefers a purely typographic first screen; nothing in A is broken.

**Owner decides.** Nothing has been switched; A is still the default build.
