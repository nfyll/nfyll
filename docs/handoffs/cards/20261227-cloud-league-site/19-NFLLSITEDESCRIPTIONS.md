# NFLLSITEDESCRIPTIONS — each page describes itself in search results and shared links

| | |
|---|---|
| Order | 19 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families searching for the league, and parents sharing a page in a team chat** |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort low |
| New words | PROPOSED, listed below |
| Waits on | nothing to build (after pull requests 48 to 51, or rebased on them); **the league president's approval of the PROPOSED sentences** before publishing |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEDESCRIPTIONS` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] Seven pages (About, Clubs, Contact, Schedule, Sponsors, Privacy, Terms) carry the home page's description, because only `/spring-2027` and `/team-registration-2027` pass one (`src/layouts/Base.astro:16-18`).
- [V] A shared link to `/schedule` or `/privacy` therefore shows "Youth lacrosse for boys and girls, grades PK–8 …" under its title.

## What to build

One sentence for each, passed as `description`, all **PROPOSED**:

- About: "How the North Florida Lacrosse League works: clubs, divisions, game formats, the board and nonprofit details."
- Clubs: "The member clubs of the North Florida Lacrosse League and how to contact the one nearest you."
- Contact: "How to reach the North Florida Lacrosse League, and where games are played."
- Schedule: "Game schedule of the North Florida Lacrosse League."
- Sponsors: "Sponsorship tiers and in-kind support for the North Florida Lacrosse League."
- Privacy: "What the league keeps about you, why, who sees it, how long it is kept and how to have it deleted."
- Terms: "The terms of the league's text messages."

## Scope — may touch

The seven pages' `<Base …>` line.

## Scope — must not touch

`Base.astro`. Any word shown on a page.

## Checks

- `pnpm build` and `pnpm typecheck` pass; all ten public pages' descriptions differ.
- Each is under 160 characters.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

A shared Schedule link says it is the schedule.

## Left out on purpose

A picture for each page.
