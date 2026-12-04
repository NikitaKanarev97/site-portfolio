# Stage 11.5 · Final independent review: start here

**Verdict: ACCEPTED WITH BACKLOG.** Implementation: accepted. Visual: accepted with backlog (V1 recommended before release). Motion: accepted, no recapture. **Release: NOT AUTHORIZED** until the owner closes the gates.

| | |
|---|---|
| Candidate | `afb87b98680ef81c02c2694549f7c5a6258ba4b2` · `codex/stage-11-4-targeted-closure` |
| Review branch | `claude/stage-11-5-final-review` (docs only, no source changes; Vercel deployment disabled for the branch) |
| Private package | `D:/Codex-private/Stage-11-5-final-review/` |
| Review hub (local) | `D:/Codex-private/Stage-11-5-final-review/HUB.html`: open in a browser while the three preview servers run |

## Read in this order

1. [INDEPENDENT-REVIEW](INDEPENDENT-REVIEW.md): verdict, prioritized corrections, what was verified and how, NOT RUN items.
2. [OWNER-DECISIONS](OWNER-DECISIONS.md): the forms to answer (portrait, About facts, B02, optional corrections).
3. [RELEASE-CHECKLIST](RELEASE-CHECKLIST.md): gates and the iPhone Safari script.
4. [FINAL-VISUAL-REVIEW](FINAL-VISUAL-REVIEW.md): Home hierarchy, the five hypotheses, reference parity, About.
5. [MOTION-REVIEW](MOTION-REVIEW.md): six clips with timestamped findings.
6. [PORTRAIT-DECISION](PORTRAIT-DECISION.md): A/B with measurements.

## Preview servers

Started from the existing, hash-verified builds in `D:/Codex-private/Site-portfolio-stage-11-4` (no rebuild):

```powershell
Set-Location 'D:/Codex-private/Site-portfolio-stage-11-4'
npx astro preview --host 127.0.0.1 --port 17614                              # A
npx astro preview --outDir .tmp/dist-portrait --host 127.0.0.1 --port 17615  # B
npx astro preview --outDir .tmp/dist-before --host 127.0.0.1 --port 17613    # BEFORE
```

No merge, no deploy, no Figma, no change to accepted cases.
