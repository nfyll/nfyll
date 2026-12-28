# NFLLSITECLUBCARDS — a club's card is read once, and says it opens a new tab

| | |
|---|---|
| Order | 20 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Visitors who use a screen reader, choosing a club on Home or Clubs** |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort low |
| New words | PROPOSED, listed below |
| Waits on | pull request 50 merged (the same component) |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITECLUBCARDS` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] Each card's link is read as "Creeks Youth Lacrosse logo Creeks Youth Lacrosse St. Johns, FL": the picture's text repeats the name beside it (`src/components/ClubGrid.astro:19`).
- [V] Every card opens a new tab (`:13`). The only sign is an arrow hidden from screen readers (`:28`).

## What to build

1. An empty `alt` on the club's picture: the name is beside it.
2. After the town, for screen readers only, **PROPOSED** "(opens in a new tab)".

## Scope — may touch

`src/components/ClubGrid.astro`.

## Scope — must not touch

The clubs and their addresses. The look.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- The accessibility tree reads "Creeks Youth Lacrosse St. Johns, FL (opens in a new tab)".
- Pictures of `/clubs` before and after: the same.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

Nine clubs are nine short names.

## Left out on purpose

Opening clubs in the same tab.
