# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: decision-makers at brands, manufacturers, distributors and SMEs in Indonesia and the wider Asia Pacific who need to stop counterfeit products and prove authenticity to their customers. They are evaluating a vendor, not learning a concept.

Secondary: consumers who scan a code to verify a product, and partners or investors assessing the company.

## Product Purpose

The marketing site for **AuthenticGuards Technology** (PT. Autentikasi Garda Teknologi), an anti-counterfeit and product-authentication provider operating since 2017. The site explains the counterfeiting problem, the 5-layer security system, the marking services and the company's proof (clients, team, recognition, media), then routes the visitor to a consultation.

Success means a qualified visitor understands the offer and contacts the team through the form, phone, email, WhatsApp or an office visit.

## Positioning

A pioneer of product authentication and anti-counterfeit technology in the Asia Pacific since 2017. The mechanism a competitor could not copy without the same history is the combination of:

- a **5-layer security system**: server protection, a 3-layer AG algorithm code, MD5 hash integrity, a 15-per-code verification limit, and label-release invalidation;
- **ISO/IEC 27000:2016** and **ISO/IEC 18004:2015** as the stated standards;
- **marking services** integrated with that system: **hologram with QR** and **tafeta label with QR** are available; **NFC sticker** and **QR printed on packaging** are draft plans.

## Operating Context

- Bilingual site, Indonesian (`id`) default and English (`en`) secondary.
- Desktop and mobile web; static build deployed to GitHub Pages.
- Consultation-led conversion: form, phone, email, WhatsApp and three offices (Jakarta, Bandung, Singapore).
- No live API and no account system; all content is static i18n data read at build time.

## Capabilities and Constraints

Confirmed capabilities: the 5 security layers, two available marking services (hologram with QR, tafeta label with QR), a 15-per-code verification limit with auto-suspend, and a real-time cloud database described as ISO/IEC 27000-aligned. NFC sticker and printed QR are draft plans, not confirmed offers.

Constraints that future work must respect:

- Static SPA; no e-commerce, login, dashboard or client portal.
- No client-supplied photography exists yet; the design is type-led until real assets arrive.
- `public/share.jpg` is referenced by `index.html` but does not exist.
- Marketing claims (brand counts, accuracy, throughput, the quote) need client approval before they are treated as settled; see `CONTENT.md` for the claims ledger.
- Content lives in `i18n/locales/{id,en}`; components must not hardcode copy.

## Brand Commitments

- Name: **AuthenticGuards** / **AuthenticGuards Technology**.
- Legal entity: **PT. Autentikasi Garda Teknologi**.
- Identifiers shown in the footer: NIB `9120107221893`, HKI `IDM000836339`.
- The hard fact **“Sejak 2017” / “Since 2017”** appears in the same wording in both languages.
- “Made in Indonesia” and the Asia Pacific pioneer claim are part of the identity.
- Visual commitments (palette, type, motion) are recorded in `DESIGN.md`, not here.

## Evidence on Hand

Real, structured content already in the repository:

- Client list with industries: `i18n/locales/{id,en}/data/clients.json` (Moruka, Sabichi, Money Laundry, By Hers, Adeeva, Merz, Ultherapy, XTC, 234SC, Juice Nation).
- Team and roles: `data/team.json` (four co-founders with bios).
- Recognition and certifications: `data/awards.json` (Top 100 Startup Asia Pacific, Indigo Creative Nation, VIISA, ISO/IEC 18004 adoption).
- Timeline: `data/timeline.json` (2017 founding through ISO 18004 adoption).
- Supporters and investors: `data/supporters.json`, `data/investors.json` (Telkom, Indigo, VIISA; Kadin Jabar, Hipmi Jabar, Ardin Jabar).
- Media coverage: `data/media-coverage.json` (Tech in Asia, e27, DailySocial, Kompas, Metro TV, Globe, Detik).
- Offices: `data/offices.json` (Jakarta HQ, Bandung branch, Singapore regional).

Absences that must not be fabricated: client-supplied photographs, product renders, case-study metrics, customer quotes beyond the one attributed quote, and `share.jpg`.

## Product Principles

1. **Proof before adjectives.** Show the mechanism, the standard and the client list; avoid unsupported superlatives.
2. **One conversion.** Every page should make the consultation path obvious without repeating the same CTA everywhere.
3. **Bilingual parity.** Indonesian is the source; English is a real translation, not a fallback.
4. **Content is data.** Copy and entity data live in i18n JSON, never in JSX.
5. **Never invent proof.** No invented clients, figures, quotes, certificates or photos.

## Accessibility & Inclusion

Target WCAG 2.2 AA: keyboard operable, visible focus, contrast for body and placeholder text, 44px minimum control height, `prefers-reduced-motion` respected, and `<html lang>` kept in sync with the selected language.

## Decisions

Settled by the client:

- **Brand count:** use “beberapa brand” / “several brands”; “500+” is retired.
- **Counterfeit trade figure:** use the OECD/EUIPO 2025 figure — **US$467 billion per year, 2.3% of global trade** — not the older UN/US$250 billion estimate.
- **Throughput:** state **100M codes/day as capacity**, without “+”.
- **Accuracy:** **99.9%** is approved; it refers to code uniqueness. QR readability depends on print quality.
- **Services:** **two available** (hologram with QR, tafeta label with QR). NFC sticker and printed QR are **draft plans**, not final.
- **Canonical domain:** unknown; do not invent one.

## Still open

- Is the **Ryan Othink** quote approved for publication?
- Are the **ISO/IEC 27000:2016** and **ISO/IEC 18004:2015** certificates available as proof?
- Is **Top 100 Startup Asia Pacific** documented with a source?
- What is the canonical production domain for canonical/OG tags?