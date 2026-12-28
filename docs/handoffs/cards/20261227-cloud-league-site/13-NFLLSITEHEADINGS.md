# NFLLSITEHEADINGS — no page skips a heading level

| | |
|---|---|
| Order | 13 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Visitors who move through a page by its headings with a screen reader** |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | none |
| Waits on | pull requests 48, 49, 50 and 51 merged (the same pages). Not open with `NFLLSITEDIVTABLE`, `NFLLSITEJUMPBAR` or `NFLLSITEPOINTERS` |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEHEADINGS` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] Five pages go from `h1` straight to `h3` (axe-core 4.10.2 rule `heading-order`, run on `main` with all open site pull requests merged in): `about.astro:30`, `clubs.astro:20`, `schedule.astro:90`, `contact.astro:16`, `spring-2027.astro:47`.
- [V] Pull request 51 names these five and leaves them "for a separate change because fixing them changes heading sizes". This is that change.

## What to build

1. Make each of those headings an `h2`, and its brothers in the same group with it. Give them a class that keeps the size, margins and line height they have now, so nothing looks different.
2. Where a group is better named by a hidden heading (the Spring 2027 cards already have the label "Season at a glance", `spring-2027.astro:44`), a visually hidden `h2` with those same words is allowed instead, as `team-registration-2027.astro:53` does.

## Scope — may touch

The five pages named above.

## Scope — must not touch

Any visible word. `Base.astro`. `ClubGrid.astro`.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- axe-core `heading-order`: 0 on all eleven pages.
- Pictures of the five pages at 375 and 1280 px, before and after: the same.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

The list of headings reads as an outline on every page.

## Left out on purpose

Rewording a heading.
