# NFLLSITE404 — a wrong address on the league's site shows the site's own "Page not found" page

| | |
|---|---|
| Order | 1 of 4 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | Families and coaches who follow an old or mistyped link (the league's name and addresses changed in 2026) |
| From | the end-to-end reading of 2026-12-24 (`ORDER.md` beside this file) |
| Builder | Opus 5.5 · high |
| Waits on | nothing |
| Dated need | none; before the first game week (Sat 2027-03-06) is enough |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITE404` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `5eb6eee`)

- [V] The site has its own page for a wrong address: `src/pages/404.astro` ("Page not found.
  That page doesn't exist. Back to home →"), built as `dist/404.html` (`pnpm build`, run
  2026-12-24: 11 pages).
- [V] The live site does not use it. `GET https://northfloridalacrosse.com/no-such-page-check`
  answers `404` with the host's bare page, titled "Azure Static Web Apps - 404: Not found": no
  league name, no menu, no way back (read the evening of 2026-12-24, Eastern).
- [V] The repository has no `staticwebapp.config.json` (not in `public/`, not at the root), so
  nothing tells the host which page to show.

## What to build

1. One new file, `public/staticwebapp.config.json`, with only a `responseOverrides` entry that
   answers a `404` with `/404.html` (a rewrite, so the answer's status stays `404`).
2. Nothing else in that file: no route, no redirect, no header, no sign-in rule.

## Scope — may touch

`public/staticwebapp.config.json` (new).

## Scope — must not touch

`src/pages/404.astro` and its words. Every other page. `astro.config.mjs`. The workflow.

## Checks

- `pnpm build` and `pnpm typecheck` pass; `dist/staticwebapp.config.json` exists.
- On this pull request's own preview address (the workflow posts it): an address that does not
  exist answers `404` **and** shows the site's "Page not found" page with the site's menu; `/`,
  `/about` and `/schedule` answer `200` as before. The pull request says each of these was read,
  with the status seen. [I] The host reads the file from the built output's root; the preview
  is what proves it.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`, on push
to `main`). The builder never merges; the orchestrator merges on the league president's word.

## Done looks like

A parent who taps a dead link sees the league's page and one tap takes them home.

## Left out on purpose

Redirects from old page names (the old domain already forwards with the path kept; every
internal link resolves, read 2026-12-24). New words on the 404 page.
