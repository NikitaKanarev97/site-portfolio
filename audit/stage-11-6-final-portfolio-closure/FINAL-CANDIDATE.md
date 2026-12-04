# Stage 11.6 · Final candidate

**READY FOR INDEPENDENT REVIEW**

| Item | Value |
|---|---|
| Repository | NikitaKanarev97/site-portfolio |
| Stage 11.4 implementation baseline | afb87b98680ef81c02c2694549f7c5a6258ba4b2 |
| Stage 11.5 integration base | cf23405e798fa9646c46f38caac91e0f805e3c0c |
| Branch | codex/stage-11-6-final-portfolio-closure |
| Worktree | D:/Codex-private/Site-portfolio-stage-11-6 |
| Exact candidate commit | The commit containing this document. The private candidate-shas.json records its resolved SHA and remote head. |
| Final Home EN/RU | http://127.0.0.1:17616/ and http://127.0.0.1:17616/ru/ |
| Frozen before | http://127.0.0.1:17614/ |
| Private HUB | D:/Codex-private/Stage-11-6-final-portfolio-closure/HUB.html |
| Private ZIP | D:/Codex-private/Stage-11-6-final-portfolio-closure/STAGE-11-6-INDEPENDENT-REVIEW.zip |

## Preview restart

Run in separate PowerShell terminals on the review machine. The candidate uses the verified canonical dist with the portrait selected in normal source.

~~~powershell
Set-Location 'D:/Codex-private/Site-portfolio-stage-11-6'
node node_modules/astro/astro.js preview --host 127.0.0.1 --port 17616
~~~

~~~powershell
Set-Location 'D:/Codex-private/Site-portfolio-stage-11-4'
node node_modules/astro/astro.js preview --host 127.0.0.1 --port 17614
~~~

The review ZIP contains the hub, focused screenshot evidence, measurements, logs and QA scripts. Media streams come from these local builds. The exact historical originals remain in the private Stage 10.4.1 media directory and are available through local links.

The deployment protection is present on the candidate branch. Independent review, human playback, physical iPhone validation and express release authorization remain open.
