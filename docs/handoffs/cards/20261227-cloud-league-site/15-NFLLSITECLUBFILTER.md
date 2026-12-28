# NFLLSITECLUBFILTER — "Filter by club" on the Schedule page filters by club, says what it found, and leaves no dead buttons

| | |
|---|---|
| Order | 15 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families looking for their own club's games.** The list offers 49 team spellings, not clubs |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | PROPOSED, listed below |
| Waits on | `NFLLSITEJUMPBAR` (card 4: the same page) |
| Dated need | none while only the archive is shown |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITECLUBFILTER` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The list is called "Filter by club" with "All clubs" (`src/pages/schedule.astro:73-77`) but is filled with every team name in the data (`:40`): 49 entries. One club is spread over twenty of them, another over ten ("Creeks Blue", "Creeks Blue 8u", "Creeks Blue 10u" …).
- [V] After a choice, days with no games disappear (`:258-262`) but their "Jump to" buttons stay. Choose "Jax Lax Titans": one day is left, eight buttons remain, and a tap on "Feb 28" does nothing.
- [V] A screen reader is told nothing after a choice: the page has no live region.

## What to build

1. Map each team to its club (one small table of name patterns beside the archive; the build stops if a team matches none or two), and list the eight clubs by the names the site uses in `src/data/clubs.ts`.
2. Hide a day's button when its day is hidden.
3. A line read out after each choice, visible beside the list: **PROPOSED** "Showing 31 games", with the real count.

## Scope — may touch

`src/pages/schedule.astro`, one small data file in `src/data/leagueops/spring-2026/`.

## Scope — must not touch

`canonical.ts` (made by a script). Game cards. This season's schedule: it is on the league's platform.

## Checks

- `pnpm build` and `pnpm typecheck` pass; the list has "All clubs" and eight clubs.
- The clubs' game counts cover all 190 games (a game between two clubs counts for both).
- In a browser: choose each club; every button left leads to a visible day.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

A parent picks their club once and sees all its games.

## Left out on purpose

Remembering the choice. A filter by age group.
