# NFLLSITELOCALFONTS — the site brings its own letters, so a slow outside service cannot leave the page blank

| | |
|---|---|
| Order | 3 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families reading the site on a phone at the fields,** where the signal is poor. Every page waits for Google's font service before it shows anything |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | none |
| Waits on | pull requests 45, 48, 50 and 51 merged (the same `Base.astro`) |
| Dated need | before the first games, Sat 2027-03-06 |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITELOCALFONTS` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] Every page loads a stylesheet from `fonts.googleapis.com` in its head (`src/layouts/Base.astro:54-56`). A browser does not draw a page until its stylesheets answer.
- [V] **Measured** on the built home page at 375 px, outside requests held for 8 seconds: nothing was drawn at 4 seconds; first text at **8.1 seconds**. The page's own files had arrived at once.
- [V] It is the only outside request on nine of the ten public pages (the Contact page also loads a map).
- `docs/cards/20261224-e2e/ORDER.md` (pull request 42) left this out as "a choice, not a fault". The measurement above is new; that is why it is a card now.

## What to build

1. Add Inter's font file (`woff2`, Latin, one variable file or the four weights used: 400, 500, 600, 700) to `public/fonts/`, with its licence text beside it (SIL Open Font License 1.1).
2. One `@font-face` rule set in `Base.astro` with `font-display: swap`; preload the file; remove the three Google lines and correct the comment at `:53`.
3. Keep the family name `Inter` and the fallback list (`:107`), so no other style changes.

## Scope — may touch

`src/layouts/Base.astro` (the font lines), `public/fonts/` (new).

## Scope — must not touch

Sizes, colours, headings (Georgia is on the device). Any other outside request.

## Checks

- `pnpm build` and `pnpm typecheck` pass; `grep -rl "fonts.g" dist` prints nothing.
- In a browser with every outside host held for 8 seconds, `/` draws its first text in under 1 second.
- Home and Schedule at 375 px and 1280 px, before and after, look the same.
- The font files together are under 120 KB.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

The page appears as soon as the league's own site answers.

## Left out on purpose

The Contact page's map (`NEEDS-OWNER.md`, question 3).
