# Nikita Kanarev - CV Fact Sheet

Updated: 2026-12-11 · Stage 13.1 H. Candidate base: `4f8af5a3` (OD-16).

Public editorial rule: [CONTENT-RULES.md](../CONTENT-RULES.md) supersedes earlier project-status wording in this fact sheet. Describe the author's completed work without Concept or equivalent labels. Keep client work and own projects distinct in employment history, and do not invent human research, launch or business results.

Status legend:

- `VERIFIED` - supported by the user-provided CV, an explicit owner decision in this repository, a published portfolio case source, or a certificate file.
- `NEEDS CONFIRMATION` - missing, internally inconsistent, or supported only by an unverified label.
- `DO NOT CLAIM` - contradicted by the available evidence or explicitly excluded by the portfolio.

## Identity

| Fact | Status | Evidence / permitted wording |
|---|---|---|
| Name: Nikita Kanarev | VERIFIED | Current CV and `src/copy/site.ts`. |
| Professional title: Product Designer | VERIFIED | Current CV and all portfolio case metadata. |
| Current location: Armenia | VERIFIED | Owner instruction 2026-10-28; `src/copy/site.ts` and `src/copy/about.ts`. |
| Time zone: UTC+4 | VERIFIED | Owner instruction 2026-10-28; `src/copy/about.ts`; IANA zone `Asia/Yerevan`. |
| Open to relocation | VERIFIED | Owner decision in `src/copy/about.ts` and current CV. |
| Visa sponsorship required for relocation | VERIFIED, OMIT FROM MASTER CV | Owner decision in `src/copy/about.ts`. Disclose in application forms or a cover note; do not place it in the general CV because it acts as an early hard filter. |
| Available for international remote work | VERIFIED | `src/copy/about.ts`. |
| Start date for a permanent role | TO DISCUSS | The owner confirmed active job search on 11.12.2026. A specific date for starting a new role is left to application discussions. |
| Email: nikita.kanarev.dev@outlook.com | VERIFIED | Owner-confirmed value in `src/copy/site.ts`; current CV mail link. |
| LinkedIn: linkedin.com/in/nikita-kanarev | VERIFIED | Owner-confirmed value in `src/copy/site.ts`; current CV link annotation. |
| Phone | OMIT FROM CV | A complete international number has not been confirmed for publication. |
| Portfolio URL: kanarev.com/#work | VERIFIED | Custom domain connected by the owner on 2026-08-27 and set as `site` in `astro.config.mjs`. Root, `/#work` and all four case-study routes returned HTTP 200 over HTTPS. Replaces the temporary Vercel URL. |

## Positioning and career narrative

| Fact | Status | Evidence / permitted wording |
|---|---|---|
| Total product-design tenure | OMIT FROM CV | The confirmed DSSL period is Sep 2023 to Mar 2026. Other client work and independent projects have separate evidence and scope. |
| B2B and complex workflows | VERIFIED | DSSL partner portal, Agent Ops Console, and Vet Clinic OS case sources. |
| DSSL role | VERIFIED | Product Designer, Sep 2023 to Mar 2026. The redesign case documents concrete collaboration with frontend developers and a manager. |
| Product-design scope | VERIFIED WITH QUALIFIER | Catalog, stock and order flows, and explicit buyer confirmation of substitutions in the commercial redesign. See PP-06 and PP-17. |
| Strong Figma / design-systems practice | VERIFIED | Portfolio cases document Figma systems, semantic tokens, component matrices, and Storybook parity. |
| Technical implementation literacy | VERIFIED WITH QUALIFIER | AI-assisted React and TypeScript prototyping. F/G connects documented product choices to working UI. Git records Claude as co-author and Codex implemented and tested the closed review build. Specific historical code, stories and QA are not attributed to the owner. |
| From design to working builds | VERIFIED WITH QUALIFIER | DSSL redesign shipped in 2025. The owner completed four Webflow builds. The three selected sites are published builds. Partner Portal 2026 is an independent rework with synthetic data. Its closed technical review has a separate audience and link policy. |
| Public title | OWNER DECISION 2026-12-11 | Product Designer, without a grade. |
| Design Engineer as primary identity | DO NOT CLAIM | Technical fluency is a differentiator, not the role. |

Recommended narrative:

> Product Designer focused on B2B workflows and interactive prototypes. At DSSL I designed catalog, stock and ordering workflows and worked with engineers on the dealer portal redesign that shipped in 2025.

## Experience - DSSL

| Fact | Status | Evidence / permitted wording |
|---|---|---|
| Employer: DSSL | VERIFIED | Current CV and partner-portal case. |
| Title: Product Designer | VERIFIED | Current CV and partner-portal case. |
| Dates: Sep 2023-Mar 2026 | VERIFIED | Current CV; explicitly repeated in the partner-portal source. |
| Work mode: Remote | VERIFIED | Current CV. |
| Company domain | VERIFIED | DSSL develops and distributes video-surveillance systems. Company reach is outside the claims used in the CV. |
| Sole / primary designer | VERIFIED | Current CV and partner-portal case (`Sole designer`). |
| Cross-functional team of 6-10 | VERIFIED | Current CV. Roles named: frontend, backend, product manager, QA, team lead. |
| Worked across three products | VERIFIED | Current CV: B2B partner portal, internal video learning platform, corporate site / product landings. |
| DSSL scope used in the CV | VERIFIED WITH QUALIFIER | Catalog, stock and order flows, buyer conversations and user testing on Partner Portal, and collaboration with developers. See PP-06/17 and CV-09/10. |
| B2B Partner Portal commercial redesign shipped in 2025 | VERIFIED | DIRECTION §8 and PP-09. The buyer-confirmed substitution shipped, per OD-13. |
| Current portfolio screens are the exact shipped portal | DO NOT CLAIM | Portfolio disclosure says the case is a later rebuild from the original product and research, using synthetic data. |
| Partner Portal specification scope | VERIFIED WITH QUALIFIER | PP-12: a file-upload design exists. PP-17: buyer confirmation of substitutes shipped. PP-20 / EV-L-PP-SPEC: the independent 2026 rework demonstrates a buyer reviewing prepared rows, comparing catalog candidates and confirming a match. Commercial server import of arbitrary XLS is unverified. |
| TRASSIR Learn at DSSL | VERIFIED WITH QUALIFIER | Worked on the customer learning platform within the product manager’s requirements. The separate 2026 work documents a shared material, distinct view history, player position and completion, and access limits in the client prototype. See LRN-01–03/07–09. |
| Corporate site sections and product launch pages | VERIFIED | Current CV. |
| Business impact metrics | DO NOT CLAIM | Results are under NDA and the portfolio states that no baseline is available. |
| Revenue, conversion, adoption, user growth, percentage improvements or time saved | DO NOT CLAIM | No supporting evidence. |

## Experience - Freelance Product Designer / Self-employed

| Fact | Status | Evidence / permitted wording |
|---|---|---|
| Independent work history | HISTORICAL · OMIT EXACT START FROM CV | The older CV began the independent row in Jan 2023. The current record does not establish a start date for continuous paid engagements. |
| Current activity after DSSL | OWNER STATEMENT 2026-12-07, confirmed 2026-12-11 | Ongoing freelance work includes commercial projects. Also developing own projects and portfolio, studying web development and AI tools, and seeking a permanent role. Exact client dates, hours and continuous full-time status are not claimed. Source: OS-POST-DSSL. |
| Agent Ops Console | NDA BOUNDARY | Public scope: 2026 design of two flows — source check with verdict and Undo (AO-01/02), and Action Approvals with a final check (owner permit 2026-12-11, DIRECTION §13). Review Queue and Approvals are separate. Public name is Agent Ops Console; Shift Board is the internal name of the 2026 art direction and is not used in public copy. Fixture counts are synthetic. Commercial material follows AO-03/04 and explicit permissions. |
| Agent Ops Console review volume | SYNTHETIC SCENARIOS | AO-05 distinguishes Review Queue runs from Approvals action requests. No real shift volumes are claimed. |
| Agent Ops Console production | DO NOT CLAIM IN PUBLIC CV | Public scope is the 2026 design. Client outcomes stay outside that scope. |
| Vet Clinic OS | OUTSIDE CURRENT CV | Existing prototype is separate from the current three-case portfolio. Commercial classification and research role for CV require a primary source (CV-04). |
| Vet Clinic OS scale: two weeks, 44-screen sitemap, 13-screen prototype, 31 edge cases | VERIFIED | Published case source. These are design-scope facts, not user or adoption metrics. |
| Vet Clinic OS production SaaS | DO NOT CLAIM | Case disclosure explicitly says it was not taken into production. |
| Pawly - product design, design system and working prototype | VERIFIED | Portfolio case. Research used secondary sources and a simulated interview; QA used synthetic runs. No bookings, users, revenue, conversion or retention data. |
| Pawly production marketplace / live service | DO NOT CLAIM | Delivery evidence covers design and a prototype, without operational or business results. |
| RUUN | DO NOT CLAIM in the master CV | The project was removed from the portfolio and has no current case-study proof. |
| Four completed Webflow builds, three selected | VERIFIED | DIRECTION §7 records design and build for Common, Synk, Scrib3 and Bloomlex. §12 and Stage 11.6 define the portfolio selection of Synk, Common and Scrib3. Publication establishes a live site. Client contract terms and business results require separate evidence. |
| Webflow role: design and build, end to end | VERIFIED | Explicit owner decisions dated 2026-08-25 and 2026-08-27. Use `designed and built`. |
| Webflow production results or conversion metrics | DO NOT CLAIM | No evidence. Keep the work secondary to Product Design. |

## Selected work classification

| Work | Classification | Status / disclosure |
|---|---|---|
| Agent Ops Console | 2026 product design: review with verdict and Undo, refund approval with a final check | See AO-01/02. Commercial origin is not stated anywhere, letters included (owner decision 2026-11-28, variant B: no confirmation of the order exists). |
| B2B Partner Portal at DSSL | Commercial shipped redesign + later portfolio reconstruction | VERIFIED. CV experience may state the commercial redesign shipped; Selected Work must state that the published case revisits the problem. |
| TRASSIR Learn | DSSL contribution and separate 2026 rework | See LRN-01/02 and the scope above. |
| Pawly | Own product design project | VERIFIED. Research and QA methods must be described accurately; no live-service outcomes. |
| RUUN | Removed / insufficient current proof | DO NOT CLAIM in master CV. |

## Education

| Fact | Status | Evidence / permitted wording |
|---|---|---|
| Google UX Design Professional Certificate (v.3), Coursera - issued 15 Dec 2025 | VERIFIED | Local Credly/Coursera certificate PDF; its Credly verification URL returned HTTP 200. |
| Coursera: Accelerate Your Job Search with AI - completed 15 Dec 2025 | VERIFIED, OMIT FROM MASTER CV | The owner-supplied Coursera verification URL is valid, but it verifies this six-hour Google course, not the full UX Professional Certificate. It does not strengthen the master Product Designer resume enough to justify a separate education line. |
| Yandex Practicum - Advanced UX/UI Design - 2024 | VERIFIED as owner-provided | Listed in the user-provided current CV. The exact official English programme title was not independently checked. |
| Pentaschool - professional retraining in Web & Interface Design, 530 hours - 23 Nov 2022 to 15 Jun 2023 | VERIFIED | Diploma and supplement supplied on 2026-08-27. Official programme: `Web Designer. Professional Course: Interface Design, Design and Animation`; qualification: `Graphic Interface Designer`. |
| Russian State Agrarian University-Moscow Timiryazev Agricultural Academy, Moscow - 2020 | VERIFIED | Higher-education diploma supplied on 2026-08-27. |
| Specialist Degree in Veterinary Medicine; qualification Veterinary Doctor | VERIFIED | Diploma states speciality `36.05.01 Veterinary Medicine`, specialist programme, qualification `Veterinary Doctor`, dated 30 Jun 2020. |
| BSc | DO NOT CLAIM | Contradicted by the supplied diploma; replace with Specialist Degree. |

## Skills safe to claim

### Product

- `VERIFIED`: Product design; information architecture; complex B2B workflows; responsive design; design systems; design tokens; component architecture; prototyping; developer collaboration.
- `VERIFIED`: Product framing; requirements and scope; interaction states and edge cases.

### Research

- `VERIFIED`: Buyer conversations and user testing during the Partner Portal redesign (OD-15, CV-09/10). Also workflow analysis and competitive research. A documented method-to-decision episode is unavailable.
- `VERIFIED WITH QUALIFIER`: Synthetic agent QA. It tests prototype behaviour, not user demand or adoption.
- `DO NOT CLAIM AS HUMAN RESEARCH`: Simulated interviews in concept work.

### Tools and technical

- `VERIFIED`: Figma, HTML, CSS, Git/GitHub, Webflow, design tokens. Storybook is a verified project artifact; personal authorship is unverified.
- `VERIFIED, USE CAREFULLY`: AI-assisted React and TypeScript prototyping. The documented price rule and its demo implementation are described in About.
- `NEEDS CONFIRMATION`: FigJam as an interview-defensible daily tool; it is requested in the brief but not evidenced in the reviewed sources.
- `VERIFIED, PHRASE AS FUNDAMENTALS`: Accessibility fundamentals. Do not claim formal WCAG certification.

### AI-assisted methods

- `VERIFIED`: Agent-driven prototype QA and Claude Code as tools inside the product workflow.
- `DO NOT USE IN MASTER CV`: `forty-step playbook`, `multi-model pipeline`, or AI as a separate professional identity.

## Languages

| Fact | Status | Evidence / permitted wording |
|---|---|---|
| Russian - Native | VERIFIED | Current CV. |
| English - professional working proficiency | OWNER DECISION 2026-08-28 | The CEFR label was removed, not raised (finding `L3-7`, `audit/hiring-readiness-2026-08-28.md`). A self-reported `B2` is never verified by a recruiter but is filtered on, and the written English of the published cases reads above it. **No score is claimed and none may be added**: there is still no IELTS or equivalent, and `C1` must not appear anywhere. |

## Claims excluded from every CV version

- Revenue or conversion growth.
- Adoption, user-growth or retention claims.
- Time saved or efficiency improvement without a measured baseline.
- Any unsupported percentage.
- The published DSSL reconstruction as the exact shipped interface.
- Agent Ops Console or Vet Clinic OS as shipped production products.
- Pawly as a live company or marketplace.
- `Senior Product Designer`, `Design Engineer`, `Webflow Developer`, or `AI specialist` as the primary identity.

## External profile

LinkedIn public verification of specification scope and current activity remains separately tracked as ADD-LI-SPEC and ADD-LI-WORK in 13.1-H. Profile edits require separate permission.
