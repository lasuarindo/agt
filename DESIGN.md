# AuthenticGuards — Design Contract

This document is the authority for the visual and interaction design of the site. It records the
design rules only: identity, tokens, layout, section grammar, components, motion, imagery, copy and
accessibility. Implementation status, agent workflow, verification commands and decision history live
outside this file. A change that alters this contract requires a recorded design decision; it must not
be edited silently.

## Identity anchor

The site is a company profile for a B2B anti-counterfeit platform, not a self-serve SaaS and not a
marketplace. Its recognisable features are deliberately few:

- a **statement hero**: one calm sentence over a flat cream ground, facts docked under a hairline;
- the **five security layers** as a still stack of five paper bands with `L01`–`L05` station codes;
- a **serial label system**: a boxed index (`AG`, `01`–`10`), a small-caps eyebrow and a gold hairline
  running to the right edge of `.wrap`, with tabular numerals and no extra font;
- **gold hairline rules and small-caps labels** on flat paper/cream surfaces;
- the hard fact **"Since 2017"** near the top of the page, in the same wording in both languages;
- real brand and client names; never invented quotes or stock photography.

There is no gradient, glow, blur, glass panel, tilted card, carousel or scroll-driven reveal. Those
are not missing polish; they are excluded by kind (`service`, site-kind `other`).

## Design tokens

`src/app/styles/index.css` `@theme` is the single source of truth. `design.tokens.json` mirrors it for
tools. Do not add a third copy.

Radius follows three tiers: **controls** use `--radius-card` (1rem), **editorial surfaces**
(panels, ledgers, tags, stamps, modals, logo walls) are square, and only genuinely circular
shapes (dots, progress ring, avatars) use a full radius.

| Token | Value | CSS variable | Use |
| --- | --- | --- | --- |
| ink | `#1a1a1a` | `--color-ink` | primary text, solid button, dark closing section |
| ink-soft | `#2a2a2a` | `--color-ink-soft` | CTA band above the footer |
| gold | `#c5a059` | `--color-gold` | hairlines, diagram ticks |
| gold-deep | `#8c6f3d` | `--color-gold-deep` | highlights, eyebrow labels, links |
| cream | `#faf8f5` | `--color-cream` | hero and calm section grounds |
| sand | `#e8d09e` | `--color-sand` | borders, text on the dark section |
| paper | `#ffffff` | `--color-paper` | default ground, card interiors |
| muted | `#6b6b6b` | `--color-muted` | secondary copy |
| line | `#e8d09e` | `--color-line` | all hairlines and card borders |
| radius | `1rem` | `--radius-card` | buttons and cards |
| shadow | see `design.tokens.json` | `--shadow-card` | hover lift only |

## Typography

One sans-serif family only, loaded through the shared `--font-sans` token. The frozen pairing is
**Onest**; do not introduce another family.

Weights: display 400, body 400, labels/buttons/strong 500; never 700/800. Use tabular numerals for
indices, years and facts.

## Layout and spacing

- `.wrap` is `width: 100%; max-width: 80rem; margin-inline: auto; padding-inline: 1rem`, `2rem` from
  768px. Every section uses exactly one `.wrap`; no element may sit outside it.
- Sections are content-sized. Vertical rhythm comes from spacing, not viewport height. Never set
  `min-height: 100svh` on a section.
- One `h2` first and one idea per section. A dense section may run longer; a calm section gets more
  air. Do not equalise section heights.
- The hero opens the page and may carry more air than a standard section, but it stays content-led.
  Do not force it to fill the first viewport, and do not reserve a fixed first-screen height.
- Separate adjacent sections with a tone change or a hairline, not with forced empty height.
- Breakpoints to protect: 1440, 1024, 820, 768 and 390. No horizontal overflow at any of them;
  `scrollWidth == viewportWidth`.
- Controls outside running text are at least 44px tall; buttons are at least 48px tall.

## Page rhythm

- Standard section padding is `clamp(4rem, 8vw, 7rem)` block. Dense proof sections may use
  `clamp(3rem, 6vw, 5rem)`; calm sections take the larger end.
- Use one spacing scale. Do not add ad-hoc section margins or gaps to compensate for short content.
- Rhythm is contrast: a calm section with more air followed by a dense proof section with tighter
  spacing. Equal spacing everywhere is not rhythm.
- At 1440×900 the page flows continuously. No section is required to end at the fold.
- At browser zoom, short viewports or long copy, sections must not stretch into empty space.

## Section grammar — home

Order is fixed. Do not add a section between these rows.

| `id` | One idea | Visual | Tone | Index |
| --- | --- | --- | --- | --- |
| `hero` | product counterfeiting, for brand owners | type + fact dock | cream | `AG` |
| `solutions` | the two marking services | two linked rows, real icons | paper | `01` |
| `technology` | five layers, one system | five stacked bands, `L01`–`L05` | cream | `02` |
| `company` | eight years of authenticity | three milestones with real descriptions | paper | `03` |
| `proof` | real brand partners | up to eight client marks: logo, name, since; view-all link | cream | `04` |
| `offices` | three offices, one reach | three-column contact ledger: city, address, phone, map | paper | `05` |
| `contact-cta` | one action: consultation | one outlined button | ink | `06` |

Recorded 2026-12-07: `offices` was added between `proof` and `contact-cta`; the full office
detail (hours, emails, social) stays on `/about` and `/contact`.

The hero repeats the motif as `AG / 2017 / Asia Pacific` above its fact dock. Supporters, investors,
media coverage and the timeline belong on `/about`, not here.

## Section grammar — `/about`

Statement hero `AG` plus numbered sections in fixed order; one idea per section; sections are
content-sized and may vary in length; no new sections inserted. The hero carries the entrance
treatment only.

Recorded 2026-12-07: section layouts alternate (editorial spread, fact grid, ledger rows) and no
serial numbers are rendered on this page. Part markers were tried and removed again because
their labels duplicated the section eyebrows. Two content blocks (`impact`, `recognition`) use
the same one-time `Reveal` as the home motion set.

Timeline reworked 2026-12-07 for reading: the rail carries unique years only, the quarter sits in
each event row, and one event opens a native `<dialog>` with the full record. The duplicated full
list below the rail was removed; all events stay reachable through the year rail.

Supported-by split 2026-12-07 (user-approved): `supported-by` now carries strategic partner marks
only, and the new `backed-by` row carries investor and backer marks. This is the one recorded
exception to "no new sections inserted"; `media-coverage` and `contact-cta` moved to `10`/`11`.

| `id` | One idea | Visual | Tone | Index |
| --- | --- | --- | --- | --- |
| `about-hero` | eight years protecting authenticity | hero statement, "Since 2017", one CTA `/contact` | cream | `AG` |
| `story` | it began with concern | story paragraphs plus a type-led quote | paper | `01` |
| `conviction` | mission, vision, values | mission/vision plus a 3×2 values grid | cream | `02` |
| `timeline` | eight events, six highlights | unique-year rail, active-year event list with the quarter per row, detail dialog, prev/next; no filters | paper | `03` |
| `impact` | numbers that speak | six static facts, no counters | cream | `04` |
| `people` | led by experts | four leadership members plus overview; link `/about/our-team` | paper | `05` |
| `offices` | three offices, one reach | offices, hours and maps | cream | `06` |
| `recognition` | recognised by industry | awards and certifications, dense; link `/about/awards` | paper | `07` |
| `supported-by` | supported by | strategic partner marks | cream | `08` |
| `backed-by` | backed by | investor and backer marks | paper | `09` |
| `media-coverage` | covered by media | two-column press index: year, outlet, title, outbound arrow | paper | `10` |
| `contact-cta` | one action: consultation | one outlined button `/contact` | ink | `11` |

`/about/our-team` and `/about/awards` remain standalone routes, not anchors. They use the same
`Section` and `Button` grammar, are richer than the `/about` summaries, and have no filters. When
client photography is unavailable, icons and type stand in; photo slots are reserved for real client
assets and nothing is invented.

## Component contracts

- **Button**: one pair only — solid primary and outlined secondary. Minimum height 48px. Labels are
  verb + object. At most two actions in the hero.
- **Section**: a content-sized band with one `h2` and one idea. Vertical padding comes from the page
  rhythm scale; never `min-height: 100svh`. Optional header anatomy is a boxed index, a small-caps
  eyebrow and a gold hairline to the right edge of `.wrap`; keep that composition on every indexed
  section. Tone is one of cream, paper or ink. Never nest one `.wrap` inside another.
- **Card**: paper ground, `--radius-card`, hairline border, hover lift only. No gradient overlay.
- **Motion utilities**: `u-enter`, `u-lift`, `u-step`, `u-zoom`, `u-underline`. The hero entrance is
  the only entrance treatment; do not add scroll-triggered entrances to new sections.

## Motion and interaction

Motion explains state, relationship and hierarchy, or it is decoration. The page has **one authored
moment**; everything else is quiet feedback.

- **Focal moment (hero only):** the statement resolves once — a mask or clip reveal of 500–800ms,
  with the hard fact docking at the foot. Never repeat that entrance on another section.
- **Feedback (100–300ms):** link underline sweep, button press, a card hover lift carried by the
  inner surface while the card itself stays still, logo tiles moving from neutral to full colour,
  index numerals and their hairline extending on hover, and a small confirmation after copying a
  contact detail.
- **Continuity:** a tone change or a hairline explains a section boundary. Do not animate the
  boundary itself.
- **Material:** `transform` and `opacity` only. Blur, shadow and filter stay bounded to one region.
  Never animate `width`, `height`, `top`, `left` or margins.
- **Timing:** 100–150ms immediate feedback, 150–300ms routine state, 300–500ms layout or overlay,
  500–800ms the focal entrance. Exits are faster than entrances. Ease with
  `cubic-bezier(0.16, 1, 0.3, 1)`; no bounce or elastic by reflex.
- **Reduced motion:** remove spatial movement and keep opacity, colour and state changes. Feedback
  that confirms an action stays legible.
- **Never hidden:** content is never revealed only by interaction. Every item stays in the DOM and
  readable, and a failed script leaves the page visible.
- **Not allowed:** fade/rise/parallax on scroll, tilt, count-up on scroll, cursor followers,
  scroll-jacking, text scramble, autoplay carousels, timed tabs and gradient blobs. The only
  exceptions are the manual scroll rail, the logo marquee and the recorded home motion set below.

### Home motion set (recorded 2026-12-07)

The home page carries one controlled layer in addition to the hero entrance: one-time 450ms
section reveals (`Reveal`), a 55s fact ticker, a 48s client marquee, a 70s seal rotation, a
scroll-drawn year thread and a hairline scroll progress. It uses `transform` and `opacity` only,
runs once, pauses on hover/focus where it moves continuously, and stops completely under
`prefers-reduced-motion`. No parallax, tilt, count-up, scroll-jacking or autoplay carousel is added.

### Logo marquee exception

A single logo strip may scroll automatically, and only under all of these conditions:

- Real client logos only; no invented or stock marks.
- Slow and constant in one direction, 40–60s per loop; speed does not change on hover.
- Pauses on hover and on keyboard focus; the duplicated track is `aria-hidden`.
- With `prefers-reduced-motion` the strip becomes a static wrapped grid.
- It carries no text, figures or claims, and it never blocks reading.

## Home text ticker exception

The home page may carry one text ticker built only from existing i18n facts. It is slow and
constant (55s), pauses on hover and focus, duplicates its track as `aria-hidden`, and becomes a
static row under `prefers-reduced-motion`. It carries no new claims or figures.

## Manual scroll rail exception

A manual scroll rail is allowed only in the sections that explicitly specify it. It is a scroll
container, not a panel switcher: all items remain in the DOM and readable, and the controls only move
the scroll position.

- Native `overflow-x-auto` with `scroll-snap-type: x proximity`; buttons call `scrollBy`, never set an
  active item and never hide siblings.
- No auto-advance, timer, loop, timed tab or infinite scroll.
- Prev/next controls are at least 44px, carry `aria-label`, keep focus on the button after a click,
  and are absent when there is nothing to scroll.
- Smooth scrolling only when `prefers-reduced-motion` is not set; otherwise the scroll is instant.
- At 768px and below the rail becomes a two-column grid with `overflow: visible`; at 390px items
  stack, so `scrollWidth == viewportWidth` still holds.
- No scroll-linked reveal, tilt, extra zoom, new font or new figure.

## Imagery and assets

- Client photography is the only approved source. When it is unavailable, the hero and cards are
  type-led; use icons or neutral placeholders, not unrelated stock photography.
- Real brand and client logos only. Deduplicate clients, place logo-bearing ones first, request the
  real logo, and fall back to a client-name tile on error. Keep real `alt` text.
- Never invent clients, quotes, figures, prices or product claims.

## Copy and voice

Register: factual, calm, B2B, Indonesian-first with an English mirror. The fact sheet is the existing
`i18n/locales/{id,en}/*.json` data; nothing may be invented there.

- H1: category + buyer, 2–8 words. Example: "Lindungi Merek Anda dari Pemalsuan Produk".
- One hard fact near the top of the page: "Since 2017" in the same wording in both languages.
- Headings contain a noun. Buttons are verb + object. One brand line per page.
- Avoid generic claims ("solusi terbaik", "standar industri"), stock phrases and "not X but Y".
- Device budget: one two-fragment heading, no negation run, no dry one-line closer.
- Home may carry fuller copy, but only when every sentence comes from existing i18n data.

## Accessibility

- Body text and essential UI meet contrast requirements against their ground; never rely on colour
  alone.
- Focus is visible on every interactive element. Keyboard order follows visual order.
- Icon-only controls carry an accessible name. Decorative images are hidden from assistive technology;
  meaningful images keep real `alt` text.
- `prefers-reduced-motion` leaves everything visible and still.
- `h1` is the first heading on the page. Headings do not skip levels.
- Every control outside running text is at least 44px tall.
- No horizontal overflow at 1440, 1024, 820, 768 or 390; `scrollWidth == viewportWidth`.

## Never

- Violet or lavender; gradient, blur, backdrop-filter, glow, print texture, WebGL or canvas.
- Fade/rise/parallax on scroll; tilt; carousel; timed tabs; autoplay. The manual scroll rail and the
  logo marquee are the only exceptions.
- Centred hero, empty grey panels, the "three feature cards" template, repeated section composition.
- Forced full-screen sections, `min-height: 100svh`, or empty viewport-filling space.
- Invented clients, quotes, figures or prices.
- Unrelated stock photography or stand-ins passed off as real client assets.

## Frozen decisions

These are settled. Do not re-deal them without a recorded design decision.

| Decision | Value | Reason |
| --- | --- | --- |
| page type / site-kind | `service` / `other` | company profile, not a self-serve app |
| hero | `statement` | no client photograph; trust-led subject |
| palette | client brand (ink/gold/cream) | the dealt `card-pastels` pink clashes with the logo |
| type pairing | `onest` | calm, readable, trusted for services |
| moment | `pinned-chapters` | needs three real step photographs |
| home motion set | reveals + ticker + seal + client marquee | user-approved 2026-12-07; reduced-motion safe |
