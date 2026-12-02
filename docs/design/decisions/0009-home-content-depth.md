# 0009 — Home content depth and client mark fallback

- Status: accepted
- Date: 2026-12-02

## Context

The previous Home pass trimmed copy to roughly 380 words. The client found it too terse and plain.
At the same time, the "Brand yang Percaya pada Kami" tiles showed only names because the logo URLs
returned 404.

`img.logo.dev` was probed with the token in `.env`: a request for a well-known domain also returned
404, which means the token is invalid or expired rather than the component being wrong.

## Decision

- Restore substance from copy that already exists in `src/i18n/locales/{id,en}`: the second hero
  paragraph, full service leads, industry lists for the two services, milestone descriptions,
  the verification-limit fact, the 500+ brand proof line and the consultation paragraph.
- Add three short `homeContent.*` keys for industries and the verification limit. They restate
  facts already present in `servicesSection` and `technologySection`; no new claim is introduced.
- `ClientMark` attempts the real `logo.dev` image and falls back to the client name on `onError`.
  A valid `VITE_API_LOGO_DEV` makes logos appear without another code change.

## Consequences

- Home is intentionally fuller than the terse service copy budget suggests. `copy-lint` still has
  to report 0 FAIL; a word-count warning is a recorded trade-off, not a reason to invent less text.
- The logo token must be refreshed in `.env` and in the `logodev` GitHub Actions environment.
  Until then the text fallback is the correct rendering, not a broken image.
- No captions are added to client marks, and no invented logo, quote or figure is allowed.
