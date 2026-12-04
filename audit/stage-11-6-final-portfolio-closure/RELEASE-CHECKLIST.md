# Stage 11.6 · Release checklist

| Gate | Status |
|---|---|
| Owner's portrait B, About facts and 2024-only historical decision | Confirmed 2026-12-04 and integrated |
| Implementer QA | Complete, see [REGRESSION-RESULTS.md](REGRESSION-RESULTS.md) |
| Independent Stage 11.6 review | Open |
| Human viewing of all 30 distinct videos at 1× | Open |
| Physical iPhone Safari | Open |
| Optional external human Design Lead review | Unperformed |
| Explicit merge and deployment authorization | Open |
| Stage 11.6 branch Vercel deployments | Disabled |

## Physical iPhone Safari

Use the candidate reachable from the physical device. Record the device model, iOS/Safari version, orientation and screenshots for failures.

1. Open Home in EN and RU. Check the portrait, headline and flagship on the first screen and confirm there is no sideways scroll.
2. Scroll into Creative work. Confirm the three stills load, durations match the mobile source and there are no video transfers before interaction.
3. Tap the Synk poster, use the native controls to pause and seek, and play through to the end. Confirm it remains inline in the expanded dialog.
4. Rotate during playback and back. Confirm the same source, original proportions and usable controls.
5. Close the dialog and confirm the poster and launch focus return. Start Common and then Scrib3 after closing Common. Confirm only the open clip is playing.
6. Read the small Scrib3 type around 9–10 s. Note any softness from scaling the 390 px source on a high-DPR screen.
7. With the page open, use airplane mode to provoke a real playback failure. Restore the network and confirm Retry works.
8. Test the direct site link and return. Open a Partner Portal case player and check playback. Inspect the two historical captions and scroll behaviour.
9. With VoiceOver enabled, check the project name, duration, Close action and Retry announcement.

## Maintenance backlog

Stage 11.5 documented the npm advisories. Stage 11.6 retains the pinned dependency tree, with a scheduled dependency review still to be decided. The obsolete verify:learn suite remains a superseded backlog item. Keep the current Learn coverage while updating that suite in a separate change.
