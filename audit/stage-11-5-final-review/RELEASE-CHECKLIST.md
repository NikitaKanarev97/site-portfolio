# Stage 11.5 · Release checklist

Candidate `afb87b98680ef81c02c2694549f7c5a6258ba4b2`. Release is authorized only when every **Owner** row is ticked, with a date.

| # | Gate | Who | Status |
|---|---|---|---|
| 1 | Technical gate: build, checks, playback, recovery, navigation | Codex + independent smoke (11.5) | **PASS** |
| 2 | Independent design review | Claude 11.5 | **ACCEPTED WITH BACKLOG** |
| 3 | Human playback of 30 unique videos at 1× | Owner | ☐ NOT RUN |
| 4 | Physical iPhone Safari (list below) | Owner | ☐ NOT RUN |
| 5 | Portrait A/B decision | Owner | ☐ |
| 6 | About facts confirmed or replaced | Owner | ☐ |
| 7 | B02 per-frame decision | Owner | ☐ |
| 8 | Optional corrections approved, deferred or rejected (V1 recommended) | Owner | ☐ |
| 9 | External human Design Lead review | Human, optional | ☐ NOT RUN (not substitutable by AI) |
| 10 | If any change from 5–8 is implemented: a targeted re-verification of the touched files only | Implementer | ☐ |
| 11 | Explicit release approval: merge to `main` and production deploy | Owner | ☐ **NOT AUTHORIZED** |

## Physical iPhone Safari (~10 minutes)

Use a real iPhone, not the simulator, not Playwright WebKit. Portrait unless stated.

1. Open Home EN, then Home RU. The first screen shows the name, H1 and Partner Portal; nothing overflows sideways.
2. Scroll to Creative work. All three posters load, and no video downloads before you tap.
3. Tap **Watch demo** on Synk. It plays muted inline (not forced fullscreen), the video fills the screen, and the controls appear.
4. Pause, seek to the middle, play to the end. The last frame stays.
5. Rotate to landscape during playback. The same file keeps playing in its own proportions. Rotate back.
6. Tap **Back to preview**. The poster returns and the button is where you left it.
7. Start Common, then start Scrib3. Common stops by itself.
8. Look at fine text in expanded Scrib3 at about 9–10 s (service cards). It should be readable; note any softness (the source is 390 px wide, upscaled on the iPhone).
9. Airplane mode → tap **Watch demo** → an error message plus **Retry**. Turn the network back on → Retry plays.
10. Tap **Live site**. Webflow opens, and Back returns to the same scroll position.
11. Open one case page (Partner Portal), start a product video, and check it plays and pauses normally.
12. VoiceOver (optional): "Watch demo, Synk" is announced, and focus moves to the video after launch.

Record the iOS and Safari versions, the device model and any failure with a screenshot.
