# NFLLSITENAMES — people's names leave the code's comments and the working documents

| | |
|---|---|
| Order | 17 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **The league's volunteers:** this repository is public, and its rule is roles, never names |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | none |
| Waits on | pull requests 47, 48 and 50 merged (47 does the README; 48 and 50 touch `about.astro`) |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITENAMES` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The rule is in every card set here ("No names of children, parents, coaches or any person, in any file").
- [V] Names of volunteers are in comments at `src/pages/about.astro:7`, `src/data/seasons/spring-2027.ts:4` and `src/lib/leagueops.ts:13`, and in `docs/leagueops-api-contract.md` (lines 3, 5, 11, 150, 163).
- [V] The two directors named on the About page (`about.astro:97-104`) are the league's published board: they stay.

## What to build

1. Put the role in place of each name ("the league president", "a league admin", "the scheduling tool's maintainer"); keep the date and the decision.
2. Add one line at the top of `docs/leagueops-api-contract.md`: superseded; the league's own platform runs registration and the schedule.

## Scope — may touch

The three comments and `docs/leagueops-api-contract.md`.

## Scope — must not touch

The About page's board section. `README.md` (pull request 47). `docs/m365-mail-migration-runbook.md` (`NEEDS-OWNER.md`, question 7). Git history.

## Checks

- `pnpm build` gives byte for byte the same `dist/` as `main`; `pnpm typecheck` passes.
- The pull request says how many places changed and names no one.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

A stranger reading the code learns roles, not people.

## Left out on purpose

Commit authors.
