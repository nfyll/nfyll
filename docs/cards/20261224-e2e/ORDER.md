# Build order — cards from the end-to-end reading of 2026-12-24, the league's public site

Written 2026-12-24 from `main` at `5eb6eee`, after reading the live site as a visitor (every
page, every link, `GET` only), building it (`pnpm build`: 11 pages; `pnpm typecheck`: clean),
and reading every open issue (1, 5, 12, 15) and the one open pull request (40, the card
`NFLLSITESCHEDULE`). **Documents only: nothing here is built, published or decided.** The form
is the one the league's platform uses (`nfyll/platform`, `docs/cards/`), as pull request 40's
folder `docs/cards/20261224/` is; this folder is a second set of the same day and repeats
nothing of that one.

Builder: **Opus 5.5 · high** (card 4: medium).

**The instruction every card is held to** (the league president, 2026-12-13, verbatim): "Don't
invent random extreme issues that delay development.  We can tweak later.  Remember we are
small league of less than 10 clubs that have been together for many years without issue."

## The cards

| # | Card | For | What it does | Waits on |
|---|---|---|---|---|
| 1 | [`NFLLSITE404`](01-NFLLSITE404.md) | anyone on an old or mistyped link | A wrong address shows the site's own "Page not found" page, not the host's bare one | nothing |
| 2 | [`NFLLSITECANONICAL`](02-NFLLSITECANONICAL.md) | search under the new name; shared links | Each page names its real address (no `.html`); a sitemap; a small tab icon | nothing |
| 3 | [`NFLLSITETEXTSLINK`](03-NFLLSITETEXTSLINK.md) | league texting; the carrier's review | The terms page's words "Get league texts" link to the form; no word changes | nothing |
| 4 | [`NFLLSITEREADME`](04-NFLLSITEREADME.md) | the next reader of this repository | The README says what the site is today, with roles and no names | nothing |

Cards 1, 2 and 3 touch different files and may be open together. Card 4 touches `README.md`
only. None touches a file that `NFLLSITESCHEDULE` (pull request 40) names.

## Rules for every card

1. One card, one pull request, not a draft. The pull request body's first line is the one the
   card gives. Never write close, closes, closed, fix, fixes, fixed, resolve, resolves or
   resolved before an issue number.
2. No names of children, parents, coaches or any person, in any file or pull request.
3. **A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The
   builder never merges; the orchestrator merges only on the league president's word.
4. New words on the site are PROPOSED until the league president approves them. Cards 1 to 3
   add none.
5. No form, tracking script, cookie or third-party embed is added.
6. Every claim in a pull request is marked VERIFIED (run or read, and where) or INFERRED.

## What the reading found that works (so no card)

- [V] All eleven pages answer `200`; every internal link resolves; every outside link answers
  (one club's site refuses automated readers and could not be read).
- [V] The old names all forward: `nfyll.org` and `www.nfyll.org` keep the path;
  `register.nfyll.org` forwards to the registration site.
- [V] The Spring 2027 pages agree with the league's platform, read the same hour
  (`GET /api/seasons/current`): sixteen divisions, the three fees, and every date.
- [V] The site holds no form, no cookie and no account.

## Not carded here, and why

| Finding | Why not |
|---|---|
| The Schedule page shows only the Spring 2026 archive and nothing leads to this season's schedule | Carded the same day as `NFLLSITESCHEDULE` (pull request 40) |
| The site's contact address is the board's address on six pages, while the privacy page, the terms page and the app give the league's information address | A choice for the league president (asked in the reading's questions). One line to build once he answers: listed below as NEXT BATCH |
| The deploy workflow publishes without running `pnpm typecheck` | The host's build fails on a broken page; a type error alone has not reached the site. Tweak later |
| Fonts load from Google Fonts | A choice, not a fault |
| Issues 1, 5, 12, 15 | As pull request 40's `ORDER.md` says |

## NEXT BATCH (not written as cards)

- `NFLLSITECONTACT`: one contact address across the site, once the league president has chosen.
- A "Get league texts" entry on the home or Spring 2027 page, if the league president wants one
  (new words in a new place).

## Questions for the president

None before these four cards start. The reading's two questions about this site (the contact
address; a wider "Get league texts" link) are asked by the orchestrator.
