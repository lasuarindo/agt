# 0011 — `/about` `03` timeline `lasuarindo` format + interactivity; recognition split + renumber; density

- Status: accepted (user-approved)
- Date: 2026-12-02
- Supersedes: for `/about` `03` only, parts of `0008`; amends `0010` numbering for `/about`

## Context

After ADR 0010, `/about` read too empty (`empty-area`/`sparse`) and too plain (text-only,
`no-visual`/`card-visual`). User requested richer, denser composition, not AI slop; photo slots
(no real photographs; no invented/stock); `our-team` + `kantor` not plain; `penghargaan`/
`sertifikasi` not too empty; `didukung` own section; `diliput` own section; and `03 timeline`
rail schema matching `lasuarindo.github.io` `AboutTimeline`. `lasuarindo` uses Embla carousel +
`aria-pressed` active-year + single-visible `timeline-detail` + one-time scroll to latest. ADR
0008 + task forbid carousel/content-hiding/active-item/auto-advance; `scrollWidth==viewportWidth`.
User explicitly selected interactive + **waiver** (and confirmed `(b)` over `(a)`).

## Decision

### `03 timeline` — `lasuarindo` format + interactivity (waiver)

Copy `lasuarindo` `AboutTimeline` **format + interaction**, adapted: `timeline-years` scrollable
rail + `timeline-year__dot` + hairline + `timeline-year__label`, `timeline-year` `aria-pressed`,
`timeline-detail` big-year (`clamp`) + title + desc + `timeline-detail__rows`/`timeline-detail__row`
(150px label grid; 1-col <560px), prev/next `step`, one-time scroll to latest, `aria-live="polite"`.
**No embla / no new package** — hand-rolled `scrollTo`/`scrollBy`. **No invented data**; `detail`
rows render existing `category`/`highlight`/`tags`. **Waived for `/about` `03` only**, per user:
`carousel`, `content-hiding` (`timeline-detail` shows selected; full list grouped by year still
below), `active-item`, `auto-advance` + auto-scroll **once on mount** (no timer/loop/auto-advance
repeating; not “auto-advancing” carousel), hard `no-carousel`/`content-hiding`, and **ADR 0008**
for this section. **NOT** waived: no gradient/blur/glow/violet/tilt; no new font; no scroll-linked
reveal; `prefers-reduced-motion` → instant; controls 44px + `aria-label` + keyboard + focus;
`scroll-snap-type: x proximity` on rail; `scrollWidth==viewportWidth`; no filters; no
`ScrollRail`-style hiding. `src/ui/ScrollRail.tsx` remains the single general Tier B rail (ADR
0008); not used for `03`; not hand-rolled per other page. Font stays 400/500. 

**Data discrepancy (not hidden):** task says “eight events, six highlights”; `timelineData` has
**8 events / 6 highlights**. Rendered as-is; nothing invented. `getHighlightedMilestones` not
used here (full set shown); renders all + grouped list.

### `/about` renumber + recognition split

`AG` + `01 story` `02 conviction` `03 timeline` `04 impact` `05 people` `06 offices` **`07
penghargaan`** (awards + `sertifikasi` padat sub-block; link `/about/awards`) **`08 didukung`**
(`getSupportersData` + `getInvestorsData`; `overview:supporters`+`overview:investors`) **`09
diliput`** (`getMediaCoverageData`; `overview:media`) **`10 contact-cta`**. `RecognitionSection`
replaced (kept on disk unused). Fixed order preserved; `Section`/`Button`; tone `paper/cream`
alternating. `/about/our-team`+`/about/awards` standalone still linked (`05`,`07`).

### Density + visuals (no new tokens/effects)

Remove perceived emptiness via richer content + inset `cream`/`paper` panels + full borders +
hairline sub-headers + icon chips + `dl` + `u-lift` + `screens=1/2`, **without** `Section`
padding change (Home unaffected) + no gradient/blur/glow. **`our-team`** (`05` + standalone):
**framed photo slot** (`aspect`/`border` frame; real `member.photo` `<img alt>` if supplied;
else `UserRound`/`initial`; **no invented/stock**); **`kantor`**: framed slot + `<address>` +
hours + `mapsUrl`; **`offices.ts` unchanged** + contact waivers (`client data`, ADR 0010).
**No `empty-area` guarantee claimed** (kit; can't verify visually; `screens=1/2`).

### i18n

+ structural keys/lang only: `about.timeline.detailCategory`, `detailMilestone`, `detailTags`
(+`detailYear` unused-safe). No new claims. `id`/`en` parity. `penghargaan`/`didukung`/`diliput`
reuse `overview.*`/`awards.*`/`data/*`. `Penghargaan`/`Didukung`/`Diliput` `id`s.

## Consequences

- ADR 0008 stays accepted; `ScrollRail` unchanged + still contract; `03` exception documented.
- Kit gate `carousel`/`hidden-content`/`active-item`/`moment-none` may FAIL `03`/page; waive per
  finding reason ADR 0011 (and ADR 0008 where applicable); `.taste-skill/waivers.json` max-5 —
  contact waivers (ADR 0010) preserved; not claiming `GATE: PASS`.
- `RecognitionSection` unused; old archive untouched; Home/Header/Footer unaffected.
