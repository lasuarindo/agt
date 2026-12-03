# 0012 — Structure, aliases, full-English naming

- Status: accepted
- Date: 2026-12-03

## Context

Project restructured to Clean-Architecture-light + feature folders, keeping `DESIGN.md` visual contract intact. Folder aliases changed; some Indonesian names existed; `src/i18n` moved to root `i18n`. Nothing is implemented in this ADR; it records structure. No file is deleted; legacy/archive kept and renamed under `src/archive`.

## Decision

### i18n

- `src/i18n` → root `i18n`. `@/i18n` → `@i18n`. Add `@i18n/*` → `i18n/*`, `@i18n` → `i18n`. `@/*` → `src/*` kept. `i18next`, `fallbackLng id`, `supportedLngs [id,en]`, `defaultNS common`, `<html lang>`, `localStorage`, `t('data/...')`, namespaces `data/*`, `defaultValue`, `returnObjects`, `id`+`en` parity unchanged. `@i18n` alias ordered before `@`. `tsconfig.app.json` `paths` + `include`, `vite.config.ts`, `vitest.config.ts`, `tsconfig.node.json` synced.

### Data / entities

- `src/data` → `src/entities`. `@/data` → `@/entities`. `get<Entity>(t)` → adapter `@i18n`. `ContentRepository<T>` contract in `@/entities/repository`. `src/shared/api` JSON+@i18n adapter seam; API later implements same contract.
- Per-entity `src/entities/<x>/`: `model.ts` (pure types + invariants + pure helpers; `import type {LucideIcon}` type-only; no `lucide-react` value, no `i18next`, no `react`, no Tailwind, no `gradient`), `source.ts` (raw source + `@/shared/lib/image` `logodev`), `repository.ts`, `adapter.ts` (`getX(t)`, `@i18n`, `defaultValue`, `returnObjects`), `index.ts`. Compatible re-export; `@/entities/<x>` consumers incl archive unchanged. `src/entities/<x>.ts` shim where retained; nothing deleted.
- `lucide-react` value, `@icons-pack/react-simple-icons`, `React.ComponentType<any>`, `any`, `getXIcon`, `getXGradient`, `getXBadgeStyle`, `getSocial*`, `getSupporter*`, `getCoverage*`, `getAward*`, `getTeam*`, `getInvestor*`, `getClient*`, `TIMELINE_CATEGORY_*` removed from entities; presentation mapping in `@/shared/ui`. `gradient?`, `icon?`, per-item `gradient`, `SocialLink.icon`, `TimelineItem.icon`, `Contribution.icon`, `accentBorder`, `iconBg`, `iconColor` fields retained compatible where applicable. Timeline `@/shared/ui/timeline-icons`. `@/entities/offices` `getSocialIcon` vs `@/entities/team` `getSocialIcon` distinct. Package removal not performed.
- `@/entities/timeline` original arity preserved + pure source-first `...In`; raw vs translated explicit (`getTimelineData(t)`/`getHighlightedMilestones(t)` i18n; other helpers raw `timelineData`); `TimelineYear`, `TimelineCategory`, `TIMELINE_CATEGORY_*`; `timelineData` 8 event / 6 highlight. `@/shared/ui/timeline-labels`, `timeline-colors`, `timeline-icons`. (Timeline content review separate; `nine→8` corrected `nine events`→`eight events`.)

### Shared

- `src/ui` → `src/shared/ui`. `@/ui` → `@/shared/ui`. `Section`, `Button`, `ScrollRail` + `@/shared/ui/*`. `@/shared/ui` existing. 
- `src/utils` → `src/shared/lib`. `@/utils` → `@/shared/lib`. `@/shared/lib/image`, `number`, `valid`; `logodev`. 
- `@/shared/api`. `@/shared`. 

### App / pages

- `src/view` → `src/pages`. `@/view` → `@/pages`. `src/components` → `src/pages/components`. `@/components` → `@/pages/components`. `src/layout` → `src/app/layout`. `@/layout` → `@/app/layout`. `src/router` → `src/app/router`. `@/router` → `@/app/router`. `src/index.css` → `src/app/styles/index.css`. `@/index.css` → `@/app/styles/index.css`. `src/main.tsx` → `src/app/main.tsx`, `index.html` `/src/app/main.tsx`. `src/app`. 
- Company profile sections: `src/pages/components/about/company`, `@/pages/components/about/company`. `/about` `AG` + `01`–`10`, order one `aboutSections`, `Section`/`Button`. No new sections. 
- `@/pages/components` currently `src/pages/components`; per-page nested `pages/<page>/components|widgets|sections` is a later rename, not done here. 

### `src/archive`

- No deletion. `RecognitionSection` orphan preserved `src/archive/RecognitionSection.legacy.tsx`. Existing legacy `src/pages/components/about/*`, eight legacy `HeroSection*`, `HeroVariants.test.tsx`, `RecognitionSection`, etc. kept; renamed/moved; not `git rm`. `@/archive`. `.opencode`, `.taste-skill`, `.impeccable`, `.ignore`, `dist`, `node_modules`, `.env`, `src/vendor`, `src/assets`, `public`, `.github`, `docs`, `scripts`, `src/shared`, `src/entities`, `src/pages`, `src/app`, `src/archive`, `i18n` untouched beyond above. `.opencode` internal not committed.

### Full-English naming

- No Indonesian names in file/folder/component/symbol/variable names, `Section id`, `id` values, route names, i18n KEYS, `data-*`, `aria` naming, `className`, JSON keys, ADR names, `@/...`. No Indonesian `@/...`. `PenghargaanSection`→`RecognitionSection`, `DidukungSection`→`SupportedBySection`, `DiliputSection`→`MediaCoverageSection`, `penghargaan`→`recognition`, `didukung`→`supported-by`, `diliput`→`media-coverage`, `sertifikasi`→`certifications`, `Sertifikasi`→`Certifications`, `kantor`→`offices`. (`@/entities` `Recognition` etc. `@/pages.components.about.company`.) `@/components/about/company`→`@/pages/components/about/company`. 
- **Content vs naming:** `id` locale, `lang=id`, `fallbackLng id`, `supportedLngs`, `id`+`en`, `id` key, `id` language code, `Sejak 2017`/`Since 2017`, authentic Indonesian copy, names, `AuthenticGuards`, `Asia Pasifik`, `id` translations are content, not naming. No claim rendered Indonesian strings were renamed safely in every legacy page; review separately. 
- `@/pages.components.about.company` `@/pages.components`.`@/pages.components.about.company`→English. 

### `nine→8`

- `DESIGN.md`, ADR `0010`, `0011`, `src/pages/components/about/company/TimelineSection.tsx`: `nine events`→`eight events`. `timelineData` 8 + 6 highlight. no invented. 

### What did NOT change here

- Visual contract: service/other, `statement` hero, `Section` grammar + `AG`+`01–10`, `@theme`, `design.tokens.json`, `@font-sans`, `screens`, `.wrap`, `ScrollRail`, motion base `u-*`, `prefers-reduced-motion`, `@/shared/ui/Section`, `@/shared/ui/Button`, `@/shared/ui/ScrollRail`, `@/app/styles`, `@/app/layout`, `@/app/router`. 
- `DESIGN.md` no-violet/no-gradient vs legacy `gradient`, `@/entities/*` `gradient`, `@/shared/ui` `getXGradient`, `@/pages` `/services+/technology` `bg-linear` remain separate cleanup; not claimed enforced. `lucide-react` no brand + `@icons-pack`→neutral social; package not removed. `advancedChunks→codeSplitting`, `@framer-motion`, `@html5-qrcode`, `m-enter`, `hero-enter`, `pinned-chapters`, `share.jpg`, canonical, `onest`/Inter, `GATE`, `hero-enter`, pre-existing lint, `parse_partial`, `Recognition` archive, etc. remain pending. 
- `DESIGN.md`, `README`, `AGENTS`, `.opencode/results/restructure-decisions.md` path sync partly; full doc audit separate. 
