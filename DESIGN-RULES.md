# Services by Sam — design rules

Read alongside AGENTS.md, [CASE-STUDY-STANDARD.md](CASE-STUDY-STANDARD.md), DECISIONS.md and /design-system/. The source of colour, type and spacing primitives is src/styles/tokens.css.

## Foundations
- GDS-inspired, not a GOV.UK clone. Arial, clear hierarchy, accessible focus, content first.
- Existing semantic palette: white #FFFFFF, mist #EAF0F5, midnight #172B40, blue #245D91, secondary #465666, focus #FFDD75.
- Approved rem type scale: 12, 16, 20, 24, 32, 40, 48px equivalents. Case study H1 40px mobile / 48px desktop; H2 32px; H3 24px; H4 20px; body 16px; lead 20px mobile / 24px desktop; metadata 16px. Respect user text scaling.
- Use the 4px spacing grid and existing spacing tokens. Shared shell is the horizontal width authority; evidence keeps its own appropriate sizing.

## Case study formatting
- Shared hero: back link, H1, lead, organisation/role and relevant metadata. Keep the summary concise; no redundant outcome badges or decorative rules. On mobile below 768px, use 32px after the navigation row, 24px after the title, 32px after the lead, and a two-column organisation/role metadata grid with 20px row and 24px column gaps. Allow 48px below the metadata and 40px vertical padding in the separate summary band. Desktop retains its existing layout.
- Alternate full-bleed white and mist chapter backgrounds, starting with white hero, mist project summary, white first story chapter. Reflection follows the same rhythm. Confidentiality notes are supporting content, not a chapter. Place them after the summary using the shared confidentiality-note aside, mist background, token-based padding and no visible introductory label; do not use page-specific overrides.
- Section padding 32px mobile, 64px desktop, fluid between; no additional section margins. H2 bottom 24px; editorial H3 top 24px mobile / 32px desktop and bottom 12px; paragraph bottom 16px; captions 12px from evidence. Avoid stacking margins. Remove trailing margin in each chapter.
- Maintain semantic H1–H4 order. Component-specific labels, cards, comparison panels and metrics may have their own internal hierarchy and spacing.
- No decorative single-edge borders or redundant dividers. Preserve purposeful controls, focus, tables, diagrams and evidence.
- Shared stylesheet owns editorial formatting; page-level CSS only for specialist evidence layouts. Do not introduce another type scale or separate chapter background rules. Preserve approved copy, metrics, research and artefacts.

## Verification
Compare all case studies on mobile and desktop for backgrounds, heading sizes, spacing, alignment, overflow, image proportions and keyboard access. Record exceptions and testing limits in WORKLOG.md. Update the design-system reference when rules change. Development first; release only after approval.

## Editorial hierarchy reference: i-Exchange
- A heading introduces a meaningful topic, not every thought or a short list label. Use plain body text for transitions and evidence; convert real subsection labels from inline bold into H3. Keep list labels compact and distinct from headings. Preserve actual quotes; do not use blockquote for the author's own analysis or workshop prompts. Use selective emphasis for substantive problem statements or significant evidence. Interactive disclosure controls need clear affordances and focus, not decorative frames. Remove redundant repetition only where the original claim remains supported elsewhere.

## About and CV
- Use the same full-width white/mist alternating section bands as the homepage, starting with white. Keep content inside the shared responsive shell. Section padding uses 32–64px tokens with no inter-section margin. Existing content and local evidence/credential presentation remain intact.

- Every case study ends with the shared More case studies component (three other projects and a link to all work), then the contact/feedback prompt immediately before the footer. Do not add a separate return-to-work chapter or standalone trailing link; the hero already provides one. The shared layout must recognise case-study routes in both production and prefixed development previews.

- Case studies provide direct navigation through the More case studies list and all-work link, without separate previous/next indicators. Horizontal touch swipes are an optional enhancement: ignore vertical/short gestures, screen edges, zoom, multi-touch, interactive evidence and text selection; wrap from the last study to the first and vice versa, without preventing browser scrolling.

- Display the discreet 12px muted “Swipe for next” hint at the top right of the hero, alongside the back link, on touch-capable mobile widths below 768px only. Keep it non-interactive and avoid repeating it in the footer.

- On the My work index, case study titles use plain descriptive links without decorative arrows. Cards end with a labelled, wrapping list of evidence-supported key skills (five per project); no proficiency ratings or arbitrary skill indicators.

- Distinguish supplemental storytelling imagery from substantive research and design evidence. Compact responsive image strips with a collective caption are appropriate for storytelling sequences; preserve image proportions and access to enlargement. Do not apply this treatment to evidence requiring legibility or detailed comparison.
