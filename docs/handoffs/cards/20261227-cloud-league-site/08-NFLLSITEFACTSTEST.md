# NFLLSITEFACTSTEST — the season's dates, divisions and refund note cannot say two things on two pages

| | |
|---|---|
| Order | 8 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families and clubs planning around a date, a division or a refund.** The same facts are typed in several places and nothing compares them |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | none |
| Waits on | `NFLLSITETESTS` (card 7: the test set-up) |
| Dated need | before the next change to any Spring 2027 date |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEFACTSTEST` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The opening day, the jamboree and the practice start are typed twice: `src/data/seasons/spring-2027.ts:24-26` and `src/data/seasons/spring-2027-team-registration.ts:38-41`.
- [V] The About page types the divisions by hand (`src/pages/about.astro:54-78`) although all sixteen are in `DIVISIONS` (`spring-2027-team-registration.ts:75-96`), and types again the approved refund note (`about.astro:80`) that lives in `APPROVED.newDivisionNote` (`:116-117`).
- [V] `/spring-2027` types its no-game Saturdays and the jamboree date in sentences (`src/pages/spring-2027.astro:105`, `:113`) beside the list they come from.
- [V] The age chart works out each group's birth dates twice, for the cards and for the grid (`src/data/age-chart-2026-27.ts:31-35`, `:54-60`).
- [V] They all agree today (read side by side). This card keeps them so.

## What to build

1. `spring-2027-team-registration.ts` takes the three shared dates from `spring2027`; `about.astro` shows `APPROVED.newDivisionNote`. No word a visitor reads changes.
2. Tests: every division of `DIVISIONS` is on the built About page in its age group's row, and no other; every date in the sentences of `/spring-2027` is in `spring2027.days` with the right kind; every day of `days` is a Saturday; for each age group, the first and last birth months of its card fall in that group in the grid, and the months just outside do not.
3. Note for the builder [V]: Node 22 runs `spring-2027.ts` and `age-chart-2026-27.ts` directly, but not the registration file, which imports without a file ending. Add `.ts` to that import (the project's settings allow it).

## Scope — may touch

`src/data/seasons/spring-2027-team-registration.ts` (the three dates, one import), `src/pages/about.astro` (line 80 and its import), `tests/`.

## Scope — must not touch

Any date, division, fee or word. The look of the About page's table (`NFLLSITEDIVTABLE`).

## Checks

- `pnpm build`, `pnpm typecheck` and `pnpm test` pass.
- The text of every built page, tags removed, is byte for byte `main`'s.
- Change one date in a throwaway copy: a test fails and names it.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

A date is changed in one place and is right on every page.

## Left out on purpose

Checking against the league's platform (this site calls no outside service).
