# 0009 — Home content depth and client marks

- Status: accepted
- Date: 2026-12-02

## Context

The previous Home pass trimmed copy to roughly 380 words. The client found it too terse and plain.
At the same time, the "Brand yang Percaya pada Kami" tiles showed only names.

An initial `HEAD` probe of `img.logo.dev` returned 404 and was misread as an invalid token. A `GET`
with the same token in `.env` returns **200** for several domains, so the token is valid; `HEAD` is
simply not supported. The real cause was data selection: the first four clients (Moruka, Sabichi,
Money Laundry, BYHERS) have no `logo` field, while the clients that do (Merz, Ultherapy) sit later
in the list.

## Decision

- Restore substance from copy that already exists in `src/i18n/locales/{id,en}`: the second hero
  paragraph, full service leads, industry lists for the two services, milestone descriptions,
  the verification-limit fact, the 500+ brand proof line and the consultation paragraph.
- Add three short `homeContent.*` keys for industries and the verification limit. They restate
  facts already present in `servicesSection` and `technologySection`; no new claim is introduced.
- Deduplicate clients by name and sort logo-bearing clients first, so `ClientMark` actually requests
  the real `logo.dev` images. `onError` still falls back to the client name.

## Consequences

- Home is intentionally fuller than the terse service copy budget suggests. `copy-lint` still has
  to report 0 FAIL; a word-count warning is a recorded trade-off, not a reason to invent less text.
- The token must stay in `.env` and in the `logodev` GitHub Actions environment. No refresh is
  needed at the time of writing; the fallback covers later failures.
- No captions are added to client marks, and no invented logo, quote or figure is allowed.
