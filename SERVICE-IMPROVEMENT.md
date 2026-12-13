# Service improvement plan — 9 December 2026

Purpose: help recruitment audiences assess Sam's suitability, find relevant evidence and contact him. Apply the GOV.UK Service Standard proportionately.

## Approved direction (9 December; historical)
- Dedicated contact journey via header, homepage, CV, About, case studies and footer. LinkedIn first; add email only after Sam confirms public address. The initial no-form approach was superseded by the later Web3Forms alternative; see WORKLOG.md and BACKLOG.md.
- Feedback: self-reported role with recruiter, hiring manager, design/research professional, other professional, student/aspiring designer, other, prefer not to say. Preserve existing questions and optional comment; older records without role are unclassified.
- Publish honest Service Standard evidence and gaps on the build page.

## Research and measurement
- Sam to invite recruitment professionals and design peers for informal feedback; start with whoever is available, aim for a mix rather than a rigid sample quota.
- Prioritise qualitative comments and observed tasks: can they identify contribution, find relevant evidence, download CV and contact Sam?
- Review individual responses by role, counts and themes. Report sample size, avoid identifying individuals, and do not treat small voluntary samples as representative.
- Consider optional 0–10 recommendation question only after agreeing what it measures. NPS is descriptive with small samples, not a reliable KPI; report counts and reasons alongside it.
- Confirm Vercel Web Analytics is enabled and receiving page views; use aggregate page, referral, device/browser and coarse geography data where available. Do not infer visitor job title from analytics. Check plan support for contact/CV interaction events before implementation; avoid tracking personal identifiers.
- Agree baseline before setting targets. Review after meaningful feedback arrives, not an arbitrary traffic target.

## Assurance
- Dependency updates, reproducible lockfile, automated regression suite, accessibility review, confidentiality review, feedback retention/privacy notice, real storage verification and lightweight uptime/incident process.
- Keep public evidence accurate and distinguish proposed, implemented and verified work.

## Historical progress — 9 December 2026

These entries describe the state at the time. Current open actions are tracked in BACKLOG.md.
- GitHub Pages build for ed0a75c completed successfully. Browser and live storage verification still pending.
- Added factual privacy information and links; retention period, lawful basis review and deletion procedure still require owner decisions. Not a legal compliance claim.
- Added lightweight research guide; no participants recruited or results claimed.
- Analytics dashboard must be checked by owner: available connector does not expose analytics enablement or counts.

- Dependency upgrade and 78 browser checks passed in isolated environment with fonts installed; package versions and repeatable test suite committed. At this point lockfile transfer was outstanding; subsequently resolved (see next entry). CI checks added; actual CI and Vercel outcomes still to verify. No claim of full accessibility compliance.

- Lockfile generation and audit succeeded in GitHub Actions; verified file committed to development. CI switched to npm ci; final CI verification pending.
