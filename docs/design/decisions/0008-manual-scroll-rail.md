# 0008 — Manual scroll rail exception

- Status: accepted as policy; no rail implemented yet
- Date: 2026-12-02

## Context

A horizontal rail is a common corporate-site pattern for timelines and partner lists. The blanket
`Never: carousel` rule in `DESIGN.md` was written to stop auto-advancing, content-hiding widgets.
Those two things are not the same: a rail can keep every item readable and let the visitor move the
scroll position manually, which serves UX without hiding proof.

The request is specifically for pages where a dense horizontal list is genuinely useful (for example
the `/about` timeline), not for adding motion to the Home hero.

## Decision

Allow a **manual scroll rail** as the single exception to the carousel ban, under all of these
constraints:

1. Native `overflow-x-auto` with `scroll-snap-type: x proximity`; controls call `scrollBy`.
2. No active-item state, no hidden panels, no auto-advance, timer, loop or timed tab.
3. Controls are at least 44px, labelled, keyboard reachable, keep focus after clicking, and disappear
   when there is nothing to scroll.
4. Smooth scroll only when `prefers-reduced-motion` is not set; otherwise instant.
5. At 768px and below the rail becomes a two-column grid with visible overflow; at 390px it stacks,
   preserving `scrollWidth == viewportWidth`.
6. One implementation in `src/ui/ScrollRail.tsx`, not per-page variants.
7. Real client data only; no new figures, quotes or invented items.

First intended use: the `/about` timeline. Home keeps its fixed six-section grammar unless a separate
amendment is made.

## Consequences

- Carousels, autoplay and content-hiding tabs remain banned everywhere.
- The skill gate may still flag a rail as carousel-like. Record one waiver per finding with this ADR
  as the reason; do not game the markup or hide the finding.
- The rail must be checked in its stacked mobile form and with reduced motion enabled, not only at
  1440px.
- If a future rail needs auto-advance or hidden panels, that is a new decision, not an extension of
  this one.
