# Source manifest

| Asset family | Provenance and use |
| --- | --- |
| Portfolio baseline | `dc35cf4f1161dd5ba8ad2ebc212fd5f4fcb632a2` and Stage 4.2.3 review receipt. Reviewed source ZIP SHA-256 `b1c805e5f4bb47733ae18376fa88c06281ef9657b67750bde5372c72313c468c`. |
| Catalog P1 | EN G7.2 asset manifest originals. RU native 1440×900 and 390×780 from Stage 4.2.2 G7.2 recapture. Byte-checked Stage 4.2.3 slots retained. |
| P3 | Native 1440×900 comparison, initially no candidate selected. Stage 4.2.2 native 390×780 EN and RU replace the prior EN desktop crop on narrow screens. |
| Product Details | Stage 4.2.2 native G7.2 captures for each locale at 1440×900 and 390×780. |
| EN V01/V02/V03 | G7.1.1 portfolio masters and deliveries, carried forward by the G7.2 definitive manifest. EN fixture amounts in USD, excl. tax. |
| RU V01/V03 | Captured from a read-only archive of G7.2 `9d031b4e60aa2acc9786806179fa31f77384ad19`, served on loopback with Vite `live-review` mode and fixed fixture clock. Stage 5 captures in Chromium 158, 1440×900, 25 fps. RU prices exclude VAT at unit level. The detailed quote shows VAT separately. |
| RU V02 | Stage 4.2.2 untrimmed native WebM master with event source retained. Stage 5 keeps the complete parse setup and removes blank startup. |
| Historical evidence | Existing three masked L2 production records from Stage 4.2.2, copied only into the designated offline review package. Each stays out of the candidate. Unmasked and process originals held. |
| References | Original, credited Stage 4.2.3 frames and Sonner recording retained for designated private review. Protected SCRN motion, Mobbin MindMarket original, myDHLi and Chooose motion originals absent. |
| Home / Learn | Prior A+ intake IDs retained unchanged in the explicit local allowlist. |

## Frame transforms

All six deliveries are 1440×900 H.264 yuv420p at 25 fps. Stage 5 EN delivery bytes unchanged. The G7.1.1 derivatives predate this task. RU deliveries retain one source frame per output frame with `trim=start_frame=N,setpts=PTS-STARTPTS` and no time scaling, H.264 CRF 17, medium preset and fast start. Source frame N maps to delivery frame 0, last source frame maps to last delivery frame. All posters are single native frames with zero compositing.

| Clip | EN master → delivery | RU master → delivery | RU source frame range |
| --- | --- | --- | --- |
| V01 Catalog | 14.72 → 13.04 s, 326 delivery frames | 11.76 → 10.96 s, 274 frames | 20–293, 0.80–11.72 s |
| V02 Specification | 25.28 → 24.04 s, 601 frames | 22.60 → 21.76 s, 544 frames | 21–564, 0.84–22.56 s. First complete parse receipt at frame 21. |
| V03 Product Details & Cart | 13.96 → 13.32 s, 333 frames | 13.40 → 12.28 s, 307 frames | 28–334, 1.12–13.36 s |

The private archive contains each master and delivery, individual capture events, ffprobe and frame metadata, the asset-to-file manifest and FILES.sha256. The actual allowlist with workstation paths stays outside Git and the archive.
