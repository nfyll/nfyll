# NFLLSITEPOINTERS — the Contact page also leads to the age groups, the season dates and team registration

| | |
|---|---|
| Order | 5 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **A parent asking "what age group is my child in?" and a club leader asking "where do I register?"** Contact is where a visitor goes with a question, and it points to neither answer |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | PROPOSED, listed below |
| Waits on | nothing to build (no open pull request changes these lines); **the league president's approval of two PROPOSED lines** before publishing |
| Dated need | published by Mon 2027-01-04 if approved in time; useful all season |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEPOINTERS` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] "Looking for something else?" on the Contact page has four pointers: clubs, About, schedule, sponsors (`src/pages/contact.astro:41-49`). None leads to `/spring-2027` (dates, the age-group chart) or `/team-registration-2027`.
- [V] In the built pages, `/spring-2027` is linked from the main part of the home and Schedule pages only; `/team-registration-2027` from home, Clubs and `/spring-2027` only. Neither is in the menu or the footer (`src/layouts/Base.astro:21-28`, `:369-376`).
- **To reproduce:** start at `/contact` or `/about` and look for the age groups without going through Home or Schedule.

## What to build

Two lines in that list, in its own form:

- **PROPOSED** "**Which age group is my child in, and when is the season?** See [Spring 2027](/spring-2027#age-groups)."
- **PROPOSED** "**Registering your club's teams?** See [team registration](/team-registration-2027)."
- And in `src/pages/spring-2027.astro`, give `.age-groups` the `scroll-margin-top: 5rem` that `.dates` and `.divisions` have. Without it the sticky header covers the heading the first link lands on.

## Scope — may touch

`src/pages/contact.astro` (that list), `src/pages/spring-2027.astro` (that one style).

## Scope — must not touch

The menu and the footer (`NEEDS-OWNER.md`, question 2). The contact address (`NFLLSITECONTACT`, pull request 48). Any other line.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- `dist/contact.html` holds each link once; followed in a browser at 375 and 1280 px, the first one shows the heading "Age Groups: 2027 Season" below the header.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

From Contact, the age chart and team registration are one tap away.

## Left out on purpose

A form.
