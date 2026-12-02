# 0001 — Classify the site as `service` / `other`

- Status: accepted
- Date: 2026-12-02

## Context

The repository describes AuthenticGuards as an anti-counterfeit and product authentication
platform. The live site is a company profile: about, team, clients, awards, investors, media,
services and legal pages. There is no application UI, login, trial or interactive product flow to
show, so the `software` / tech treatment would require inventing an `app-frame` the client does not
have.

## Decision

Use `page-type: service` and `site-kind: other`. The single main action is consultation
(`/contact`), not a self-serve signup.

## Consequences

- Flat cream/paper grounds, real type, real icons and a small number of photographs when the
  client supplies them. No shader, scene, WebGL, gradient ground, loop or effect.
- Copy budget is the service one; the first screen carries one hard fact ("Since 2017").
- Photography-led sections are deferred until real client photographs exist (see `0002` and `0005`).
- Re-classifying as `software` later would be a new decision, not an implementation detail.
