# Portfolio working agreement

Read this file before making changes. Sam's latest explicit instructions take precedence. Keep this file updated when new conventions are agreed.

## Design
- Follow GDS-inspired principles: clear language, predictable navigation, accessibility and logical hierarchy. Do not directly adopt GDS branding, assets or its design system.
- Preserve the established visual language and reuse existing components. Inspect the current implementation before introducing new patterns.
- Design responsively and support keyboard navigation, visible focus, semantic headings and meaningful image alternatives.

## Copy
- Use natural British English and preserve Sam's voice. Make minimal edits to existing approved copy.
- No em dashes, eyebrow headings, artificial contrasts or formulaic slogans such as 'two X, one Y'.
- Avoid invented claims, inflated seniority, outcomes or metrics. Describe collaborative work accurately.

## Case studies
- Introduction order: title, opening statement, project details, outcomes, then seven collapsed summary questions. Do not include a contents section in the introduction.
- Inspect the approved Community case study for the exact question labels, component patterns and layout before migrating another case study. Do not invent missing labels.
- Preserve the evidence, constraints, exploration, validation, implementation, outcomes and reflection where supported by the original material.
- Keep original imagery and annotations. Migrate image assets into the new repository and verify references, rather than silently omitting them or relying on fragile external links.

## Development workflow
- Inspect the current branch, existing files and relevant components before editing.
- Keep changes scoped to the requested work. Preserve unrelated pages, approved copy and features.
- Where supported, group related file and image changes in a single coherent commit. Verify image paths, links and rendering. Run available build and accessibility checks; report checks that could not be run.
- Never commit secrets or API keys.
- Report what changed, the commit, and any outstanding issues. Do not claim a deployment or successful test without verification.

## Continuity
- At the end of substantial work, record the current state, outstanding tasks and relevant decisions in a short handover (for example, WORKLOG.md). Update rather than duplicate stale instructions.
- When starting a new chat, read this file, the latest handover if present, and relevant repository files before continuing.
- Initial context (9 December 2026): Community case study is the reference for the new case study format. i-Exchange migration is the next requested task; inspect current repository state before assuming its progress.

These rules consolidate recovered conversation decisions and proposed engineering safeguards. Confirm uncertain details against existing approved pages or with Sam.
