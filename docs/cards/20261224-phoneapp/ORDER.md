# Build order — cards of 2026-12-24 for the league's public site, from the phone-app review

Written 2026-12-24 from `main` at `5eb6eee`, after reading every open issue of this repository
and its open cards pull request 40 (`docs/cards/20261224/`, card `NFLLSITESCHEDULE`).
**Documents only: nothing here is built, published or decided.** The form is the one that pull
request uses. This folder adds one card to it and repeats nothing of it.

One card. Builder: **Opus 5.5 · high**.

**The instruction every card is held to** (the league president, 2026-12-13, verbatim): "Don't
invent random extreme issues that delay development.  We can tweak later.  Remember we are
small league of less than 10 clubs that have been together for many years without issue."

## The cards

| # | Card | For | What it does | Waits on |
|---|---|---|---|---|
| 1 | [`NFLLSITEGETAPP`](01-NFLLSITEGETAPP.md) | families, before 2027-03-06 | The home page and the Schedule page lead to the league's app in both stores; Safari's own app bar on the Schedule page | the app live in both stores (the orchestrator checks and gives the two addresses); its four lines are approved (Q224 App D, 2026-12-24); not open with `NFLLSITESCHEDULE` |

## Rules for every card

1. One card, one pull request, not a draft. The pull request body's first line is the one the
   card gives. Never write close, closes, closed, fix, fixes, fixed, resolve, resolves or resolved
   before an issue number.
2. No names of children, parents, coaches or any person, in any file or pull request.
3. **A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The
   builder never merges; the orchestrator merges only on the league president's word.
4. New words on the site are PROPOSED until the league president approves them.
5. No form, tracking script, cookie or third-party embed is added.
6. The league and its member clubs stay apart: the site links to the league's own app only.

## Not carded here, and why

| What | Why not |
|---|---|
| The Schedule page's link to this season's games | Card `NFLLSITESCHEDULE` (pull request 40) |
| The privacy page's words on alerts | They wait on the league president (nfyll/platform `docs/STORE-REVIEW.md`, Part B); no alert is sent today |

## Questions for the president

None. Its four lines were approved as written on 2026-12-24 (Q224 App D: "Claude uses them as
written (Recommended)").
