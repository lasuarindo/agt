# Content

How copy and data are written, stored and changed. `DESIGN.md` owns visual rules; `PRODUCT.md` owns product truth. This file owns words.

## Source of truth

| Layer | Location | Rule |
| --- | --- | --- |
| Page copy | `i18n/locales/{id,en}/<namespace>.json` | One namespace per page or shared area. |
| Entity data | `i18n/locales/{id,en}/data/<entity>.json` | Team, clients, awards, investors, supporters, offices, media coverage, timeline. |
| Default language | `id` | English is a real translation, never a fallback. |
| Hardcoded strings | none | Copy lives in JSON. `index.html` metadata is the only static exception and must be mirrored when copy changes. |

`src/i18n/index.ts` loads every `locales/**/*.json` recursively, so a new namespace needs no registration.

## Namespaces and pages

| Route | Page | Namespaces |
| --- | --- | --- |
| `/` | Home | `home`, `overview`, `common` |
| `/about` | About | `about`, `overview` |
| `/about/our-team` | Our Team | `ourteam`, `data/team` |
| `/about/awards` | Awards | `awards`, `overview`, `data/awards` |
| `/services` | Services | `services`, `common` |
| `/services/hologram` | Hologram detail | `hologram` |
| `/services/tafeta` | Tafeta detail | `tafeta` |
| `/technology` | Technology | `technology` |
| `/partners` | Partners | `partners`, `overview`, `common`, `data/*` |
| `/partners/our-client` | Our Clients | `ourclients`, `data/clients` |
| `/contact` | Contact | `contact`, `data/offices` |
| `/faq` | FAQ | `faq` |
| `/privacy-policy` | Privacy | `privacy` |
| `/term-condition` | Terms | `terms` |
| `*` | Not found | `notfound` |
| error boundary | Error | `error` |

## Voice

Plain, factual and trust-led. The reader is a brand decision-maker, not a developer.

- Indonesian is the primary voice; English is a faithful translation, not a rewrite.
- Short sentences. One idea per paragraph.
- Prefer concrete nouns and verifiable facts over adjectives.
- Explain the mechanism (5 layers, 15-per-code limit, ISO standards) before making a claim.
- Use “kami” for the company and “Anda” for the reader.
- Headlines may be short and declarative; body copy stays calm.

### Do

- **Do** state the mechanism and the standard.
- **Do** keep “Sejak 2017” / “Since 2017” identical in both languages.
- **Do** use the approved entity names and industries from `data/*.json`.
- **Do** keep CTA labels short and action-led (“Konsultasi Sekarang”, “Hubungi Tim Kami”).

### Don't

- **Don't** invent clients, figures, quotes, certificates or photos.
- **Don't** use hype stacks (“revolutionary”, “world-class”, “cutting-edge”) without proof.
- **Don't** mix languages inside one sentence.
- **Don't** leave placeholder tokens such as `offices`, `supported-by`, `recognition` or `media-coverage` in shipped copy.
- **Don't** hardcode copy in JSX.

## Terminology

| Indonesian | English | Note |
| --- | --- | --- |
| Autentikasi | Authentication | Core category. |
| Anti-counterfeit | Anti-counterfeit | Keep the hyphenated English form. |
| Perlindungan Merek | Brand Protection | Used in hero and metadata. |
| Kode AG | AG Code | Proprietary 3-layer code. |
| Lapis Keamanan | Security Layer | Five layers. |
| Verifikasi | Verification | 15 per code, then auto-suspend. |
| Mitra | Partner | Used for clients, supporters and investors. |
| Kantor | Office | Current copy still says `offices`. |
| Penghargaan / Sertifikasi | Recognition / Certification | Current copy still says `recognition`. |
| Cakupan Media | Media Coverage | Current copy still says `media-coverage`. |
| Didukung oleh | Supported by | Current copy still says `supported-by`. |

## Claims ledger

Status: **confirmed** = stated as fact in the repository; **needs approval** = marketing figure that must be signed off; **needs source** = third-party figure or quote.

| Claim | Where | Status |
| --- | --- | --- |
| Berdiri sejak 2017 / Since 2017 | hero, footer, about | confirmed |
| 8+ tahun pengalaman | hero, stats | confirmed (derived from 2017) |
| 5 lapis keamanan | home, about, technology | confirmed |
| Batas verifikasi 15x per kode | home, technology | confirmed |
| ISO/IEC 27000:2016 | home, about, footer | needs certificate |
| ISO/IEC 18004:2015 | home, awards, footer | needs certificate |
| Beberapa brand / several brands | `home.json`, `overview.json` | approved; applied (replaces “500+”) |
| Ratusan brand / hundreds of brands | `home.json` → `heroVariants` (unused variants) | needs approval or removal |
| 100M kode/hari (kapasitas) | `home.json`, `technology.json`, about impact | approved as capacity; applied (no “+”) |
| 99.9% akurasi | `HeroCompany.tsx` (hardcoded), `home.json` | confirmed: codes are unique; QR readability depends on print quality |
| OECD/EUIPO 2025: US$467 miliar/tahun (2,3% perdagangan global) | `about.json` story | approved; applied (replaces the UN 250 miliar figure) |
| Top 100 Startup Asia Pacific | `data/awards.json`, timeline | needs proof |
| Quote Ryan Othink | `about.json` story | needs approval |
| NIB 9120107221893 / HKI IDM000836339 | `common.json` footer | confirmed |
| Tiga kantor: Jakarta, Bandung, Singapore | `data/offices.json` | confirmed |

## Known content debt

| Issue | Location | Action |
| --- | --- | --- |
| Untranslated `offices` token | `about.json`, `contact.json`, `data/offices.json` | Replace with “kantor” / “office”. |
| Untranslated `supported-by` | `overview.json`, `partners.json`, `data/timeline.json` | Replace with “didukung oleh” / “supported by”. |
| Untranslated `recognition` | `overview.json`, `data/media-coverage.json` | Replace with “penghargaan” / “recognition”. |
| Untranslated `media-coverage` | `overview.json` | Replace with “cakupan media” / “media coverage”. |
| Broken sentence “Beroffices pusat” | `about.json` → `office.desc` | Rewrite. |
| Empty `titlePost` | `en/about.json` | Confirm whether intentional. |
| Hardcoded facts in JSX | `src/pages/home/sections/HeroCompany.tsx` (`5`, `99.9%`, `ISO 27000`) | Move to i18n; `99.9%` is approved but must not stay hardcoded. |
| Six hero variants, one used | `home.json` → `heroVariants` | Keep only the live variant or document the rest; unused variants still say “ratusan brand”. |
| Static metadata | `index.html` title/description/OG | Mirror copy changes. |
| Missing share image | `public/share.jpg` | Client asset required. |
| Stale README structure | `README.md` | Update paths after restructure. |

## Pending i18n edits (next agent)

Apply these later; do not treat them as done.

| # | File / key | Change |
| --- | --- | --- |
| 1 | `en/technology.json` → `stat2` / `value` | Change the remaining `100M+` to `100M` (capacity, no “+”). |
| 2 | `home.json` → `heroVariants.*` (id + en) | Decide: keep “ratusan brand / hundreds of brands” or remove the unused variants. |
| 3 | `home.json` → `servicesSection.svc3` / `svc4` (id + en) | Mark as draft plan (“Rencana” / “Planned”), not available. Only `svc1` and `svc2` are rendered. |
| 4 | `about.json`, `contact.json`, `data/offices.json` | Replace `offices` with “kantor” / “office”. |
| 5 | `overview.json`, `partners.json`, `data/timeline.json` | Replace `supported-by` with “didukung oleh” / “supported by”. |
| 6 | `overview.json`, `data/media-coverage.json` | Replace `recognition` with “penghargaan” / “recognition”. |
| 7 | `overview.json` | Replace `media-coverage` with “cakupan media” / “media coverage”. |
| 8 | `about.json` → `office.desc` | Rewrite “Beroffices pusat”. |
| 9 | `en/about.json` → `titlePost` | Confirm whether the empty value is intentional. |
| 10 | `HeroCompany.tsx` | Move `5`, `99.9%`, `ISO 27000` into i18n. |
| 11 | `index.html` | Mirror title/description/OG when copy changes. |
| 12 | `public/share.jpg` | Add the client-supplied image. |
| 13 | `README.md` | Update the project-structure section after the restructure. |

## i18n rules

1. Add or change `id` and `en` in the same commit.
2. Keep key parity; no empty strings unless explicitly intentional.
3. Use interpolation (`{{city}}`, `{{n}}`, `{{year}}`) instead of string concatenation.
4. Keep `<html lang>` in sync with the selected language.
5. Do not translate proper nouns, standards, NIB/HKI or product names.
6. Do not rename content keys to “fix” naming; content is not a structure problem.
7. When a claim changes, update the claims ledger in this file.

## Change process

1. Edit the `id` file, then the `en` file.
2. Check parity and empty values.
3. Update the claims ledger if the change adds or removes a factual claim.
4. Never add a client, figure, quote or certificate without client approval.
5. Keep the change in its own commit, separate from structure or design work.