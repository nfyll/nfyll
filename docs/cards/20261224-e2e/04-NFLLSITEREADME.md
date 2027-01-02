# NFLLSITEREADME — the repository's README says what the site is today

| | |
|---|---|
| Order | 4 of 4 |
| Repository | `nfyll/nfyll` (this one; **public**) |
| For | Every volunteer or session that opens this repository next: the first page they read is a year out of date |
| From | the end-to-end reading of 2026-12-24 |
| Builder | Opus 5.5 · medium (documents only) |
| Waits on | nothing |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEREADME` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `5eb6eee`)

`README.md` (72 lines) no longer describes the site [V, each line read against the files]:

- Line 1 and the text call it the "nfyll.org website"; the site's address is
  `https://northfloridalacrosse.com` (`astro.config.mjs`, `site`), and `nfyll.org` forwards.
- Line 7 and line 62 say the host's Free tier; the league's infrastructure files set Standard
  (`nfyll/infra`, `modules/nfyll-website.bicep:71-76`).
- Line 19 lists `standings.astro`; there is no such page and the league plays no standings
  (`src/lib/leagueops.ts:4-6`). The pages that exist today (`spring-2027`,
  `team-registration-2027`, `privacy`, `terms`, `clubs`, `sponsors`) are not listed.
- Line 21 says the contact page has a form; it has none (a mail link only).
- Lines 27 and 41-47 describe a live connection to an outside league tool as the plan, and
  lines 68-70 call that tool the league's system of record. The league's own platform
  (`nfyll/platform`) is the system of record now; `src/lib/leagueops.ts` only reads the bundled
  Spring 2026 archive.
- Lines 27, 44 and 68 name a person. This repository is public.

## What to build

Rewrite `README.md`, short and factual, from the files only:

1. What the site is and its address; that `nfyll.org` forwards to it.
2. The pages that exist (read from `src/pages/`), one line each.
3. Where registration, the game schedule and the texts sign-up live (the league's platform, by
   its public addresses only); that this site holds no form and no account.
4. How it is built and checked (`pnpm build`, `pnpm typecheck`), and that **a merge to `main`
   publishes to production** while a pull request gets its own preview.
5. Where the Spring 2026 archive comes from (`src/data/leagueops/spring-2026/`).
6. Roles, never names ("the league president", "a league admin"). No account id, no token name
   beyond what the workflow file already shows.

## Scope — may touch

`README.md`.

## Scope — must not touch

Every file under `src/`, `public/` and `.github/`. `docs/leagueops-api-contract.md` (a record
of the earlier design; the README may say it is superseded, in one line).

## Checks

`git diff --stat main...HEAD` shows one file. Every page the README lists exists in
`src/pages/`; every address it gives answers `200` (the pull request lists them as read).
`grep -n -i "standings\|free tier"` on the new file prints nothing.

## Publishing

`README.md` is not part of the built site, but the workflow still runs on a merge to `main`
and publishes the same pages again. The builder never merges.

## Done looks like

A new reader learns in one screen what the site is, where the league's working systems are,
and that a merge publishes.
