# NFLLSITESCORES — children's game scores are taken out of the public repository's files

| | |
|---|---|
| Order | 16 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Players and the league's own rule** that no result is made public |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | none |
| Waits on | nothing |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITESCORES` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The rule, in the archive's script: "Strip scores per rec-league policy — never publish even in archive"; and in `src/lib/leagueops.ts:4-6`.
- [V] This repository is public, and `src/data/leagueops/spring-2026/raw-leagueops-jamboree.csv` holds `home_score` and `away_score` for all 39 jamboree games of 2026-05-02, first and second graders' included.
- [V] No page shows them, and the script does not read those two columns.

## What to build

1. Remove the two columns from the file; change nothing else in it.
2. A stop in the script: if a raw file has a column whose name contains "score", it ends with an error that names the rule.

## Scope — may touch

`src/data/leagueops/spring-2026/raw-leagueops-jamboree.csv`, `scripts/transform-spring-2026.py` (the stop).

## Scope — must not touch

`canonical.ts` (it must not change). Git history (`NEEDS-OWNER.md`, question 8).

## Checks

- The script runs and `canonical.ts` is unchanged (`git diff --exit-code`).
- `git grep -n "_score" -- src` prints nothing.
- `pnpm build` and `pnpm typecheck` pass.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

Nobody browsing the repository today finds a child's team's result.

## Left out on purpose

Rewriting history.
