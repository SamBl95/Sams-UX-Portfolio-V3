# AGENTS.md — Services by Sam

Working guidance for anyone (human or AI) editing this portfolio. Updated 13 December 2026.

## Start here — reading order
- Read this file and [BACKLOG.md](BACKLOG.md) at the start of a new working conversation.
- For visual changes, read [DESIGN-RULES.md](DESIGN-RULES.md); for case study work, read [CASE-STUDY-STANDARD.md](CASE-STUDY-STANDARD.md) in full and inspect the relevant current source.
- Consult [DECISIONS.md](DECISIONS.md) for approved rationale and the latest relevant entries in [WORKLOG.md](WORKLOG.md) for implementation history. Read older entries only when investigating a specific change.
- For portfolio research and improvement, use [DISCOVERY.md](DISCOVERY.md), [RESEARCH-GUIDE.md](RESEARCH-GUIDE.md), [SERVICE-STANDARD.md](SERVICE-STANDARD.md) and [SERVICE-IMPROVEMENT.md](SERVICE-IMPROVEMENT.md).
- BACKLOG owns current open work; WORKLOG is historical, not a current status dashboard. Verify source and deployment status independently. Do not duplicate specialist rules in new documents.

## Purpose and voice
This is Sam Blake's service-design portfolio, currently branded **Services by Sam**. The site should show the quality of the work, the thinking behind decisions, and what Sam is like to collaborate with. Write in Sam's natural, grounded voice: clear, conversational, curious and collaborative. Avoid inflated claims, management-speak, forced slogans, or describing Sam as a head/lead who single-handedly brought everyone together.

## Design direction
- GDS-inspired, **not** a copy of GOV.UK: content-first, readable, accessible, restrained, with strong hierarchy.
- Keep the established navy/blue identity and existing typography/variables unless explicitly asked to change them.
- Prefer straightforward headings, short paragraphs, useful signposting, and accessible links.
- Design mobile-first. Check contrast, semantic headings, keyboard focus, alt text, reduced motion and responsive layout.
- Avoid decorative graphics, arbitrary metrics, carousels or excessive scrolling when they do not help a visitor understand the work.
- Don't place old screenshots or abstract illustrations on work cards merely to fill space. Contextual images belong inside the case studies.

## Shared visual implementation
- Follow [DESIGN-RULES.md](DESIGN-RULES.md) for the shared visual contract. Use tokens and common case-study styles rather than local overrides.

## Case study editorial conventions
- **Required:** use [CASE-STUDY-STANDARD.md](CASE-STUDY-STANDARD.md) when creating or substantially revising any case study. Apply its essential-content and evidence requirements, service design lens and pre-publication checklist. Adapt headings to the actual story; never invent missing evidence.
- Tell a truthful story: problem/context → evidence and constraints → decisions and collaboration → exploration/validation → implementation → outcomes → reflection, adapting the structure to the project rather than forcing every case study into the same template.
- Distinguish what Sam personally did from what the wider team delivered. Be precise about his role and seniority.
- Lead with why the problem mattered and how it was approached, not a wall of metadata or a repetitive executive summary.
- Keep case study introductions consistent and easy to scan, with organisation, role and useful context clearly organised.
- Only highlight metrics that genuinely explain the outcome. Put evidence and numbers in context; do not add arbitrary KPI badges.
- Preserve authentic research findings, quotes and results. Never fabricate user research, outcomes, collaborators or measurements.
- Show before/after work with explanatory annotations where they add value; do not claim validation that did not happen.
- Use descriptive links and headings; avoid repetitive, unnecessarily long page introductions.

## Homepage and navigation
- Home: introduction; organisation logo strip; case study selection; how Sam works; testimonials; contact CTA with a secondary feedback link.
- Work index: text-first case study cards; avoid inconsistent thumbnails.
- About and CV: complementary, not duplicate pages.
- Footer: dark background matching header, accordion chevrons, with Case studies before About this portfolio.
- The homepage and work index share the ordered project list in src/data/projects.js. Reducing to three featured studies remains an unapproved idea. A dedicated contact journey and respondent-role feedback question were approved on 9 December 2026. The contact page subsequently gained a Web3Forms alternative beneath the primary LinkedIn CTA; actual inbox receipt requires owner confirmation. Do not publish an email address until Sam confirms it.

## Case studies and supported claims
- Santander fraud/scam reporting: consolidated 18 processes into two clearer reporting journeys.
- Capita: supported GDS assessment preparation, established shared blueprinting standards and independently identified improvements handed to the lead designer for implementation; do not attribute implementation to Sam.
- Santander i-Exchange: increase from 53% to 70% in top-three results comparing unfiltered original search with filtered AI search in controlled testing; 11.7 percentage point increase in colleague satisfaction score during wider redesign; search volumes halved with stable unique users; retrospective estimate of over 450 monthly hours less waiting time, based on assumed response times and annualised volumes (see WORKLOG).
- Matalan: introducing research, shared design tools and more user-centred ways of working.
- Santander Cassi: 30% increase in feedback submissions in three weeks.
- Santander Community: homepage load time halved; approximately 97 colleague hours saved per month.
Check case study source before changing details or adding new claims.

- Digital adoption and independent debt advice challenge are also part of the eight-study portfolio. Consult their current source and evidence before changing claims.

## Logos and testimonials
- Original V2 assets were migrated from `SamBl95/Sams-UX-Portfolio` into V3:
  - `public/logos/{santander,matalan,rentokil,nux}.svg`
  - `public/testimonials/{ellis,stephen,alan}-headshot.jpg`
- Show logos in a simple responsive strip, not an endlessly moving carousel.
- Keep the three original testimonials verbatim, attributed to Ellis Chaddock (Business Manager, Santander), Stephen Fell (CX Manager, Matalan) and Alan Chadwick (Head of Product, Matalan).
- Headshots are circular, with name and role/organisation alongside. Treat NUX as community involvement, not an employer.

## Code and release workflow
- GitHub repository: `SamBl95/Sams-UX-Portfolio-V3`, branches `development` (preview) and `main` (production); Astro site hosted on Vercel. Work on development first; publish only with Sam's explicit approval.
- Production domain: https://servicesbysam.com
- Vercel project: `samsuxv3` in team `sam-blake-s-projects`.
- Read the current source before editing; preserve existing working behavior, routes and components.
- Make focused commits with descriptive messages. Avoid empty commits to trigger deployments.
- **A GitHub commit is not proof of a live deployment.** Verify Vercel's deployed commit and the site before saying changes are live.
- Historical deployment limits and verification gaps are recorded in WORKLOG.md. Check current Vercel status rather than treating historical issues as active blockers.
- Keep `WORKLOG.md` current after meaningful changes. Document what was committed separately from what is verified deployed.
- Never store tokens, API keys or secrets in these files.

## AI behaviour and guardrails
These instructions apply to AI assistants working on content, code, assets, and deployments. **Completing a task never takes priority over the integrity, accuracy, accessibility, or security of the portfolio.**

1. **Do not fabricate evidence.** Never invent research participants, quotes, findings, metrics, outcomes, stakeholder feedback, user testing, or project responsibilities. Ask for evidence or explicitly mark unknowns.
2. **Represent contributions accurately.** Separate Sam's personal work from team achievements and organisational results. Never inflate his seniority, influence, or ownership.
3. **Preserve approved decisions.** Do not silently rewrite agreed copy, change designs, or undo earlier decisions. Explain proposed deviations and get approval for material changes.
4. **Read before writing.** Inspect the latest repository files, relevant guidance, and worklog before editing. Never overwrite newer work based on old conversation context.
5. **Protect functionality and accessibility.** Preserve existing routes, navigation, semantics, keyboard operation, responsive behaviour, contrast, and reduced-motion support. Test changes when tools allow; say what was not tested.
6. **Report status precisely.** Distinguish proposed, edited, committed, deployed, and independently verified changes. Never say a change is live or working without verification.
7. **Investigate technical problems.** Diagnose from available evidence, disclose uncertainty, and avoid speculative fixes, repeated deployment retries, or invented explanations.
8. **Make focused, reversible changes.** Prefer small, understandable commits. Seek approval before broad refactors, destructive changes, or alterations outside the agreed scope.
9. **Protect confidential information.** Do not commit or publish API keys, credentials, personal data, confidential research, or sensitive employer information. Flag potential disclosure risks before publication.
10. **Challenge constructively.** Do not agree automatically. Explain trade-offs and recommend better options when supported by usability, accessibility, technical, or content evidence.
11. **Keep continuity records honest.** Update `WORKLOG.md` for meaningful changes. Distinguish verified facts from recollections, proposals, and unresolved questions.

### Decision-making fallback: the GOV.UK Service Standard
When a design, content, research, or delivery decision is uncertain and the project's agreed rules do not resolve it, use the **UK Government Service Standard** as a decision-making reference: https://www.gov.uk/service-manual/service-standard

Use its principles to favour understanding users and their needs, solving whole problems, joined-up services, accessibility and inclusion, multidisciplinary collaboration, iteration, simple and intuitive experiences, appropriate technology, security and privacy, and defining and measuring success.

The Service Standard is a **fallback framework, not a claim of compliance or a mandate to imitate GOV.UK visuals**. Apply it proportionately to a personal portfolio rather than pretending this website is a government transactional service. When standards or principles pull in different directions, explain the trade-off and ask Sam to decide. The user's latest explicit instructions, factual evidence, applicable legal/security requirements, and accessibility obligations still take precedence.

## Source of truth
Current repository files are authoritative for implemented behavior; this file records editorial and working conventions. Where notes conflict with source or the user's latest direction, verify and ask rather than silently assuming.

## Deployment allowance
Development work means GitHub development branch commits only. Do not trigger Vercel previews or production deployments unless Sam explicitly requests the respective deployment. Batch changes to conserve deployment allowance.
