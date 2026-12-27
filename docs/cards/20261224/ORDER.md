# Build order — cards of 2026-12-24 for the league's public site

Written 2026-12-24 from `main` at `5eb6eee`, after reading every open issue and pull request of
this repository (issues 1, 5, 12, 15; no pull request open). **Documents only: nothing here is
built, published or decided.** This repository had no card folder before; the form is the one the
league's platform uses (`nfyll/platform`, `docs/cards/`): one card, one pull request, an order,
and the queue files.

One card. Builder: **Opus 5.5 · high**.

**The instruction every card is held to** (the league president, 2026-12-13, verbatim): "Don't
invent random extreme issues that delay development.  We can tweak later.  Remember we are
small league of less than 10 clubs that have been together for many years without issue."

## The cards

| # | Card | For | What it does | Waits on |
|---|---|---|---|---|
| 1 | [`NFLLSITESCHEDULE`](01-NFLLSITESCHEDULE.md) | schedule due 2027-02-26; first games 2027-03-06 | The Schedule page and the home page lead to the league's own Spring 2027 game schedule; the 2026 archive stays | the schedule address answering (hand step L1), checked by the orchestrator |

## Rules for every card

1. One card, one pull request, not a draft. The pull request body's first line is the one the
   card gives. Never write close, closes, closed, fix, fixes, fixed, resolve, resolves or resolved
   before an issue number.
2. No names of children, parents, coaches or any person, in any file or pull request.
3. **A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The
   builder never merges; the orchestrator merges only on the league president's word.
4. New words on the site are PROPOSED until the league president approves them.
5. No form, tracking script, cookie or third-party embed is added.

## Not carded here, and why

| Issue | Why not |
|---|---|
| nfyll/nfyll#15 (roll the Age Groups section each summer) | Dated: next due summer 2027, for the 2028 season |
| nfyll/nfyll#12 (divisions as Grade, Class, Age; a PK-K offering) | Built on the About page (pull request 13 there, 2026-11-09); the issue is kept open only for "other surfaces that carry division labels, if any". The Spring 2027 pages that came after it (pull requests 26, 28, 30) show divisions by age group and grades as the league's registration does; this reading found no surface that needs a change [I] |
| nfyll/nfyll#5 (sponsorship: banner artwork standard, bounded custom recognition, written acknowledgements) | Not code: the sponsor packet and the letter live off the site, and each needs a decision of the league's. The page's own words were corrected in pull request 4 |
| nfyll/nfyll#1, the rest (season modes from an outside league tool, standings, a failed-fetch alert) | The league runs its own schedule now and plays no standings; card 1 is the part still needed |

## Questions for the president

None before the card starts. Its few new words are shown to him before the site is published.
