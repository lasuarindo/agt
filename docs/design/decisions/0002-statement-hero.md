# 0002 — Statement hero, not a photograph hero

- Status: accepted
- Date: 2026-12-02

## Context

The hero deal was run with `--type service --has ground` because the client has supplied no product,
team or office photographs. It returned `statement`: one calm sentence over a flat ground with
facts docked at the foot. Stand-in searches were rejected because the results showed third-party
logos or unrelated security keys.

## Decision

Build a type-led hero (`HeroCompany`) with a cream ground, "Since 2017" as the hard fact, a 2–8 word
h1 naming the buyer and the problem, two actions at most, and four real figures under a hairline.

## Consequences

- `data-enter` and `.u-enter` are on the hero only; nothing else fades in.
- The hero occupies exactly one screen at 1440×900 and 390×844.
- A photograph may replace or accompany the hero only when the client supplies the real asset;
  that is a new decision and an updated `DESIGN.md` entry.
- The numerical fact dock is the reason for one intentional `copy-lint` WARN (see `0006`).
