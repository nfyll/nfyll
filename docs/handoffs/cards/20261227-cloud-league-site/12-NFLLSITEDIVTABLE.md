# NFLLSITEDIVTABLE — the About page's divisions are a real table, so a screen reader can say which age group plays what

| | |
|---|---|
| Order | 12 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Parents who use a screen reader, choosing a division for a child** |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | none |
| Waits on | pull requests 48 and 50 merged (the same page). Not open with `NFLLSITEFACTSTEST` or `NFLLSITEHEADINGS` |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEDIVTABLE` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] "Divisions & formats" looks like a table but is built of plain blocks and spans (`src/pages/about.astro:50-79`). The browser's accessibility tree shows no table, row or heading cell: only a run of text.
- [V] At 640 px and under the header row is hidden outright (`:205-208`, `.div-row--head`), so on a phone nobody is told what each part means.
- [V] `src/components/DivisionsTable.astro` already does this correctly: at 375 px its tree still reads "table", "row" and "columnheader".

## What to build

1. Turn the block into a `table` with a `caption` (the section's own heading text, for screen readers only), column headings with `scope="col"`, and the age group as each row's `scope="row"` heading.
2. Keep the look at 1280 px. On a phone, keep the stacked rows and hide the header row by the same clip method `DivisionsTable.astro` uses (`:100-102`), so it is still read out.

## Scope — may touch

`src/pages/about.astro` (that section's markup and styles).

## Scope — must not touch

Every word of the section. `DivisionsTable.astro`.

## Checks

- `pnpm build` and `pnpm typecheck` pass; the page's text is unchanged.
- The accessibility tree (Playwright's `ariaSnapshot`) at 1280 and 375 px shows a table of five rows with three column headings; quote it.
- Before and after pictures at both widths.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

A screen reader reads "8U, standard division, Boys 4v4".

## Left out on purpose

Building the rows from `DIVISIONS` (`NFLLSITEFACTSTEST` holds them together).
