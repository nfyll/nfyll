# NFLLSITETEXTSLINK — the texting terms page links to the "Get league texts" form it names

| | |
|---|---|
| Order | 3 of 4 |
| Repository | `nfyll/nfyll` (this one) |
| For | **League texting** (families, coaches and club leaders who want schedule changes and safety notices by text), and the carrier's review of the league's texting registration, which reads this page |
| From | the end-to-end reading of 2026-12-24; nfyll/platform#145 (league texting) |
| Builder | Opus 5.5 · high |
| Waits on | nothing |
| Dated need | before league texting starts (the carrier registration is pending) |
| Pull request body, first line | `Refs nfyll/platform#145 — NFLLSITETEXTSLINK` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `5eb6eee`)

- [V] The terms page says where people ask for texts: "…to people who asked for them on the
  "Get league texts" form on this website or in the NF LAX app." (`src/pages/terms.astro:14`,
  approved words, published 2026-12-20).
- [V] No page of this site links to that form. Every link of every page was followed on
  2026-12-24: none leads to it. The form is live, with no sign-in, on the league's registration
  site at `https://register.northfloridalacrosse.com/#/texts` (read 2026-12-24; it collects
  the choice and sends nothing).
- [V] The registration site's address is already one constant here:
  `REGISTRATION_APP_URL` (`src/data/seasons/spring-2027-team-registration.ts:28`).

## What to build

1. In `terms.astro`, the words **Get league texts** inside that sentence become a link to the
   form. **No word is added, removed or changed**: the same sentence, three of its words now a
   link.
2. The form's address is one new constant beside `REGISTRATION_APP_URL`, built from it
   (`#/texts`), so the address is typed in one place.

## Scope — may touch

`src/pages/terms.astro` (that one sentence), `src/data/seasons/spring-2027-team-registration.ts`
(the one constant).

## Scope — must not touch

Any other sentence of the terms page or the privacy page (both are approved as written). The
menu and the footer (a new menu or footer entry is a new word in a new place: the league
president's choice, not this card's). No form on this site: the form stays where it is.

## Checks

`pnpm build` and `pnpm typecheck` pass. `dist/terms.html` contains the link once, to the
constant's address; the page's text, with tags removed, is byte for byte what it was.

## Publishing

**A merge to `main` publishes the site to production.** The builder never merges; the
orchestrator merges on the league president's word.

## Done looks like

Someone who reads the texting terms reaches the sign-up form in one tap, and a reviewer who
reads "on this website" finds the form.

## Left out on purpose

A "Get league texts" entry on the home page, the Spring 2027 page or the footer: asked of the
league president in the reading's questions, not built here.
