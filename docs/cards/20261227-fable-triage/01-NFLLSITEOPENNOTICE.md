# NFLLSITEOPENNOTICE — the team registration page says registration is open while it is, and that it has closed after, by the date

| | |
|---|---|
| Order | 1 of 2 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Registration opening, Mon 2027-01-04, and its close, Wed 2027-02-17.** The page every club leader is sent to will still say "opens January 4, 2027" on the day and for the six weeks after |
| From | the Fable triage of 2026-12-27, reading `src/data/seasons/spring-2027-team-registration.ts` and the page on `main`; the readiness read of 2026-12-27 (the page links the registration address; registration opens by itself at 00:00 Eastern) |
| Builder | Opus 5.5 · high |
| Migration | none |
| Second reader | no |
| Waits on | **the league president's approval of two PROPOSED sentences** (below) before it is published; it may be built before |
| Dated need | published by Thu 2026-12-31 (nothing changes 01-01 to 01-05 except an undo) |
| Pull request body, first line | `Refs nfyll/infra#26 — NFLLSITEOPENNOTICE` |
| Rules for every card | `ORDER.md` beside this file |

## What is true today (`main` at `32560f2`)

- [V] `src/data/seasons/spring-2027-team-registration.ts:154`:
  the notice `opensNotice` is the sentence "Team registration opens " followed by the opening date written long
  with its year (`longWithYear(D.registrationOpens)`), with
  `registrationOpens: '2027-01-04'` (`:35`) and `registrationCloses: '2027-02-17'` (`:36`).
- [V] `src/pages/team-registration-2027.astro:42` and `:151` print that notice beside the "Register
  Your Teams" button, and `:55-57` a card headed "Registration Opens". The site is built to static
  pages, so the sentence is fixed when the site is published and does not change on the day.
- [C] Carried from the readiness read: the registration app opens by itself at 00:00 America/New_York on
  2027-01-04 and closes after 2027-02-17; the public page links it.
- [I] So on 2027-01-04 a leader who follows the league's link reads "Team registration opens January 4,
  2027." beside a button that already works, and on 2027-02-18 reads the same beside one that no
  longer starts a registration.

## What to build

1. **Three states by the Eastern date,** decided in the visitor's browser by a few lines of inline
   script that compare today's date in `America/New_York` with the two dates already in the data file:
   - before: today's sentence, unchanged (approved);
   - open (01-04 through 02-17): **PROPOSED** "Team registration is open through February 17, 2027.";
   - after: **PROPOSED** "Team registration closed on February 17, 2027."
   The dates in both come from the data file through the helper the file already uses, never typed.
2. **Without script** the page shows the sentence for the state on the day the site was published
   (decide it at build time from the same dates), so it is never blank.
3. **Both places** (`:42` and `:151`) use the one piece; the "Registration Opens" card's label and date
   are a date list and stay.
4. **The button** stays as it is in all three states (the app itself says what is open).
5. **Tests** in the site's own test set-up (read `package.json`; if the site has none, a small Node test
   of the pure function that picks the state): the day before, the opening day at 00:00 and 23:59
   Eastern, the last day, the day after; and a date given in another time zone that is still the
   Eastern opening day.
6. **`docs/cards/20261227-fable-triage/` is not edited by the builder;** the two sentences are quoted in
   the pull request body under "PROPOSED — waits on the league president".

## Scope — may touch

`src/data/seasons/spring-2027-team-registration.ts` (the notice's three sentences), `src/pages/team-registration-2027.astro` (the two notice places), one small script or component under `src/`, one test.

## Scope — must not touch

Any other sentence, date or fee on the page. `index.astro` (its "Spring 2027 opens …" line is the first game day, not registration). The registration address. Workflows.

## Checks

The site's build (`npm run build` or the script `package.json` names) and its checks; the new test.

## Done looks like

On 2027-01-04 the page reads that registration is open through February 17, with no one publishing anything that day.

## Left out on purpose

A count of registered teams on the public page. A banner on the home page. Next season's page.
