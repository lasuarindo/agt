# AuthenticGuards — design contract

This file is the authority for UI work on this repository. Random deals, history files and
trend-following do not override it. Read it before editing any component under `src/shared/ui/`,
`src/pages/components/home/company/` or `src/app/layout/`.

Decisions and their reasons live in [`docs/design/decisions/`](docs/design/decisions/).
Machine-readable token values live in [`design.tokens.json`](design.tokens.json).

## For agents

1. Read this file and the decision records before changing UI.
2. Do not re-deal the palette, hero, type pairing or moment — they are frozen below.
3. Check that `design.tokens.json` still matches the `@theme` block in `src/app/styles/index.css` (the table
   below is the human-readable form). When the local workspace exists, run
   `node .opencode/scripts/qa/check-tokens.mjs`; `.opencode/` is intentionally not committed, so a
   fresh clone compares the values manually.
4. After a UI change, regenerate browser evidence with
   `.opencode/scripts/qa/capture-home.ps1` and keep the criteria in **Verification** below.

## Identity anchor

The site is a company profile for a B2B anti-counterfeit platform, not a self-serve SaaS and not a
place. Its recognisable features are deliberately few:

- a **statement hero**: one calm sentence over a flat cream ground, facts docked under a hairline;
- the **five security layers** as a still stack of five paper bands with `L01`–`L05` station codes;
- a **serial label system**: a boxed index (`AG`, `01`–`05`), a small caps eyebrow and a gold hairline
  running to the right edge of `.wrap`, with tabular numerals and no extra font;
- **gold hairline rules and small caps labels** on flat paper/cream surfaces;
- the hard fact **"Since 2017"** on the first screen, in the same wording in both languages;
- real brand/client names, never invented quotes or stock photography.

There is no gradient, glow, blur, glass panel, tilted card, carousel or scroll-driven reveal.
Those are not "missing polish"; they are excluded by kind (`service`, site-kind `other`).

## Tokens

`src/app/styles/index.css` `@theme` is the single source of truth. `design.tokens.json` mirrors it for tools
and is verified by `check-tokens.mjs`. Do not add a third copy.

| Token | Value | CSS variable | Use |
| --- | --- | --- | --- |
| ink | `#1a1a1a` | `--color-ink` | primary text, solid button, dark closing section |
| ink-soft | `#2a2a2a` | `--color-ink-soft` | reserved |
| gold | `#c5a059` | `--color-gold` | hairlines, diagram ticks |
| gold-deep | `#8c6f3d` | `--color-gold-deep` | highlights, eyebrow labels, links |
| cream | `#faf8f5` | `--color-cream` | hero and calm section grounds |
| sand | `#e8d09e` | `--color-sand` | borders, text on the dark section |
| paper | `#ffffff` | `--color-paper` | default ground, card interiors |
| muted | `#6b6b6b` | `--color-muted` | secondary copy |
| line | `#e8d09e` | `--color-line` | all hairlines and card borders |
| radius | `1rem` | `--radius-card` | buttons and cards |
| shadow | see JSON | `--shadow-card` | hover lift only |

**Type:** the dealt pairing is Onest, but the implemented `--font-sans` is currently Inter, loaded
via `@fontsource/inter` in `index.html`. Wiring Onest is pending — do not assume the deal has been
applied. New components use display 400, body 400, labels/buttons/strong 500; never 700/800.

**Edges:** `.wrap` = `width: 100%; max-width: 80rem; margin-inline: auto; padding-inline: 1rem`,
`2rem` from 768px. Every section uses exactly one `.wrap`. No element may sit outside it.

## Section grammar

Order is fixed. Each section is one screen tall at 1440×900 (`--h: 1`), has one `h2` first, and is
built with `Section` from `src/shared/ui/Section.tsx`.

| `id` | Component | One idea | Visual | Tone |
| --- | --- | --- | --- | --- |
| `hero` | `HeroCompany` | product counterfeiting, for brand owners | type + fact dock | cream |
| `solutions` | `SolutionsSection` | the two marking services | two linked rows, real icons | paper |
| `technology` | `SecurityLayersSection` | five layers, one system | five stacked bands, `L01`–`L05` | cream |
| `company` | `CompanySection` | eight years of authenticity | three milestones with real descriptions | paper |
| `proof` | `TrustSection` | real brand partners | up to eight client marks: logo, name, since; view-all link | cream |
| `contact-cta` | `ContactCtaSection` | one action: consultation | one outlined button | ink |

Keep the hero alone on the first screen. Do not add a section between these, and do not let a
neighbour's heading peek into the current screen. Supporters, investors, media coverage and the
timeline belong on `/about`, not here.

### `/about` grammar (see `0010`)

Statement hero `AG` + eight numbered sections in fixed order; one idea per screen; `Section`
with `screens` 1 or 2 only; no new sections inserted. `data-enter` on the hero only.

| `id` | Component | One idea | Visual | Tone | Index |
| --- | --- | --- | --- | --- | --- |
| `about-hero` | `AboutHeroSection` | eight years protecting authenticity | `about.hero`, "Since 2017", one CTA `/contact` | cream | `AG` |
| `story` | `StorySection` | it began with concern | `about.story` p1–p3 + type-led quote | paper | `01` |
| `conviction` | `ConvictionSection` | mission, vision, values | `about.missionVision` + `about.coreValues` 3×2 | cream | `02` |
| `timeline` | `TimelineSection` | eight events, six highlights | `lasuarindo` format + interactivity (ADR 0011): `timeline-years`+`timeline-year__dot`, `aria-pressed`, `timeline-detail`+`timeline-detail__rows`, prev/next, one-time scroll, `aria-live`; **not** `ScrollRail`; full list grouped by year; no filters | paper | `03` |
| `impact` | `ImpactSection` | numbers that speak | six `about.impact` facts, static, no counters | cream | `04` |
| `people` | `PeopleSection` | led by experts | `team` 4 leadership + `overview:team`; link `/about/our-team` | paper | `05` |
| `offices` | `OfficesSection` | three offices, one reach | `offices` + hours + maps | cream | `06` |
| `penghargaan` | `PenghargaanSection` | recognised by industry | awards + certifications (`sertifikasi` padat); link `/about/awards` | paper | `07` |
| `didukung` | `DidukungSection` | supported by | supporters + investors/backers; `overview:supporters`+`overview:investors` | cream | `08` |
| `diliput` | `DiliputSection` | covered by media | `getMediaCoverageData`; `overview:media` | paper | `09` |
| `contact-cta` | `AboutContactCtaSection` | one action: consultation | one outlined button `/contact` | ink | `10` |

New components live in `src/pages/components/about/company/`. Old `src/pages/components/about/*` are kept on
disk untouched as an archive (ADR 0004 pattern). `/about/our-team` and `/about/awards` remain
standalone routes (not anchors), rebuilt with `Section`/`Button`, richer than the `/about`
summaries, no filters. No photographs exist; icons stand in; photo slots are documented in `0010`.
Photo slots are filled later with real client assets; nothing invented.

Section indices are fixed: hero `AG`, solutions `01`, technology `02`, company `03`, proof `04`,
CTA `05`. The hero repeats the motif as `AG / Sejak 2017 / Asia Pasifik` above its fact dock.

## Component contracts

- `Button` (`src/shared/ui/Button.tsx`): one pair only — solid primary, outlined secondary. Minimum
  height 48px. Labels are verb + object; at most two hero actions.
- `Section` (`src/shared/ui/Section.tsx`): props `id`, `title`, `eyebrow`, `index`, `lead`, `tone`,
  `screens`. Renders `section > .wrap`, with `min-height: calc(var(--h) * 100svh)`. When `index` is
  present, the header is `boxed index + eyebrow + hairline to the right edge`; keep this exact
  composition on every section.
- Motion lives in CSS classes (`u-enter`, `u-lift`, `u-step`, `u-zoom`, `u-underline`). `data-enter`
  appears on the hero **only**. No `motion/react` fade-in in new sections.
- `prefers-reduced-motion` must leave everything visible and still.

## Copy voice card

Register: factual, calm, B2B, Indonesian-first with an English mirror. The fact sheet is the
existing `i18n/locales/{id,en}/*.json` data — nothing may be invented there.

- H1: category + buyer, 2–8 words. Current: "Lindungi Merek Anda dari Pemalsuan Produk".
- One hard fact on the first screen: "Sejak 2017".
- Headings contain a noun. Buttons are verb + object. One brand line per page.
- Avoid generic claims ("solusi terbaik", "standar industri"), stock phrases and "not X but Y".
- Device budget: one two-fragment heading, no negation run, no dry one-line closer.
- Home may carry fuller copy when every sentence comes from existing i18n data; the current depth is
  a recorded choice, not drift (see [`0009`](docs/design/decisions/0009-home-content-depth.md)).

`copy-lint` on the rendered page reports **0 FAIL**. Two WARNs are intentional and documented in
[`0006`](docs/design/decisions/0006-copy-warnings.md).

## Assets and slots

- Product, team and office photographs must come from the client. None exist yet. Until then the
  hero and cards are type-led — **do not substitute unrelated stock photography**.
- Wikimedia stand-in searches were rejected: results showed third-party logos or security keys,
  not our subject. Search history is internal, under `.opencode/`.
- The `VITE_API_LOGO_DEV` token is valid (`GET https://img.logo.dev/<domain>?token=…` returns 200;
  a `HEAD` request returns 404 and is not a valid check). `TrustSection` deduplicates clients and
  puts logo-bearing ones first, then requests the real logo and falls back to a client-name tile on
  `onError`. Keep the token in `.env` and in the `logodev` deploy environment, and keep real `alt`
  text.
- `share.jpg` and the canonical domain are still to be supplied.

## Frozen decisions (do not re-deal)

| Decision | Value | Reason |
| --- | --- | --- |
| page type / site-kind | `service` / `other` | company profile, not a self-serve app |
| hero | `statement` | no client photograph; trust-led subject |
| type pairing | `onest` | calm, readable, trusted for services |
| palette | client brand (ink/gold/cream) | dealt `card-pastels` pink clashes with the logo |
| moment | `pinned-chapters` (pending) | needs three real step photographs; see `0005` |
| deal seed / history | `80ff0461` / internal `.opencode/.taste-skill/` | recorded once, not re-run |

## Never

- Violet or lavender; gradient, blur, backdrop-filter, glow, print texture, WebGL or canvas.
- Fade/rise/parallax on scroll; tilt; carousel; timed tabs; autoplay. The sole exception is a manual
  scroll rail under the constraints below.
- Centred hero, empty grey panels, "three feature cards" template, repeated section composition.
- Invented clients, quotes, figures or prices.
- Deleting or rewriting the eight legacy `HeroSection*` files and `HeroVariants.test.tsx` — they are
  an intentional archive of the early variant selection.
- Editing kit files, hiding checks, or waiving a failure without a reason in the decision records.

## Manual scroll rail exception (ADR 0008)

Carousels, autoplay and content-hiding tabs stay banned. A **manual scroll rail** is allowed only in
sections named in [`0008`](docs/design/decisions/0008-manual-scroll-rail.md). It is a scroll
container, not a panel switcher: all items remain in the DOM and readable, and the controls only
move the scroll position. It is not an auto-advancing carousel.

Allowed behaviour:

- Native `overflow-x-auto` with `scroll-snap-type: x proximity`; buttons call `scrollBy`, never set an
  active item and never hide siblings.
- No auto-advance, timer, loop, timed tab or infinite scroll.
- Prev/next controls are at least 44px, carry `aria-label`, keep focus on the button after a click,
  and are absent when there is nothing to scroll.
- Smooth scrolling only when `prefers-reduced-motion` is not set; otherwise the scroll is instant.
- At 768px and below the rail becomes a two-column grid with `overflow: visible`; at 390px items
  stack, so `scrollWidth == viewportWidth` still holds.
- No scroll-linked reveal, tilt, extra zoom, new font or new figure.
- Implement once in `src/shared/ui/ScrollRail.tsx`; do not hand-roll a rail per page.

A rail may make the skill gate report a carousel-like FAIL. Record one waiver per finding with ADR
0008 as its reason; never hide the finding or waive without that reason. The policy is accepted; the rail is implemented once in `src/shared/ui/ScrollRail.tsx`, first used on
`/about` timeline `03`, not Home.

## Verification

Regenerate evidence (headless browser via the `agent-browser` CLI):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .opencode/scripts/qa/capture-home.ps1
node .opencode/scripts/qa/check-tokens.mjs   # local helper only; compare values manually on a fresh clone
```

Criteria: no horizontal overflow at 1440/1024/820/768/390; `scrollWidth == viewportWidth`; no
broken images; every control outside running text at least 44px tall; `h1` is the first heading;
six sections, each one screen at 1440; `copy-lint --kind service` reports 0 FAIL. Where a rail is
used, its stacked mobile path and reduced-motion path are checked too.

Baseline at the time of writing: build PASS, 13/13 tests PASS, browser criteria PASS, copy 0 FAIL /
2 intentional WARNs. The skill finish gate has **not** been run; legacy pages and components outside
this contract would still fail it.

## Decision records

- [0001 — Service kind](docs/design/decisions/0001-service-kind.md)
- [0002 — Statement hero](docs/design/decisions/0002-statement-hero.md)
- [0003 — Client brand palette](docs/design/decisions/0003-client-brand-palette.md)
- [0004 — Legacy hero archive](docs/design/decisions/0004-legacy-hero-archive.md)
- [0005 — Pending moment](docs/design/decisions/0005-pending-moment.md)
- [0006 — Intentional copy warnings](docs/design/decisions/0006-copy-warnings.md)
- [0007 — Home content overhaul](docs/design/decisions/0007-home-content-overhaul.md)
- [0008 — Manual scroll rail exception](docs/design/decisions/0008-manual-scroll-rail.md)
- [0009 — Home content depth](docs/design/decisions/0009-home-content-depth.md)
- [0010 — `/about` redesign](docs/design/decisions/0010-about-redesign.md)
- [0011 — `/about` timeline + section split + density](docs/design/decisions/0011-about-timeline-and-section-split.md)
- [0012 — structure, aliases, full-English naming](docs/design/decisions/0012-structure-aliases-full-english.md)
