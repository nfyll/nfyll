# NFLLSITEHOMECLOSED — after team registration closes, the home page stops leading with it, and it never says a division is open when it is not

| | |
|---|---|
| Order | 1 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families and club leaders on the home page from Thu 2027-02-18 on.** The largest banner and the main button still sell a registration that has closed |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort high |
| New words | PROPOSED, listed below |
| Waits on | `NFLLSITEOPENNOTICE` merged (pull request 54 holds its card: it makes the piece that works out the state by the Eastern date, reused here); pull requests 49 and 50 merged (the same page); **the league president's approval of the PROPOSED words** before publishing |
| Dated need | published by Wed 2027-02-17 |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEHOMECLOSED` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The home page has no registration state. While the season is announced it always shows the hero button "Spring 2027 Team Registration →" (`src/pages/index.astro:60-61`) and the banner "Team Registration: January 4 – February 17" with "Team Registration Details →" (`:76-93`; words at `src/data/seasons/spring-2027-team-registration.ts:238-243`).
- [V] `homeOffersLede` says "Every division below is open for team registration." (`spring-2027-team-registration.ts:261`, shown at `index.astro:109`). That is untrue before 2027-01-04 and after 2027-02-17 (`:35-36`).
- [V] `NFLLSITEOPENNOTICE` covers only `/team-registration-2027`; its card lists `index.astro` under "must not touch". No other card covers this.
- **To reproduce:** `pnpm build`, open `dist/index.html`. No date is compared anywhere in `index.astro`, so the page of 2027-02-18 is the page of today.

## What to build

1. **From 2027-02-18 (Eastern),** the hero button and the banner button both lead to `/spring-2027` with the words already on the page, "See the 2027 Season Dates →" (`homeSeasonDatesLink`); the banner heading becomes **PROPOSED** "Spring 2027 Opens Saturday, March 6" and its text **PROPOSED** "Team registration closed on February 17, 2027." The second banner link to the same page is then left out. "Families register their players through their club." stays.
2. **The lede at all times** becomes **PROPOSED** "Every division the league offers for Spring 2027.", which needs no date.
3. Use the state piece of `NFLLSITEOPENNOTICE`; write no second one. Without script the page shows the state of the day it was built. Every date comes from `TEAM_REGISTRATION_DATES`.

## Scope — may touch

`src/pages/index.astro`, `src/data/seasons/spring-2027-team-registration.ts` (the home page's words), the shared state piece if it needs one more output, its test.

## Scope — must not touch

`/team-registration-2027` (`NFLLSITEOPENNOTICE`). The hero label and headline (card 2). Any date or fee.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- Test, in the shared piece's test file: 2027-02-17 at 23:59 Eastern gives the open state; 2027-02-18 at 00:00 gives the closed state.
- In a browser with its clock set to 2027-02-18: no main button on `/` leads to `/team-registration-2027`, and "open for team registration" is nowhere on the page.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

On February 18 a parent reads when the season starts, and no club leader is sent to a closed registration.

## Left out on purpose

A late-registration path. Next season's page.
