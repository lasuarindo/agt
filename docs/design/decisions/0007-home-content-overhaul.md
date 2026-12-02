# 0007 — Home content overhaul

- Status: accepted
- Date: 2026-12-02

## Context

The first Home pass carried mission and vision paragraphs that already live on `/about`, plus long
section leads copied from generic overview copy. That duplicated facts across sections and pushed
the page to roughly 450 words for six screens, above the service copy budget.

## Decision

- Replace the mission/vision pair with three real milestones from `getHighlightedMilestones(t)`.
  The full story, mission, vision and timeline stay on `/about`.
- Use short `homeContent.*` leads (Indonesian and English) condensed from existing copy; no new
  claims, prices, quotes or figures.
- Keep the fixed section order and indices `AG`, `01`–`05`; keep the hero hard fact and the
  `L01`–`L05` spine unchanged.

## Consequences

- Mission/vision are not repeated on Home; the link to `/about` remains the only next step.
- The copy budget moves closer to the service target without removing the proof or the main action.
- If a fact is needed on another page, reuse its existing i18n key rather than adding a new claim.
