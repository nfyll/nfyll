# NFLLSITEJUMPBAR — the Schedule page's "Jump to" bar stays visible under the menu, and a jump lands on its day

| | |
|---|---|
| Order | 4 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families looking for one Saturday on the Schedule page.** On a computer the bar vanishes once they scroll; on a phone the chosen day's heading is hidden |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | none |
| Waits on | pull requests 49, 50 and 51 merged (the same page) |
| Dated need | before the first games, Sat 2027-03-06 |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEJUMPBAR` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The site's header sticks to the top at `z-index: 50` (`src/layouts/Base.astro:165`), 62 px tall. The jump bar sticks to the **same** place, `top: 0`, at `z-index: 40` (`src/pages/schedule.astro:116-119`), so it slides behind the header.
- [V] **Measured** after a tap on "Apr 11". At 1280 px: header 0–62, bar 0–56, so the whole bar and its club list are covered. At 375 px: header 0–53, bar 0–186, so its first row is covered.
- [V] A day is set to stop 4.5rem (72 px) from the top (`:182`). At 375 px its heading sits at 72–89, under the 186 px bar: the reader sees games with no date heading.
- **To reproduce:** open `/schedule` at each width, tap any "Jump to" day.

## What to build

1. The bar sticks **below** the header, at each header height (62 px wide, 53 px at 800 px and under), from one shared CSS value and not two typed numbers.
2. On a phone the bar takes one line: the days scroll sideways inside it, and the club list sits above it and does not stick.
3. The day's stop distance is the header plus the bar at that width.

## Scope — may touch

`src/pages/schedule.astro` (styles, and the order of the bar's two parts), `src/layouts/Base.astro` (the one header-height value).

## Scope — must not touch

The filter's behaviour (`NFLLSITECLUBFILTER`). Any word. The games.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- In a browser at 1280, 768 and 375 px, after a tap on each day: the bar's top is at or below the header's bottom, and the day heading's top is at or below the bar's bottom. Put the numbers in the pull request.
- No sideways scroll of the page at 320 px.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

A tap on a day shows that day's name and games, with the bar still in reach.

## Left out on purpose

A new layout for the archive.
