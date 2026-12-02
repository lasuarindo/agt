# 0004 — Keep the eight legacy hero variants

- Status: accepted
- Date: 2026-12-02

## Context

Early development produced eight hero components under `src/components/home/`. Seven became
unused, and `tests/HeroVariants.test.tsx` exists only to exercise them. `HeroSectionCorporate` was
the active one before the redesign. Dead-code cleanup would normally remove them.

## Decision

Keep all eight files, the test and the commented alternative-import block in `src/view/Home.tsx`.
They are an intentional archive of the variant selection, not an oversight.

## Consequences

- `Home.tsx` imports only `HeroCompany`; legacy heroes are preserved on disk and in git history.
- Do not delete them as "unused", do not rewrite their copy, and do not move them into the new
  `company/` folder.
- The test suite continues to run all variant tests unchanged (13/13 passing at the time of writing).
