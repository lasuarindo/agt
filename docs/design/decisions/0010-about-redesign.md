# 0010 — `/about` redesign: 9-screen grammar, first Tier B rail, icon photo slots

- Status: accepted
- Date: 2026-12-02

## Context

`/about` predated the design contract (ADR 0001–0009): old components used gradients, blur,
scroll-reveal motion, centered layouts, motion/react fade-ins and invented-looking stat cards,
and the page ran eleven unnumbered sections. The timeline used a hand-rolled vertical list; no
Tier B rail existed despite ADR 0008 reserving one for `/about`. `/about/our-team` and
`/about/awards` were standalone routes but rendered with the same legacy kit (filters, modals,
gradients, stock photos on OurTeam, motion reveals). The contract in `DESIGN.md` (Section
grammar, serial label `AG`/`01`–`05`, `Section`/`Button`, tokens, no gradient/blur/glow,
no carousel/tabs, real data only) now applies to these pages too.

## Decision

### `/about` section grammar (hero `AG` + `01`–`08`)

One idea per screen, `Section` from `src/ui/Section.tsx`, fixed order and indices, tone as
specified. `data-enter` + `.u-enter` on the hero only; nothing scroll-driven. `screens={2}`
only on the five dense sections that require it (`conviction`, `timeline`, `people`, `offices`,
`recognition`). Old components under `src/components/about/` are kept on disk untouched as an
archive (ADR 0004 pattern); `src/view/About.tsx` imports only the new
`src/components/about/company/` components.

| index | id | one idea | data | tone |
| --- | --- | --- | --- | --- |
| `AG` | `about-hero` | eight years protecting authenticity | `about.hero`, hard fact `home.hero.since` "Since 2017", one CTA `/contact` | cream |
| `01` | `story` | it began with concern | `about.story` p1–p3 + type-led quote | paper |
| `02` | `conviction` | mission, vision, values | `about.missionVision` rows + `about.coreValues` 3×2 | cream |
| `03` | `timeline` | eight events, six highlights | Tier B rail `getHighlightedMilestones(t)` + full list grouped by year; no filters | paper |
| `04` | `impact` | numbers that speak | six `about.impact` facts, static fact dock, no animated counters | cream |
| `05` | `people` | led by experts | `team` (4 leadership) + `overview:team` stats; link `/about/our-team` | paper |
| `06` | `offices` | three offices, one reach | `offices` Jakarta/Bandung/Singapore + hours + maps | cream |
| `07` | `recognition` | recognised by industry | awards + certifications + supporters + media; link `/about/awards` | paper |
| `08` | `contact-cta` | one action: consultation | one outlined button `/contact` | ink |

### Tier B scroll rail — first implementation

`src/ui/ScrollRail.tsx` is the single rail (ADR 0008), used once for the timeline highlights.
Native `overflow-x-auto`, `scroll-snap-type: x proximity`; prev/next `scrollBy`, no active-item
state, no hidden siblings, no auto-advance/timer/loop; 44px labelled keyboard buttons, focus
retained, hidden when nothing to scroll; smooth scroll only without `prefers-reduced-motion`;
≤768px two-column grid with `overflow: visible`, ≤390px stacked, `scrollWidth == viewportWidth`.
No scroll-linked reveal.

### Photo slots (no photographs yet)

No photographs exist (ADR 0001/0002/0005). Photos are not invented; relevant `lucide-react`
icons are placeholders. Slots to fill when the client supplies real images (same grid, swap in
`<img>` with real `alt`, no stock):
`about-hero` (statement photo beside h1), `01 story` (optional), `03 timeline` (per-event),
`05 people` (`TeamMember.photo`), `06 offices` (`OfficeProps`, office photo + map),
`07 recognition` (award/supporter/media logo slots — currently icons; real logo.dev logos on
Home unchanged). No slot uses stock photography; no new claim is implied by an icon.

### Standalone `/about/our-team` and `/about/awards`

Not anchors; routes kept. Rebuilt with `Section`/`Button`/tokens, no filters, no modals, no
motion. Richer than the `/about` summaries: OurTeam — full per-member profile (bio, experience,
education, expertise, join year, department), team values, stats, hero, CTA; Awards — full
award list, stats, certifications, licensed-standards note, hero, CTA. Existing `ourteam` /
`awards` / `overview` / `data/*` i18n reused.

### Copy budget trade-off

Service target ~34 words/screen, page ≤900 (DESIGN). `/about` is intentionally longer:
eight events, six highlights, six impact facts, four leadership profiles, three offices with
hours, awards + certifications + supporters + media. Only existing `id`/`en` copy is used; no
invented clients, quotes, figures or claims. Trade-off recorded here per task. Three structural
i18n keys added per language, nothing else: `about.timeline.prev`, `about.timeline.next`,
`about.office.hoursLabel`. `id`/`en` parity kept; `copy-lint` reports no new FAIL beyond a
waived `game-changer` in existing `about.story.p3` (and pre-existing footer WARNs).

### i18n fallback note

`en.missionVision.titlePost` is `""`; i18next falls back to `id`. Conviction title renders only
`titlePre` + `titleHighlight`. No data change.

## Consequences

- `src/ui/ScrollRail.tsx` exists; kit gate may flag carousel-like rail checks — waive one per
  finding with ADR 0008 as reason; never hide.
- `moment-none` remains open per ADR 0005 (pending `pinned-chapters`, needs real photographs).
- Kit gate (design-taste-frontend) reports open FAILs outside this page's scope (Header/Footer
  are not editable per task; `hero-enter` needs a global `m-enter` head line; pre-existing
  `no-visual`/`card-visual` given icon-placeholder policy) — not claimed as passing.
- Contact findings on `offices` (`street-number`, `phone-number`) waived one per finding,
  reason `client data`; `src/data/offices.ts` unchanged.
