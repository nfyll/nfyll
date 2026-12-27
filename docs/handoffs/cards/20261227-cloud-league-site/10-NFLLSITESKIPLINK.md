# NFLLSITESKIPLINK — a person who uses a keyboard or a screen reader can go straight to the page's content

| | |
|---|---|
| Order | 10 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Visitors who cannot use a mouse or see the screen.** On every page they must pass the whole menu first |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | PROPOSED, listed below |
| Waits on | pull requests 45, 48, 50 and 51 merged (the same `Base.astro`); **the league president's approval of three PROPOSED words** before publishing |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITESKIPLINK` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The first thing the Tab key reaches is the logo link; there is no link past the menu (`src/layouts/Base.astro:341-358`; `<main>` has no `id`).
- [V] Counted at 1280 px: 8 presses of Tab before the first item of the Schedule page's content.
- WCAG 2.4.1 "Bypass Blocks" (level A) asks for a way past.

## What to build

1. As the first element of the body, a link reading **PROPOSED** "Skip to content" to `#main`; `<main id="main" tabindex="-1">`.
2. It is hidden until it has the keyboard's focus, then shows at the top left above the header, in the site's own colours with at least 4.5:1 contrast.

## Scope — may touch

`src/layouts/Base.astro` (the link, its style, the `id`).

## Scope — must not touch

The menu's links and order. The menu's behaviour (`NFLLSITENAVCURRENT`).

## Checks

- `pnpm build` and `pnpm typecheck` pass; every built page has the link once and one `id="main"`.
- By keyboard at 1280 and 375 px: Tab shows the link; Enter, then Tab, lands on the first item of the content.
- A mouse user sees no change (a before and after picture of Home).

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

Two key presses reach the content of any page.

## Left out on purpose

More skip links.
