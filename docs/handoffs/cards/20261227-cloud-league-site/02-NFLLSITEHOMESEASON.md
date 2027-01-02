# NFLLSITEHOMESEASON — the home page stops saying "OFF-SEASON" during the season, and leads to the schedule

| | |
|---|---|
| Order | 2 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Every family that opens the site on a game day, from Sat 2027-03-06 to Sat 2027-05-08.** The first words they read will be "OFF-SEASON", and the page's own content has no link to the games |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort high |
| New words | PROPOSED, listed below |
| Waits on | `NFLLSITEHOMECLOSED` (card 1: same page, same state piece); `NFLLSITESCHEDULE` merged (`docs/cards/20261224/`: it makes the schedule address's constant); **the league president's approval of the PROPOSED words** before publishing |
| Dated need | published by Sun 2027-02-28, with the schedule |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEHOMESEASON` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The hero label is "OFF-SEASON" unless a season is active (`src/pages/index.astro:37`), and the only season the site knows is Spring 2026, fixed as `completed` (`src/data/leagueops/spring-2026/canonical.ts:7-13`; `src/lib/leagueops.ts:65-71`). So `inSeason` can never become true, on any date.
- [V] The built home page's main part holds **no** link to `/schedule` (counted in `dist/index.html`: 0). Both schedule buttons sit in branches that cannot run now: `:55` needs an active season, `:63` needs the dates to be unannounced.
- [V] `NFLLSITESCHEDULE` (task 2) re-points "the schedule button" of the home page. No such button is shown, so that task alone would change nothing a visitor sees.
- [V] "Spring 2027 opens Saturday, March 6." (`:33-35`, `:43`) also stays after opening day and after the jamboree.

## What to build

1. **From opening day through the jamboree** (Eastern dates from `spring2027`): the hero label reads **PROPOSED** "SPRING 2027 · IN-SEASON" (the form already in the code, `:37`); the main button reads **PROPOSED** "Spring 2027 Game Schedule →" and leads to the schedule address's constant. Do not use "This weekend's games": March 20 and 27 have none (`src/data/seasons/spring-2027.ts:30-31`).
2. **In that state** the sentence "Spring 2027 opens …" is left out of the hero, and the gold banner is not shown.
3. **After the jamboree:** "OFF-SEASON" again, with **PROPOSED** "Spring 2028 dates will be announced soon." (the page's own earlier sentence, one year on), and no banner.
4. Before opening day nothing changes from card 1. Without script the page shows the state of the day it was built.

## Scope — may touch

`src/pages/index.astro`, the shared state piece and its test, the home page's words in `src/data/seasons/spring-2027-team-registration.ts`.

## Scope — must not touch

`src/lib/leagueops.ts` and the 2026 archive. `/schedule` (`NFLLSITESCHEDULE`). No game data on this site.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- Tests of the state: 2027-03-05, 2027-03-06 at 00:00 Eastern, 2027-03-20 (in season, no games), 2027-05-08 at 23:59, 2027-05-09.
- In a browser with its clock on 2027-03-06: "OFF-SEASON" is absent and the first button opens the schedule address.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

On opening morning a parent opens the site and reaches the games in one tap.

## Left out on purpose

Showing games on the home page (the league's platform is their one source).
