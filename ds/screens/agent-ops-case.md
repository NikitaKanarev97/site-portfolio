# Stage 7B · Agent Ops Console case — composition map

Status: candidate for independent review (not approved). Route `/work/agent-ops-console/` and `/ru/work/agent-ops-console/`, review runtime only (`PORTFOLIO_LOCAL_REVIEW=1`); production builds do not export it, like the other A+ case routes. Component `src/components/portfolio/PortfolioAgentOps.astro`, copy `src/copy/agent-ops-case.ts`.

The shell is unchanged: navigation, back link, case header, context strip, `PortfolioMedia` (native narrow source below `bp-md`, full-size viewer) and `PortfolioPlayer` (manual play, muted, poster, no preload) are reused as they are. What makes this case its own is the **numbered step list beside each clip**: the path a reviewer follows, readable before or instead of the video. Partner Portal uses split chapters and a decision band; Learn uses a reading column. Agent Ops reads as an evidence trail.

| # | Section | Desktop | Phone (< 768) | Media |
|---|---|---|---|---|
| 1 | Opening | Label, title, lead; **A3 Run Detail with the source open** at container width; three-fact context strip; skip link to Approvals | Same order; A3 phone crop: commitment → finding → source link → highlighted turn | A3 1440 (full-size: A3 full page) · A3 390 full-page crop |
| 2 | From the queue to the source | Copy (reader width) · A1 queue strip · steps 1–4 (Commitment, Finding, Turn, Source) beside Clip 5 (2 : 3 from `bp-lg`) | Copy · native A1 phone queue · steps · Clip 5 | A1 1440 crop · A1 390 · Clip 5 (EN) |
| 3 | A verdict you can take back | Copy · A5 Submitted strip · A6 After Undo strip (full width, readable) · lifecycle steps 1–4 beside Clip 6 | Copy · A5/A6 phone verdict crops · steps · Clip 6 | A5/A6 1440 crops · 390 crops · Clip 6 (EN) |
| 4 | Approve before the agent acts | Copy naming Shift Lead vs Reviewer · A9 screen · A10 Final check at ¾ reader width | Copy · A9 phone first fold · A10 phone dialog crop | A9 1440 crop · A9 390 · A10 1440/390 crops |
| 5 | Decisions | Three grounded decisions in three columns | One column | — |
| 6 | Close | Next case → TRASSIR Learn · Get in touch | Same | — |

Rules: stills follow the page locale; both clips are EN 1440 and the RU page labels them «Видео на английском». The case never depends on video: every clip has its steps beside it. Home's supporting row for Agent Ops links here and shows the A3 still (phone crop below `bp-md`).
