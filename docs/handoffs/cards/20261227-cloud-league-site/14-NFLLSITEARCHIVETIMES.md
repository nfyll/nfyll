# NFLLSITEARCHIVETIMES — the Spring 2026 archive shows the times the games were played, not one hour later

| | |
|---|---|
| Order | 14 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Anyone who reads last season's times to plan this one:** 147 of 190 games show the wrong hour |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | none |
| Waits on | nothing |
| Dated need | before the archive is placed under this season's schedule (`NFLLSITESCHEDULE`), if it can be |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEARCHIVETIMES` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The script that made the archive writes every start with the winter offset, `-05:00` (`scripts/transform-spring-2026.py`, the two `starts_at` lines). Florida moved to summer time on 2026-03-08, so every later date needs `-04:00`.
- [V] The page shows Eastern time correctly from that wrong value (`src/components/ScheduleCard.astro:14-17`), so those games read one hour late. **To reproduce:** the first games of 2026-03-14 are "9:00 AM" in `raw-se-tourney.json` and "10:00 AM" on `/schedule#d-2026-03-14`.
- [V] Six of the eight Saturdays are wrong, 147 games (17, 23, 23, 24, 21 and 39). February 28 and March 7 are right.
- [V] Running the script today gives exactly the committed `canonical.ts`, so it can be corrected and run again.

## What to build

1. In the script, take the offset from the date with Python's `zoneinfo` (`America/New_York`). One helper for both sources; no dependency.
2. Run it and commit the new `canonical.ts`.
3. A check in the script itself: each start, shown in Eastern time, equals the raw file's time; stop with an error if not.

## Scope — may touch

`scripts/transform-spring-2026.py`, `src/data/leagueops/spring-2026/canonical.ts` (by running the script).

## Scope — must not touch

The raw files. `src/lib/leagueops.ts`. The page.

## Checks

- `git diff` of `canonical.ts`: 147 `startsAt` lines and nothing else.
- `pnpm build` and `pnpm typecheck` pass; `dist/schedule.html` shows "9:00 AM" for the first game of each Saturday whose raw time is 9:00 AM.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

The archive agrees with the schedule families were given.

## Left out on purpose

The seven games marked postponed (`NEEDS-OWNER.md`, question 5).
