# 0005 — Defer the dealt moment

- Status: pending
- Date: 2026-12-02

## Context

The moment deal returned `pinned-chapters` (seed `80ff0461`): a step section held for two screens,
requiring three real step photographs and the kit's moment scripts. The client has supplied no such
photographs, and substituting unrelated stock would violate the identity anchor.

## Decision

Do not install a moment in this pass. Record the deal here and in `DESIGN.md` so it is not re-drawn.

## Consequences

- There is no `data-moment` section yet; the skill gate would fail `moment-none` if run now.
- The gate has therefore not been claimed as passing.
- When the three photographs arrive, mount the dealt moment, add its assets, re-run `capture-home.ps1`
  and update this record to accepted.
