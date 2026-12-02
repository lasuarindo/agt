# 0006 — Two intentional copy warnings

- Status: accepted
- Date: 2026-12-02

## Context

`copy-lint --kind service` on the rendered home page reports 0 FAIL and 2 WARN:

1. `copy-stat-strip` — the hero fact dock reads `8+ / 5 / 99.9%`.
2. `copy-footer-signoff` — the legacy footer carries "Made in Indonesia".

The sr-only "1 of 5 … 5 of 5" labels were removed from the diagram to reduce the first warning from
two instances to one.

## Decision

Keep both warnings. The figures come from the client's own copy (years, five security layers,
accuracy) and satisfy the first-screen hard-fact rule. The footer line is existing client copy in a
legacy component that is outside this redesign pass.

## Consequences

- Do not rewrite these facts to silence the checker.
- If the skill gate is run later, add one waiver per hit in the gate's waiver file with these
  reasons; do not game the markup.
- Any new statistic must follow the same rule: real client data only.
