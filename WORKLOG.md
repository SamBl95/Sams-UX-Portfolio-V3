# WORKLOG.md — Services by Sam

Project continuity and decisions log. Reconstructed from the portfolio project conversations and verified GitHub work, 9 December 2026. This is a **new reconstruction**, not a recovered verbatim copy of an earlier handover.

## Project
- Site: https://servicesbysam.com
- GitHub: `SamBl95/Sams-UX-Portfolio-V3` (`main`)
- Vercel: project `samsuxv3`, team `sam-blake-s-projects`
- Stack: Astro, GitHub, Vercel
- Previous site source: `SamBl95/Sams-UX-Portfolio` (V2, Vite)
- Old domains `samsux.co.uk` and `www.samsux.co.uk` configured to redirect to the new domain.

## What we agreed
1. A GDS-inspired, accessible, content-first site with Sam's authentic, collaborative tone.
2. Case studies should read as credible stories, not formulaic design-thinking exercises or metric-heavy dashboards.
3. Outcomes should be evidenced and contextual; metadata should aid scanning without creating excessive scroll.
4. Work index cards should be text-led rather than use inconsistent thumbnails.
5. The footer should match the header's dark background, use chevrons for accordion disclosure, and list Case studies first.
6. Recover the original organisation logos and genuine testimonials, including circular headshots with names and organisation/role next to them.
7. Preserve old portfolio links for historical reference.

## Work completed in GitHub
- Rebrand to **Services by Sam**, including header/site metadata, page links, and sitemap/domain updates.
- Six case studies: fraud reporting, Capita government service, i-Exchange, Matalan, Cassi, Community.
- Dark footer styling: commit `b52601e`.
- Removed inconsistent work-index thumbnails: commit `5dd7531`.
- Swapped footer accordion order: commit `c902867`.
- Migrated four SVG logos, three original headshots, and three original attributed quotes to homepage: commit `07d4681`.
- The logo strip currently appears after the introduction; testimonials appear after How I work.
- Original testimonial authors: Ellis Chaddock (Santander), Stephen Fell (Matalan), Alan Chadwick (Matalan).

## Deployment caveat
On 9 December 2026, Vercel reported a 402 daily deployment limit for manual deployments. At an earlier check, the last verified READY production deployment was `b52601e`, which did **not** yet contain the work-thumbnail removal, footer reorder or testimonial/logo migration. Deployment status must be checked afresh before telling Sam these are live.

## Next checks / possible improvements
- [ ] Verify latest production deployment SHA and check whether the new sections are visible.
- [ ] Review migrated logos for sizing/contrast and headshots for cropping on mobile.
- [ ] Review testimonial cards for rhythm, accessibility and natural spacing.
- [ ] Check homepage length and duplication with the My work page.
- [ ] Consider showing only three featured case studies on the homepage; **not yet approved**.
- [ ] Consider moving portfolio feedback out of the final homepage CTA and adding a clearer contact CTA; **not yet approved**.
- [ ] Review case study intros and outcome formatting for consistency without adding unnecessary metadata.
- [ ] Update this log after subsequent site changes.

## Editing protocol
Check live repository files before editing. Record meaningful decisions, commits and unresolved issues here. Distinguish `committed` from `deployed`. Never claim a feature is live until verified. Do not invent missing historical details.

## 9 December 2026 — homepage voice refinement
- Compared the V2 homepage source with V3 and reviewed generic/AI-polished phrasing.
- Updated four homepage passages: opening lead, i-Exchange card, Matalan card, and How I work paragraph.
- Commit: `53e5e49` (GitHub `main`).
- Changes are committed, **not yet verified deployed**. Review wording in context and adjust if the self-deprecating line does not sound like Sam.

## 9 December 2026 — incremental code readability pass
- Reformatted CSS in `src/pages/work.astro` and `src/components/MoreCaseStudies.astro` into readable rules, preserving the existing selectors and declarations.
- Commits: `e51d499`, `6acfa65` on GitHub `main`.
- No manual deployment requested or triggered by the assistant. Build and visual verification are still outstanding.
- Other compressed files, including homepage CSS and longer case-study pages, remain for separate small reviews; do not treat this as a complete codebase formatting pass.

## 9 December 2026 — spacing token consolidation
- Audited CSS custom-property references in Astro/CSS/JS source files and inspected the design-system spacing demonstration, including dynamically constructed token names.
- Removed the six unused legacy `--space-1` through `--space-6` aliases from `src/styles/tokens.css`; retained the complete `--spacing-4` through `--spacing-96` scale because the design-system page demonstrates all twelve sizes.
- Reformatted the token definitions into colour, typography and spacing sections. Existing values and references are unchanged. Commit: `3b23e67`.
- No manual deployment. Build and browser verification remain outstanding; Vercel reported a daily deployment limit during the preceding attempt.

## 9 December 2026 — future dark-theme token mode
- Added semantic colour-role aliases in `src/styles/tokens.css` for text, muted text, background, surface, borders, links, accent, focus and on-accent text. The default aliases resolve to existing light-theme values.
- Added an explicit `:root[data-theme="dark"]` override with proposed dark palette values. Commit: `0f9f88a`.
- **Scaffolding only:** the website remains light, no theme switcher or automatic OS preference handling was added, and existing components still rely on legacy colour tokens or hardcoded colours. Dark mode must not be enabled until those are migrated and contrast, images, focus and layout are checked.
- No manual deployment; build and visual verification outstanding.

## 9 December 2026 — i-Exchange introduction simplification
- Removed the redundant seven-question expandable Project summary from `src/pages/case-studies/i-exchange.astro`. Its background, research, problem statement, implementation and outcomes are already covered in the narrative sections.
- Removed summary-only CSS and adjusted section parity selectors to preserve the alternating background treatment after removing a section. No changes to the case-study hero, supporting evidence, outcome details or other case studies.
- Commit: `e9a1359`. Not manually deployed. Build and browser checks outstanding.

## 9 December 2026 — i-Exchange approved opening copy
- Updated the i-Exchange hero to foreground Sam's first-hand experience as a fraud colleague, his pitch to the Product Owner and the 12-month redesign; changed the displayed role to UX Designer / Business Analyst, matching the documented role in the case study.
- Kept the two existing outcome statements (35% search accuracy, 200+ colleague hours monthly), and removed the now-repeated 'How did I get involved?' paragraph from the first section while retaining its context images and explanation of the knowledge base.
- Commit: `80e78a7`. Not manually deployed; build and browser checks remain outstanding.

## 9 December 2026 — related case-study navigation grid
- Replaced the horizontal scroll-snap carousel in `src/components/MoreCaseStudies.astro` with a responsive grid (three columns wide, two at intermediate widths, one on mobile).
- Show three suggestions rather than all five remaining projects; prioritise the same sector using existing shared project metadata, preserving original project order for ties. Retained existing card copy and the shared card styling. Updated the 'See all six case studies' link to the dedicated `/work` index.
- Commit: `cf439ab`. Not manually deployed; build, browser and keyboard checks outstanding. Relatedness by sector is a simple heuristic and can be editorially curated later.

## 9 December 2026 — related case studies stacked vertically
- In response to feedback that the horizontal three-column layout felt cheap, switched `src/components/MoreCaseStudies.astro` to a single-column stack at every viewport width, using the existing shared `case-card` styles and keeping the three related recommendations and work-index link.
- Commit: `13519cc`. Not manually deployed; build and visual verification outstanding.

## 9 December 2026 — homepage section backgrounds (development)
- Added alternating full-width white and pale blue-grey section bands using existing semantic colour tokens. Each section uses the shared shell for content alignment and responsive 32–64px vertical padding; removed inherited inter-section margins.
- Case study cards use white on the shaded work section. Existing homepage content, order, logos, testimonials and other page layouts are preserved.
- Development branch only; no manual deployment. Build and browser verification outstanding.

## 9 December 2026 — pre-release QA and homepage copy
- QA of development commit `537eddc`: production-style build passed (13 routes); Chromium Playwright checks at 375, 768, 1440 and 1600px (52 page checks), no detected horizontal page overflow, broken images or JS exceptions; internal link/anchor checks and i-Exchange image zoom/Escape passed.
- Outstanding: Community team-grid list semantics (axe), dependency advisories (1 critical, 6 high, 1 low), manual visual review, keyboard and feedback submission checks, other browsers, performance and reusable regression suite.
- Restored the previously approved homepage lead verbatim from `07d46817`; kept the remaining intro paragraphs, CTA and current layout unchanged. Development only; retest outstanding.

## 9 December 2026 — Community accessibility correction
- Added `role="listitem"` to the three research team cards within the existing named ARIA list, addressing the axe aria-required-children finding. No styling or content changes.
- Development branch only; browser accessibility retest outstanding.

## 9 December 2026 — homepage organisation logo strip
- Scoped monochrome navy treatment to homepage organisation logos, retaining the original source assets and alt text. Added flexible centered logo slots and mark-specific optical sizing for stacked and symbol-heavy logos, with balanced wrapping on smaller screens and spacing tokens.
- Development only; visual verification outstanding. Previous release `8f11aff` confirmed READY on servicesbysam.com. Dependency upgrade and regression-suite transfer remain outstanding.

- Follow-up: mobile logos now stack in one centered column through 700px; above that breakpoint five equal grid columns keep all marks on one line, with optical sizing and original proportions retained. Development only; visual verification pending.

- Refined logo optical sizing from Sam's Pixel 11 Pro screenshot: reduced dominant Capita and wide wordmarks, enlarged NUX and Rentokil relative to the other marks, and tightened mobile slots from 64px to 48px and gaps from 24px to 12px. Retained the single centered mobile column and five-column desktop row. Preview verification pending.

- Further logo sizing iteration: measured visible dark artwork in the supplied 688px-wide mobile screenshot (Capita 240×80, Santander 278×48, Matalan 266×34, Rentokil 161×68, NUX 133×68 image pixels). Increased logo bounds with larger allowances for padded Rentokil and NUX; kept centered mobile stack and single desktop row. Screenshot depicts the earlier 19:17 layout, so new rendering remains to be checked. Development only.

- Mobile spacing iteration from 19:23 screenshot: replaced uniform row gap with mark-specific slot heights and spacing adjustments to reduce excessive gaps between wordmarks and open the tight gap between Rentokil and NUX. Desktop unchanged; visual verification pending.

## 9 December 2026 — shared case study formatting
- Audited six case studies and documented shared visual rules in DESIGN-RULES.md, linked from AGENTS.md and DECISIONS.md; updated the visual reference.
- Centralised section backgrounds, heading scale and editorial spacing using existing tokens. Removed conflicting page-level chapter rules while retaining specialist evidence styling. Alternating white/mist bands follow the hero and summary; confidentiality notes remain distinct.
- Development only. Browser regression and visual review outstanding.

## 9 December 2026 — i-Exchange editorial hierarchy
- Implemented Sam-approved audit: removed redundant headings, promoted long/short-term delivery labels to H3, changed research and metric labels to non-heading text, reduced repeated prose and excessive emphasis, and simplified borders around evidence while retaining disclosure controls and all images. Kept 11.7% exact NPS outcome in prose and rounded metric in the outcome list.
- Documented reference editorial rules in DESIGN-RULES.md. Development only; browser visual and keyboard regression checks outstanding.

## 9 December 2026 — About and CV background rhythm
- Wrapped each of the five sections on About and CV in the shared shell; added a shared full-width editorial layout with white/mist alternation and 32–64px responsive section padding, matching the homepage. Preserved copy, work history, links, CV download, photo and credential badge. Development only; visual verification pending.

- About page: added four semantic H3 subheadings to the How I got here narrative, using existing typography and spacing tokens. Original paragraphs, section backgrounds and links preserved. Development only; visual verification pending.

- Homepage: removed redundant introductory sentence under “Things I've helped change” as requested. No other content or layout changes. Development only.

## 9 December 2026 — service improvement iteration
- Added dedicated /contact route, navigation and contextual links, using existing LinkedIn URL. No email published without confirmation. Retained homepage feedback as a secondary link and footer/case-study access.
- Added self-reported respondent role to the existing questionnaire and API validation/storage; legacy submissions without role are accepted as not-provided. No extra free-text role field. Existing records unchanged.
- Added candid evidence and gaps against all 14 Service Standard points to How this portfolio was built, updated SERVICE-STANDARD.md and created SERVICE-IMPROVEMENT.md. Analytics script present but enabled status and data not verified by connector; no tracking expansion or NPS question yet. Development only; build, browser and production storage verification pending.

## 9 December 2026 — assurance and research preparation
- Confirmed successful development preview build at ed0a75c. Added privacy information linked from feedback and footer, and a lightweight research guide. No new tracking, retention promise or fabricated research. Analytics dashboard verification remains owner action. Development only.

## 9 December 2026 — dependency and browser assurance
- Isolated test of development 174d424: upgraded Astro to 7.4.14, React integration to 7.1.9, Blob to 2.9.0, scoped Zod override. npm audit: 8 findings (1 critical, 6 high, 1 low) before; zero after. All 15 pages built. Initial browser run 77/78 due to missing fonts in sandbox; installed fonts and reran all 78 checks successfully. Feedback API mocked; no live storage verification. Committed tested package versions and test suite plus CI workflow. Lockfile transfer blocked by connector truncation; install remains non-reproducible until committed lockfile. Owner authorised production release despite this limitation. Manual accessibility, confidentiality, analytics and live storage remain outstanding.

- Added temporary development-only workflow to generate and audit a lockfile in GitHub, then commit only that file without force-pushing. Awaiting verified result; remove workflow and switch to npm ci after success.

- GitHub Actions one-off lockfile generation succeeded; verified committed package-lock.json (177092 bytes) at 3e7de20. Removed temporary workflow and switched both CI builds to npm ci. Final CI verification pending.

- Expanded GDS to Government Digital Service (GDS) on the homepage for readers unfamiliar with the acronym. Development only.

## 9 December 2026 — Capita case study evidence
- Expanded the case study with owner-confirmed evidence of triangulation, handling uncertainty, multidisciplinary validation, reusable Smaply blueprinting standards, supplier feedback and independently delivered live-service improvements included in assessment evidence. Distinguished expert review from direct user research; no assessment result claimed. Retained anonymisation and omitted reasons for access restrictions and sensitive project specifics. Development only; CI and owner confidentiality review pending.

- Capita layout follow-up: moved confidentiality note below the summary, matching fraud reporting; replaced legacy improvement cards with a compact semantic list using existing spacing scale; removed redundant opening subsection heading. Preserved substantive content and shared chapter layout. Development only; browser verification pending.

## 9 December 2026 — consistent case study endings
- Audited all six pages. Fixed shared case-study route detection to work with the GitHub Pages base path as well as production; moved shared recommendations after contact/feedback, removed redundant trailing work links and link-only sections, and reduced recommendation section spacing. Added six browser regression checks and documented the shared ending rule. Development only; CI and rendered preview verification pending.

- Standardised Capita and fraud reporting confidentiality callouts using shared token-based styling and matching labels. i-Exchange has no confidentiality callout in current source. No substantive confidentiality wording changed. Development only; visual verification pending.

- Removed the visible introductory label from both confidentiality callouts at Sam's request; retained the note text, shared styling and accessible region label. Development only.

- Simplified Matalan case study role to UX Designer throughout, and updated the shared hero on all six case studies to place the organisation alongside My role instead of displaying it beneath the heading or showing Sector. Preserved sector data for project recommendations and all other page content. Development only; visual verification pending.

- Reordered shared case study hero metadata to Organisation first, My role second, as requested. Development only.

- Added shared sequential case study navigation and optional deliberate horizontal touch swipes, using the existing project order without wraparound. Preserved related recommendations, normal links and native gesture defaults; added synthetic touch and navigation regression test. Development only; CI and real-device gesture verification pending.

- Updated sequential case study navigation to loop in both directions, including previous/next links; updated regression test for both boundary swipes and design rules. Existing gesture safeguards retained. Development only; CI and real-device verification pending.

- Moved swipe instruction into the shared case study hero above the title, visible only on touch-capable viewports below 768px. Removed the duplicate footer hint and added mobile/desktop visibility regression coverage. Development only; browser verification pending.

- Reduced the mobile swipe hint to muted 12px “Swipe for next” text, aligned at the top right alongside the back link; no additional row or icon. Development only; visual verification pending.

- Refined mobile case-study introductions across all six pages: generous separation between navigation, title, lead, and paired organisation/role metadata, 44px back-link target, and more space before and within the summary band. Kept desktop layout, existing content order, swipe hint and visual tokens. Development only; rendered verification pending.

- Simplified case study endings across all six pages: removed position counter and bulky previous/next cards in favour of compact accessible text links, removed extra navigation/recommendation spacing, moved More case studies above the contact/feedback prompt. Circular swipe behavior retained. Updated regression assertions and design rules. Development only; rendered verification pending.

- Removed visible previous/next links and their layout space entirely. Retained circular swipe navigation with non-rendered destination data and prefixed preview path handling. More case studies followed by contact/feedback remains the only visible ending navigation. Updated tests and design rules. Development only; browser verification pending.

- Shortened the shared recommendations link to “View all”, retaining descriptive accessible name and existing destination. Development only.

- Moved the shared More case studies “View all” link into its heading row, right-aligned to the content edge. Development only; visual verification pending.

- Corrected Capita attribution following owner clarification: Sam independently identified issues and shared recommendations with the lead designer, who handled prioritisation and implementation. Removed claims of personal implementation; retained team assessment evidence and blueprinting contributions. Development only; rendered verification pending.

- Removed decorative arrows from My work card titles. Replaced old three-part descriptors with five evidence-supported key skills per project, presented as a labelled plain wrapping list using shared type and colour tokens. Capita does not claim direct user research or implementation. Development only; rendered verification pending.

- Expanded fraud reporting after owner interview: customer reassurance and vulnerability, generic approved protective measure (no operational mechanism), clearer case information and note templates, contextual next steps, two senior frontline SMEs, comparative iterations and six-week pilot, senior fraud strategy sign-off, and proposed retrospective measurement framework (AHT, information quality/resolution, complaints, callbacks, hold time). No claim of measured operational improvement. Development only; rendered verification pending.

- Reframed About page career narrative around service design: discovering design at Rentokil, designing services at Santander, focusing on UX at Matalan, designing for government services at Capita. Retained personal anecdotes and actual role attribution, added fraud reporting link, avoided confidential client/service details. No layout changes. Development only; browser verification pending.

- Corrected career narrative following owner clarification: service design was a long-term ambition before Santander, with active exploration of courses and apprenticeships during that role. Contract ending and permanent role requiring relocation prompted departure. Capita represents consolidation of prior knowledge and experience into a dedicated service design role. Also corrected fraud case study reflection and mapping wording to avoid implying prior unfamiliarity with service design. Development only; browser verification pending.

- Expanded Cassi case study with owner-confirmed proof-of-concept origins, data constraints, cross-team feedback ownership and triage, analyst review and improvement loop, binary ratings plus open-text feedback, near-100% audience selection, no identified unnecessary restrictions attributable to missing audience context in the first month, approximately 80% positive ratings without baseline, and continued feedback ownership after departure. Preserved existing design evidence; avoided claims of universal accuracy or measured analyst time savings. Development only; rendered verification pending.

- Added seventh case study, digital adoption: frontline research, contextual signposting, inclusive customer choice, design iterations, component governance, change-managed rollout to 40+ processes, Purple it campaign and cautious outcome attribution. Illustrative banner labelled as reconstruction. Expanded i-Exchange with BA team, knowledge author guidance, Power App, stakeholder hub and communications; retained search as primary story and linked the two cases. Added project metadata, home/work/recommendation summaries, skills, About link, seven-study swipe loop and regression coverage. Development only; browser verification pending. Role follows existing Santander functional-role convention.

- Replaced the reconstructed digital adoption banner with the existing original i-Exchange redesigned article-page design asset, as identified by Sam. Reused the existing file and retained its surrounding context. Development only; browser verification pending.

- Strengthened digital adoption narrative to explicitly show Sam steering a solution-seeking stakeholder towards frontline research, using colleague insight to shape decisions and linking the intervention to the discovered knowledge gap. Maintained distinction between observed feedback and wider digital adoption uplift. Development only; browser verification pending.

- Removed timeline/status from shared case-study metadata, increased logo gaps and placed testimonial attribution above quotes. Added contact form, server-side Resend API handler, validation, honeypot, reply-to and failure state, and updated privacy notice. Email delivery requires RESEND_API_KEY, CONTACT_FROM_EMAIL (verified sender), CONTACT_TO_EMAIL (owner-provided recipient), and spam protection/rate limiting before public rollout. Development only; no real delivery tested.

- Reused existing Web3Forms integration from previous portfolio. Access key configured in encrypted Vercel environment variable, not committed to new repository; handler verifies provider success. Actual recipient is configured by Web3Forms account, not the unused CONTACT_TO_EMAIL environment variable. Real inbox receipt pending owner confirmation. Development preview uses static hosting and cannot execute Vercel API functions.

- Fixed contact delivery architecture after live endpoint reproduced HTTP 503 and direct server-side Web3Forms request returned Cloudflare challenge. Provider documentation recommends browser-side submissions; server-side requires paid IP allowlisting. Restored documented public form access-key pattern from old portfolio, direct browser submit and botcheck, retained input on failure, updated mocked tests and removed unused API proxy. Actual inbox receipt still needs confirmation.

- Restored prominent LinkedIn primary CTA above the contact form, as preferred by Sam. Kept working Web3Forms alternative and all form behaviour unchanged. Development only.

- Removed informal opening line from contact page at Sam's request; retained LinkedIn CTA and contact form. Development only.

- Corrected Cassi research-section hierarchy: removed orphaned Heuristic analysis heading (no accompanying content), gave town hall findings descriptive H4s with standard type/weight and spacing, and kept the root-cause heading and statement together within the same content wrapper. Development only; visual verification pending.

- Recovered Cassi heuristic analysis from original portfolio source after Sam identified missing evidence: restored original chat-window image, caption and all three original annotations as accessible visible text beneath the figure, using established H3/H4 hierarchy. No recreated evidence or invented findings. Development only; visual verification pending.

- Fixed Cassi feedback comparison headings: nested figure H4s now use the standard 20px bold type scale with 12px spacing below; added equivalent Feedback toast heading and mobile spacing between overlays. Development only, visual verification pending.

- Plain English copy review across all seven case studies and recruitment pages. Shortened verbose paragraphs, simplified selected headings, retained original quotations and image references, clarified contribution and measurement limitations, and updated selected stale build-page claims. Community retains 50% load-time figure and explains estimated 97 hours as average time saved per page load multiplied by monthly page loads (owner-confirmed method; raw inputs not available). No contact integration, layout or PDF CV changes. Development only; further factual and user review outstanding.

- Re-estimated all seven reading times after plain English review (approximate source prose word counts / 225 wpm, plus 10 seconds per image, rounded up; includes optional evidence). Shared project data updated for home, work and related links.

## 11 December 2026 — CV attachment replacement
- Owner uploaded the revised Service Designer CV. Updated both CV page download links and displayed file size (0decadc), then removed the superseded PDF (9b32a92). Development only. PDF content, other potential references, browser download and CI verification remain outstanding; CV page narrative update remains outstanding.

- Aligned CV page summary, core skills and three principal roles with the complete revised two-page library CV (57852b6). Retained existing styling, badge and remaining sections. No clearance references in reviewed CV text or edited page. Uploaded GitHub PDF not independently text-extracted or byte-matched; browser and CI checks outstanding. Development only.

- Added eighth case study, an anonymised independent debt advice interview design challenge. Source presentation informed the provisional personas, tone-cliff hypothesis, adaptive qualification concept, optional save point, alternative signposting, stakeholder plan and proposed measures. Reconstructed unbranded evidence with accessible HTML/SVG; no source screenshots, customer quotations or identifiable brand assets committed. Added shared project entry, home/work/footer/related navigation, updated project count and regression coverage including swipe wrap. No claims of primary research, commissioned delivery, implementation, compliance approval or measured outcomes. Backstage discovery questions and additional validation considerations are explicitly prospective. Development only.

- Refined debt advice challenge using additional research board evidence: documented three annotated service journeys, current-state flow, stage-level positive/negative review and definition/validation board. Kept persona cards; replaced boxed process examples with unboxed numbered sequences and branching text, and removed discovery panel border. Reconstructed evidence from source rather than publishing identifiable board screenshots; small text not transcribed. Reading time recalculated. Development only.

- Revised the debt advice challenge around the owner-confirmed organisational handover from marketing to the advice team. Recommendations focus on continuity, adaptive qualification, commitment, alternative support and channel choice; no delivery or primary validation claims. Restored concise single confidentiality note and updated the outdated regression assertion (previous assurance run failed after copy changed). Prepared individually expandable, native-dimension PNGs and five before/recommended comparisons. Original source screenshots and tone cliff extracted and redacted locally, but binary transfer to GitHub is not available in this session; comparisons only render when required images are in public/assets/images/debt-advice/. Existing text and graph remain as fallback. Development only; new build/visual verification outstanding.

- Extracted all 13 owner-uploaded debt advice PNGs directly from the repository ZIP, verifying each uncompressed size, CRC and PNG signature. Removed redundant ZIP from public assets; original evidence comparisons now enabled. Development only; checks pending.

- Focused editorial review of debt advice challenge: removed repetitive negative qualifiers, retained research provenance, one confidentiality note, design challenge label, proposed language and constructive next steps. Updated work index and corresponding regression assertion; recalculated reading estimate. No change to assets or layout. Development only.

- Restructured debt advice into current journey, research/analysis and recommended journey with two six-image compact galleries. Added matching accessible HTML service blueprint illustrations derived from the existing journey and recommendations; no invented internal systems. Prototyped shared image viewer with visible below-image control, group navigation, fit/zoom, scroll/pinch, keyboard and focus handling. Updated evidence regression coverage to require all images and scroll lazy images into view (previous run 100/101 passed; gallery visibility failed). Manual device and assistive technology checks remain open. Development only.

- Simplified shared image viewer to isolated image on a subdued backdrop with one close control. Removed permanent enlargement labels, gallery navigation, counters and toolbar. Retained accessible image triggers, keyboard zoom/reset, focus restoration, desktop wheel/click zoom, drag/scroll and mobile pinch. Increased debt advice screenshot widths to up to 300px on desktop and 280px on narrow screens with single-column mobile layout. Updated regression checks. Development only; manual touch and assistive technology testing outstanding.

- Added a discreet input-specific hint within the isolated image viewer: Pinch to zoom on touch devices, Click image to zoom on mouse devices. No permanent on-page image labels or extra controls. Development only.

- Refined shared image viewer: mobile and coarse-pointer touch layouts use an opaque edge-to-edge viewport with safe-area-aware close and pinch guidance, full available image width and no backdrop-tap dismissal; desktop retains transparent lightbox and backdrop dismissal. Lock background scrolling while open. Added mobile viewport regression check. Browser chrome remains controlled by the browser; manual device testing outstanding. Development only.

- Removed both retrospective service blueprint illustrations from debt advice at owner's request; retained original journey evidence, analysis, recommendations and organisational responsibilities. No other visual or narrative changes. Development only.

- Removed the debt advice anonymisation callout at owner's request; existing redacted assets and organisation label unchanged. Development only.

- Simplified debt advice context to independent design challenge across case study, metadata and work listing; aligned regression assertion. Development only.

- Restored the original named personas (Sarah, Donna and Stuart) and their demographic context, circumstances and traits from slide 8 of the original presentation. Used small decorative SVG avatars as an alternative to original photographs, which cannot be transferred directly from the private presentation through the repository connector. Retained concise design considerations; omitted customer-story quotations and organisation references. Development only.

- Replaced illustrated persona avatars with the original slide 8 portraits, cropped and optimised to 112px WebP (all three Git blob hashes matched locally computed hashes). Removed unintended dark site-header styling from persona headings by using a neutral wrapper. White cards, navy text and aligned spacing; persona copy unchanged. Development only; visual and CI checks outstanding.

- Reordered homepage case studies for service design positioning: fraud reporting, Capita, i-Exchange, debt advice, Matalan, digital adoption, Cassi, Community. Homepage-only ordering; shared project data and case study navigation unchanged. Development only.

- Audit pass: single shared project ordering for home, work, related links and swipe navigation; homepage heading accommodates independent design challenge. Clarified project role label without changing historical CV titles. Removed repeated fraud confidentiality sentence and Community outcome block; retained ServiceNow platform context, consistent estimated time savings and team description. Refined headings, captions, title casing and copy across seven studies; Matalan adds CV-backed widget count. Added shared order regression and updated swipe wrap test. Development only.

- Image viewer audit: zoom now anchors against actual image bounds rather than stage bounds; ordinary wheel scrolling pans at any zoom level, with Ctrl/Command+wheel and existing click/keyboard/pinch controls for zoom. Exclude decorative figures and empty-alt images from enlargement. Added regression coverage; physical device/assistive technology checks remain outstanding and tracked in backlog. Development only.

- Reworked i-Exchange narrative against the V2 source (SamBl95/Sams-UX-Portfolio, commit 600f0f9, src/pages/case-studies/i-exchange.html), retaining original voice, workshop story, research findings, technical approval and delivery detail. Added owner-confirmed sole designer/no additional research budget context. Two pain points drive separate search and personalisation chapters; moved wider service work after outcomes. Removed wireframe, hi-fi and final comparison accordions; all 26 existing image references preserved, inline responsive pairs and visible decision annotations, existing viewer retained. Updated reading time and regression coverage. No new evidence or outcomes claimed. Development only.

- Applied approved i-Exchange summary verbatim, with two user-centred problem statements. Owner confirmed search volume halved with stable unique users; faster retrieval is a hypothesis. Clarified that estimated 200+ monthly hours relate exclusively to faster search response, not repeat-search or personalisation benefits; removed conflicting 120-hour personalisation estimate and standardised NPS to 11.7%. Aligned website CV wording; downloadable PDF unchanged. Added regression checks. Development only.

- 2026-12-13: Created CASE-STUDY-STANDARD.md following the service design portfolio benchmark and Sam's request. Linked from AGENTS.md and DESIGN-RULES.md; recorded decision in DECISIONS.md. Updated outdated branch/order guidance and recorded owner-confirmed i-Exchange metric attribution. Documentation only; no published page changes or deployment.

- 2026-12-13: Documentation maintenance pass. Added task-specific reading order to AGENTS.md, reconciled contact and historical deployment guidance, refreshed BACKLOG.md around eight-study assessment and open assurance/research tasks, clarified historical DECISIONS and SERVICE-IMPROVEMENT status, and updated selected SERVICE-STANDARD implementation statements against repository tree and worklog. Preserved CASE-STUDY-STANDARD.md, visual rules, research guidance and historical worklog. Documentation only; no site source changes, build, live verification or production release performed.

## 2026-12-13 — Curated homepage and insights

Separate case studies and insights on homepage and work index. Feature i-Exchange and Matalan; show three entries per homepage section. Preserve existing detail URLs and content pending editorial reframing. Development only; build and visual verification pending.

## 2026-12-13 — Insight detail page positioning

Added insight titles and editorial headers, retained original evidence and URLs, and separated related content and swipe navigation by content type. Full lesson-led editorial rewrites and case study standard review remain pending. Development only; build and visual verification pending.

## 2026-12-13 — Rename Insights to Learnings

Owner requested Learnings as the public content category. Updated labels and section links; retained detail URLs and internal content classification. Development only; verification pending.


## i-Exchange editorial revision — 14 December 2026
- Reviewed V2 original, V3 source and case study standard. Added owner-confirmed operational context, competing needs, collaborative validation, staged audience delivery, search analytics and reflection. Retained Service Designer hero title at owner's request and all 26 image references. Reading time recalculated (20 min, approximate source-text count).
- No new retrospective artefacts or quantified downstream outcomes. Build, browser, accessibility and independent evidence/permissions checks outstanding. GitHub development only; no Vercel deployment.


## i-Exchange copy edit — 14 December 2026
- Applied case study standard as editorial filter. Removed peripheral ticketing detail, repeated explanations, redundant comparison introductions and less relevant reflection items. Retained all 26 image references, metrics and key research, decisions and delivery evidence. Approximate source-text count 3398 to 2160; reading time 14 min.
- GitHub development only. Build, visual, accessibility and independent evidence checks outstanding.

- Follow-up editorial adjustment: moved the i-Exchange scope statement from background to problem definition, linking it to discovery findings. No deployment or browser checks.


- i-Exchange scope refinement: owner confirmed over 400 survey respondents from approximately 10,000 CI colleagues. Clarified discovery-led priorities and concurrent wider changes; removed article comparison from page (assets retained), unrelated banner/navigation and article-authoring detail. NPS contextualised as wider redesign outcome. Approximate source words 2176 to 2069, 24 images, 14 min read. No deployment or browser/build verification.

- Revised i-Exchange opening to lead with personal experience and bridge into discovery. Retained three storytelling assets and desktop captions; mobile uses three-column strip and collective caption. Added responsive storytelling guidance. GitHub development only; visual, build and viewer checks outstanding.

- Storytelling strip: retained uniform 5:4 image frames at both breakpoints, removed decorative borders, shadows and padding from story figures/images; preserved keyboard focus. Visual verification outstanding; no deployment.

- Fixed story image selectors to account for the runtime image viewer button wrapper; explicit equal-aspect button frames and centred contained images, decorative border override. Screenshot showed previous direct-child selectors missed wrapped images. Browser and embedded asset border verification outstanding.

- Confirmed green borders embedded in three original story JPEGs. Added lossless SVG viewport crops (3 source pixels per edge), preserving originals and updating displayed dimensions and illustration alt text. Browser verification outstanding; development only.

- Revised i-Exchange discovery framing and approved user-needs subsection: full knowledge base users, specialist and generalist frontline roles, learning and cross-team process lookup. Removed unverified filtered-search statistic pending original data. Development only; build and visual checks outstanding.

- Updated approved i-Exchange summary to distinguish wider service NPS from search and saved audience outcomes. Clarified sole design and research responsibility, lead researcher coaching and planning support, and first-person attribution in discovery. Retain collective language for genuine collaboration. Development only; rendered checks outstanding.

- Completed approved i-Exchange discovery priorities narrative, wider improvement pipeline, Google expectations and Jakob's Law, retained research quotes and screenshots, simplified problem statement heading. Development only; build and rendered checks outstanding.

- Added approved favourites narrative across discovery, homepage design and outcomes; clarified reduced search volume as a hypothesis with multiple possible contributors. Consolidated heuristic evaluation into discovery methods and removed standalone heading. Development only; build and visual checks outstanding.

- Revised discovery narrative following owner review: frontline workshops, differing needs, bookmark/versioning and Community/Teams workarounds, no premature solutions, removed redundant navigation quote. Added reusable semantic ResearchQuote component for two survey responses. Development only; build and visual checks outstanding.

- Positioned search and filter evidence alongside respective findings, added supporting transitions and corrected filter caption/alt text. Recreated filter prompt as a scalable SVG web graphic, explicitly labelled and original JPEG retained. Updated case study evidence standard. Build and visual checks outstanding; development only.

- Removed visible recreation label from faithful filter prompt illustration at owner's request; original and recreation provenance retained in repository. No deployment or visual checks.

- Added owner-approved qualitative finding on low filter usage. Exact pre-change filter rate remains an evidence gap; no percentage inferred from adoption or historical tripling claim. Development only; build and visual checks outstanding.

- Updated i-Exchange problem statement to reflect owner-confirmed research findings of colleague frustration and longer customer waits, rather than hypothetical delays. Development only; build and visual checks outstanding.

- Completed approved opening/discovery editorial review: user-centred summary priorities, expanded NPS, consistent role, corrected sitemap alt text, removed redundant theory and generic quote, moved analytics into body copy. Clarified faithful-redraw provenance rule. No build or visual checks; development only.

- Revised i-Exchange search chapter with owner-confirmed evidence: previous optimisation did not yield significant measurable improvement; survey and zero-result searches justified change; existing AskHR and IT relationships secured local support; UK pilot addressed international governance concerns; platform lead handled technical discussion after ideation submission. Introduced ServiceNow in opening. Preserved original governance image with caption. No exact zero-result rate asserted. Development only; build, visual and confidentiality checks outstanding.

- Applied approved chapter 3 editorial refinements: governance heading, concise evidence-to-decision connection and transition back to differing information needs. Development only; build, visual and confidentiality checks outstanding.

- Combined personalisation and prototyping into Making information relevant. Owner confirmed separate solution workshops with same user groups, rejected separate knowledge bases and role-based permissions, dashboard sketches, existing article audience categorisation, early prototype feedback and rejected personal profile idea. Retained all workshop and prototype images and prototype anchor; revised captions to avoid unsupported specific testing findings. Development only; build, visual and confidentiality checks outstanding.

- Approved chapter 4 editorial refinements: concise opening, affinity themes before evidence, direct technical rationale, profile introduction before wireframes, merged prototype subsection and transition into validation. Development only; build, visual, accessibility and confidentiality checks outstanding.

- Chapter 5 consolidated validation and concurrent delivery using owner-confirmed 12 exploratory one-to-one prototype sessions, 4,000 individual real queries proportionally sampled, 17 contributors over two weeks, rank-based adapted NPS scoring, manual filtering versus saved preference functionality, unoptimised AI search and separate engineering streams. Added scoring reflection to final chapter for later refinement. Existing numerical test results retained pending independent spreadsheet inspection; exact score units and three-stage delivery details still to verify. Owner confirmed positive prototype feedback and successful live AI rollout, improved NPS, reduced search volume and increased filtering for next chapter. Development only; build and visual checks outstanding.

- Completed approved i-Exchange editorial revisions: combined delivered experience, outcomes and ongoing maintenance; retained original comparisons, dropdown and NPS chart; refined reflection and summary; aligned visible CV page, homepage, work index, metadata and current guidance. Retrospective waiting-time model: 5.2m annual searches × assumed 5s before, 2.6m × assumed 2s after, difference / 3600 / 12 = 481.48 hours/month, rounded down to over 450. Assumptions are owner-approved recollections, not measured timings; annualised volumes assume sustained reduction; not a productivity or causal claim. Historical 200+ estimate superseded for current copy. 35% compares unfiltered original search with filtered AI search in controlled testing; NPS units and original spreadsheet/chart still require inspection. Qualitative search feedback and error-code/HR query content improvements owner-confirmed. Reading time recalculated using shared convention (approx 3110 words, 24 images, 18 minutes). PDF CV not modified; build, rendered layout, accessibility and confidentiality checks outstanding. Development only.

- Chapter six fine-toothed editorial review and owner-approved revisions: outcomes positioned beside delivered designs; 35% adapted search performance score moved to chapter five and terminology aligned across visible portfolio copy. Preferred audiences restore on reload after temporary changes; homepage compact promotional cards make room for separate incident/comms lists; search result context and direct sharing address owner-confirmed research frustrations. Complementary usability changes remain secondary to search and personalisation; discovery and reflection unchanged. Original comparison images, dropdown and chart retained. Reading time recalculated (3317 approximate words, 24 images, 19 minutes). Original numerical evidence, NPS units, confidentiality, rendered layout, accessibility and build verification remain outstanding. Downloadable CV unchanged. Development only.

- Corrected shared MoreCaseStudies top padding using existing responsive chapter spacing (32–64px), covering case studies and learnings. Also removed misleading i-Exchange related-card metric wording. Development only; rendered verification pending.

- Original search testing and satisfaction graphics independently inspected. Search scores 23/28/46/52; top-three results 53/56/66/70% respectively. Supersedes historical 35% and 5% claims: headline top-three 53% to 70%, AI-only +5 score points, combined +29 score points. Satisfaction graphic reports +11.7%; owner confirms percentage-point change, rounded displayed categories imply +11 points. Use colleague satisfaction score rather than conventional NPS. Raw datasets unavailable. Owner confirms all images checked and approved. Downloadable CV not changed. Development only; build and rendered checks pending.

- Owner corrected i-Exchange population to approximately 13,000 throughout, including approximately 5,000 branch colleagues. Survey response count unchanged. Online CV aligned; corrected PDF prepared separately, binary upload pending. Development only.

- Final i-Exchange editorial sweep: approved hero, summary and three reflections incorporated; copy tightened, chart alt text corrected, unsupported declining trend claim removed (graphic compares two years), international approval attribution qualified as helped secure. Owner-uploaded replacement PDF confirmed at existing public path. Reading time 19 minutes (3364 approximate words, 24 inline images). Source review completed; browser and assistive technology verification pending. Development only.

- Simplified featured i-Exchange homepage card to focus on service purpose, scale, search and personalisation; detailed metrics remain in the case study. Development only.

- Updated regression expectations for approved case study/learning grouping, navigation, featured subsets, debt advice title and i-Exchange evidence and outcomes. Preserved layout, accessibility, image viewer and other functional tests. Awaiting CI rerun before production.
