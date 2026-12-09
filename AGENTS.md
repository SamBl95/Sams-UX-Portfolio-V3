# AGENTS.md — Services by Sam

Working guidance for anyone (human or AI) editing this portfolio. Updated 9 December 2026.

## Purpose and voice
This is Sam Blake's service-design portfolio, currently branded **Services by Sam**. The site should show the quality of the work, the thinking behind decisions, and what Sam is like to collaborate with. Write in Sam's natural, grounded voice: clear, conversational, curious and collaborative. Avoid inflated claims, management-speak, forced slogans, or describing Sam as a head/lead who single-handedly brought everyone together.

## Design direction
- GDS-inspired, **not** a copy of GOV.UK: content-first, readable, accessible, restrained, with strong hierarchy.
- Keep the established navy/blue identity and existing typography/variables unless explicitly asked to change them.
- Prefer straightforward headings, short paragraphs, useful signposting, and accessible links.
- Design mobile-first. Check contrast, semantic headings, keyboard focus, alt text, reduced motion and responsive layout.
- Avoid decorative graphics, arbitrary metrics, carousels or excessive scrolling when they do not help a visitor understand the work.
- Don't place old screenshots or abstract illustrations on work cards merely to fill space. Contextual images belong inside the case studies.

## Case study editorial conventions
- Tell a truthful story: problem/context → evidence and constraints → decisions and collaboration → exploration/validation → implementation → outcomes → reflection, adapting the structure to the project rather than forcing every case study into the same template.
- Distinguish what Sam personally did from what the wider team delivered. Be precise about his role and seniority.
- Lead with why the problem mattered and how it was approached, not a wall of metadata or a repetitive executive summary.
- Keep case study introductions consistent and easy to scan, with organisation, role and useful context clearly organised.
- Only highlight metrics that genuinely explain the outcome. Put evidence and numbers in context; do not add arbitrary KPI badges.
- Preserve authentic research findings, quotes and results. Never fabricate user research, outcomes, collaborators or measurements.
- Show before/after work with explanatory annotations where they add value; do not claim validation that did not happen.
- Use descriptive links and headings; avoid repetitive, unnecessarily long page introductions.

## Homepage and navigation
- Home: introduction; organisation logo strip; case study selection; how Sam works; testimonials; portfolio feedback (currently present).
- Work index: text-first case study cards; avoid inconsistent thumbnails.
- About and CV: complementary, not duplicate pages.
- Footer: dark background matching header, accordion chevrons, with Case studies before About this portfolio.
- The homepage currently lists six studies. Reducing to three featured studies and replacing the homepage's final feedback CTA with a contact CTA were **ideas discussed, not approved changes**.

## Case studies and supported claims
- Santander fraud/scam reporting: consolidated 18 processes into two clearer reporting journeys.
- Capita: supported GDS assessment preparation and improvements to a live government service.
- Santander i-Exchange: 35% search accuracy improvement; knowledge base handling approximately 5 million annual searches.
- Matalan: introducing research, shared design tools and more user-centred ways of working.
- Santander Cassi: 30% increase in feedback submissions in three weeks.
- Santander Community: homepage load time halved; approximately 97 colleague hours saved per month.
Check case study source before changing details or adding new claims.

## Logos and testimonials
- Original V2 assets were migrated from `SamBl95/Sams-UX-Portfolio` into V3:
  - `public/logos/{santander,matalan,rentokil,nux}.svg`
  - `public/testimonials/{ellis,stephen,alan}-headshot.jpg`
- Show logos in a simple responsive strip, not an endlessly moving carousel.
- Keep the three original testimonials verbatim, attributed to Ellis Chaddock (Business Manager, Santander), Stephen Fell (CX Manager, Matalan) and Alan Chadwick (Head of Product, Matalan).
- Headshots are circular, with name and role/organisation alongside. Treat NUX as community involvement, not an employer.

## Code and release workflow
- GitHub repository: `SamBl95/Sams-UX-Portfolio-V3`, branch `main`; Astro site hosted on Vercel.
- Production domain: https://servicesbysam.com
- Vercel project: `samsuxv3` in team `sam-blake-s-projects`.
- Read the current source before editing; preserve existing working behavior, routes and components.
- Make focused commits with descriptive messages. Avoid empty commits to trigger deployments.
- **A GitHub commit is not proof of a live deployment.** Verify Vercel's deployed commit and the site before saying changes are live.
- As of 9 December 2026, Vercel deployment attempts had hit a daily limit and some changes were not yet live. Re-check rather than assuming the issue persists.
- Keep `WORKLOG.md` current after meaningful changes. Document what was committed separately from what is verified deployed.
- Never store tokens, API keys or secrets in these files.

## Source of truth
Current repository files are authoritative for implemented behavior; this file records editorial and working conventions. Where notes conflict with source or the user's latest direction, verify and ask rather than silently assuming.
