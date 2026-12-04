# Stage 11.6 · Media manifest

| Clip | Dimensions | Source duration | Display | SHA-256 |
|---|---:|---:|---:|---|
| synk-desktop.mp4 | 1440 × 900 | 16.40 s | 0:16 | fec5a020702a1b99813810fca707998e638746d03dd364c0f2e550a19cee7d5b |
| synk-mobile.mp4 | 390 × 844 | 17.96 s | 0:18 | ac6c17c9b9bd50119c77ece46d75c71b29c0779c1038e2023d1e06d035cd7ae1 |
| common-desktop.mp4 | 1440 × 900 | 23.04 s | 0:23 | bc42385c4b4e8e2d4a74d0f3108917d34ca164996a5b6099679c3bbbec8f6e4e |
| common-mobile.mp4 | 390 × 844 | 24.16 s | 0:24 | 5807868b4b345e931cbc33f8f7121cbef34f7757f4df7d8075b8cf4f7a16bb1e |
| scrib3-desktop.mp4 | 1440 × 900 | 18.48 s | 0:18 | c230d927c8b3949606dc56b64c7c0b5de087b8e595aba4d0aa0180c619a9a929 |
| scrib3-mobile.mp4 | 390 × 844 | 24.04 s | 0:24 | acbf37999c4dcbc14085c3f5303315433f6e380a7ca4ee41877273194b90ff2a |

## Documented changes

| Asset | Before | After |
|---|---|---|
| Common desktop MP4 | 24.16 s, 604 frames, 5,797,470 bytes | 23.04 s, 576 frames, 7,963,764 bytes |
| Common desktop poster | Original frame at 1.12 s | The same WebP now matches the first retained frame at 0.00 s |
| Common mobile poster | Original 0.20 s frame, 39,266 bytes | Existing 19.76 s frame, 20,780 bytes, 390 × 844 |
| Partner Portal historical WebPs | Private originals | Two masked lossless derivatives documented in [HISTORICAL-ASSETS.md](HISTORICAL-ASSETS.md) |

| Changed media | Before SHA-256 | After SHA-256 |
|---|---|---|
| common-desktop.mp4 | c13d0a7ac55a93051d9c1d93eddaa3564ce09e092b7acde3ddd8bd63cb1a3492 | bc42385c4b4e8e2d4a74d0f3108917d34ca164996a5b6099679c3bbbec8f6e4e |
| common-mobile.webp | 1d8f2d6974fc5b39a55c0a8b19448a235e0d749add4c7132c5382ba1d150a044 | 50ae265964cb9233031ab705e7bfe044978469f461868d0665e1346274ee3572 |

Common desktop keeps frames 28 through 603 of the 25 fps original, with H.264, yuv420p and a fast-start header. FFmpeg decoded the entire retained sequence and measured SSIM 0.998054 against the corresponding source segment. The new start aligns with the previous poster's frame, after the text and artwork have appeared. The encode increases the user-initiated download by about 2.17 MB. The untrimmed original and candidate playback are linked in the private HUB.

## Motion notes in the final presentation

| Clip | Frame and motion observation |
|---|---|
| Synk desktop | The wordmark and cactus light read at the opening. The gallery click and slow collection reveal survive expansion, including the low-difference fade near 12–16 s. |
| Synk mobile | The full cactus composition reads in the compact portrait. The pinned studio passage still holds from about 8–13 s and remains the clip's slowest stretch. |
| Common desktop | The new opening shows the same two projects as the poster. Late editorial movement and the colour project strip remain. The green-on-black text is easier to distinguish at 1248 px. |
| Common mobile | The Madonna frame gives a recognisable example of the studio's work before opening. The video itself keeps the original editorial opening and complete progression. |
| Scrib3 desktop | The intro statement at 2.6 s is visible in the expanded player. The native intro hold and black wipe remain in the recording. |
| Scrib3 mobile | Pink typography is visible before launch and the full recording preserves its service-card and blue closing scenes. Fine type should be checked on the actual iPhone. |

The frame observations combine Stage 11.5 motion contact sheets, final-context stills and the Common opening comparison. Decoder playback and browser interaction results are recorded separately. Human viewing remains open.

The earlier Stage 10.4.4 inventory matched all 992 hashes. Of the 1,004 Stage 11.4 assets, 1,002 match byte-for-byte, two changed as documented and two historical derivatives were added. The six Creative work clips and 24 existing product clips have distinct hashes and each preview serves HTTP 206. The full machine-readable inventory is in the private review package.
