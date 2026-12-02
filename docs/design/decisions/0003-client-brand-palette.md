# 0003 — Use the client's brand palette

- Status: accepted
- Date: 2026-12-02

## Context

The trade deal for `service` / `agency` offered `card-pastels` (off-white with a pink accent),
`swap-pastels` and `cobalt-on-sand`. The first palette's pink accent clashes with the existing gold
and black AuthenticGuards logo. The skill directs client colours through its `brand` path instead of
a dealt palette.

## Decision

Freeze the client's own palette: ink `#1a1a1a`, gold `#c5a059`, gold-deep `#8c6f3d`,
cream `#faf8f5`, sand `#e8d09e`, paper `#ffffff`. The dealt type pairing `onest` is kept.

## Consequences

- `src/index.css` `@theme` is the single source of truth; `design.tokens.json` mirrors it and is
  checked by `.opencode/scripts/qa/check-tokens.mjs`.
- No violet, lavender, gradient or glow may be added to the page's own design.
- The pink deal and the history files are not re-run; this decision overrides them.
- The dealt type pairing is recorded as `onest`, but the implemented face is still Inter; wiring
  Onest is a separate pending task, not an excuse to re-deal.
