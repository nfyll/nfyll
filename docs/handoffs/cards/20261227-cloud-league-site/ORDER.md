# Build order — cards of 2026-12-27 from a reading of the league's public site

Written 2026-12-27 from `main` at `56ea738`. **Documents only: nothing here is built, published or
decided.** Read first: the documents of this repository, its open issues (1, 5, 12, 15), the merged
card set `docs/cards/20261224/`, and all thirteen open pull requests (41 to 51, 53, 54), cards and code. Then
every page, component, data file and the workflow. Each finding was checked on the built site in a
browser, on `main` and again on `main` with the eight open site pull requests (44, 45, 46, 48 to 51,
53) merged in, so nothing they already do is carded here.

**Not read:** the live site, the registration app, any staging or production system, and the other
repositories. Clubs' outside links were not followed.

21 cards, one pull request each, ranked by harm to families, then players, then volunteers. Decisions only
the owner can make are in [`NEEDS-OWNER.md`](NEEDS-OWNER.md).

**The instruction every card is held to** (the league president, 2026-12-13, verbatim): "Don't
invent random extreme issues that delay development.  We can tweak later.  Remember we are
small league of less than 10 clubs that have been together for many years without issue."
Cards 16 to 21 are small; leaving them for later does no harm.

## The cards

| # | Card | For | What it does | Waits on |
|---|---|---|---|---|
| 1 | [`NFLLSITEHOMECLOSED`](01-NFLLSITEHOMECLOSED.md) | Families and club leaders from 2027-02-18 | After registration closes, Home leads to the season dates; it never says divisions are open when they are not | `NFLLSITEOPENNOTICE`; pull requests 49, 50; words |
| 2 | [`NFLLSITEHOMESEASON`](02-NFLLSITEHOMESEASON.md) | Every family on game days | Home stops saying "OFF-SEASON" during the season and links to the schedule | card 1; `NFLLSITESCHEDULE`; words |
| 3 | [`NFLLSITELOCALFONTS`](03-NFLLSITELOCALFONTS.md) | Families on a poor signal | The page no longer stays blank while an outside font service is slow (measured: 8.1 s) | pull requests 45, 48, 50, 51 |
| 4 | [`NFLLSITEJUMPBAR`](04-NFLLSITEJUMPBAR.md) | Families looking for one Saturday | The Schedule page's "Jump to" bar no longer slides under the header or hides the day's name | pull requests 49, 50, 51 |
| 5 | [`NFLLSITEPOINTERS`](05-NFLLSITEPOINTERS.md) | Parents and club leaders | Contact leads to the age groups, the season dates and team registration | words (publishing only) |
| 6 | [`NFLLSITELOCKEDBUILD`](06-NFLLSITELOCKEDBUILD.md) | Everyone; builders | Production is built from the locked versions; a fresh install works; publishes run in order | `NFLLSITEPREVIEWDOCS` |
| 7 | [`NFLLSITETESTS`](07-NFLLSITETESTS.md) | Families; the league's charity standing | First tests: links, headings, titles, the statutory footer statement, no scores | nothing |
| 8 | [`NFLLSITEFACTSTEST`](08-NFLLSITEFACTSTEST.md) | Families and clubs planning | Dates, divisions and the refund note have one source, and tests hold them | card 7 |
| 9 | [`NFLLSITEPRIVACYDATE`](09-NFLLSITEPRIVACYDATE.md) | Families giving a cell number; the carrier | The policy's date is right and a test keeps it so | the date line (publishing only) |
| 10 | [`NFLLSITESKIPLINK`](10-NFLLSITESKIPLINK.md) | Keyboard and screen-reader users | A "Skip to content" link | pull requests 45, 48, 50, 51; words |
| 11 | [`NFLLSITENAVCURRENT`](11-NFLLSITENAVCURRENT.md) | Keyboard and screen-reader users | The menu names the open page and closes when the keyboard leaves it | card 10; words |
| 12 | [`NFLLSITEDIVTABLE`](12-NFLLSITEDIVTABLE.md) | Parents using a screen reader | About's divisions become a real table | pull requests 48, 50 |
| 13 | [`NFLLSITEHEADINGS`](13-NFLLSITEHEADINGS.md) | Screen-reader users | No page skips a heading level (five do) | pull requests 48 to 51; cards 4, 5, 12 not open |
| 14 | [`NFLLSITEARCHIVETIMES`](14-NFLLSITEARCHIVETIMES.md) | Readers of last season's times | 147 of 190 archived games stop showing one hour late | nothing |
| 15 | [`NFLLSITECLUBFILTER`](15-NFLLSITECLUBFILTER.md) | Families looking for their club | The filter lists eight clubs, not 49 team spellings; no dead buttons | card 4; words |
| 16 | [`NFLLSITESCORES`](16-NFLLSITESCORES.md) | Players | Scores leave the public repository's raw file | card 14 not open (same script) |
| 17 | [`NFLLSITENAMES`](17-NFLLSITENAMES.md) | Volunteers | Names leave comments and one working document | pull requests 47, 48, 50 |
| 18 | [`NFLLSITEFOOTERLOGO`](18-NFLLSITEFOOTERLOGO.md) | Families on phone data | A 55 KB footer logo becomes 27 KB or less; two unused pictures go | nothing |
| 19 | [`NFLLSITEDESCRIPTIONS`](19-NFLLSITEDESCRIPTIONS.md) | Families searching or sharing | Seven pages get their own description | pull requests 48 to 51; words |
| 20 | [`NFLLSITECLUBCARDS`](20-NFLLSITECLUBCARDS.md) | Screen-reader users | Club cards read once and say they open a new tab | pull request 50; words |
| 21 | [`NFLLSITETERMSMAIL`](21-NFLLSITETERMSMAIL.md) | People who want help with texts | The address on the terms page can be tapped | pull request 46 |

"Words" means the league president's approval of the card's PROPOSED words before it is published.

## Order

| By | Cards | Why then |
|---|---|---|
| now | 7, 14, 18; 5 and 9 to build | they wait on nothing to build and touch no file of each other's |
| after `NFLLSITEPREVIEWDOCS` | 6 | the same workflow file; best before the run of merges it protects |
| published by Wed 2027-02-17 | 1 | registration closes that night |
| published by Fri 2027-02-26 | 2 | the game schedule is due |
| before Sat 2027-03-06 | 3, 4 | the first games |
| any time after their waits | the rest | no date |

**For the builder of `NFLLSITESCHEDULE`** (`docs/cards/20261224/`): its task 2 re-points the home page's
schedule button, but no such button is shown today (card 2 has the lines). Card 2 adds it.

Files that several cards touch, so one at a time: `Base.astro` (3, 4, 10, 11), `index.astro` (1, 2),
`schedule.astro` (4, 13, 15, 19), `about.astro` (8, 12, 13, 17, 19), `contact.astro` (5, 13, 19),
`spring-2027.astro` (5, 13), `terms.astro` and `privacy.astro` (9, 19, 21), `package.json` (6, 7),
`transform-spring-2026.py` (14, 16).

## Rules for every card

As `docs/cards/20261224/ORDER.md`: one card, one pull request, not a draft, its first body line the
one the card gives; never a closing word (close, closes, closed, fix, fixes, fixed, resolve,
resolves, resolved) before an issue number; no names of persons; no form, tracking script, cookie
or third-party embed is added; the builder merges nothing and switches no setting. **A merge to
`main` publishes the site to production.** Words a visitor reads, screen readers included, are
PROPOSED until the league president approves them. Marks: [V] run or read by the card's writer;
[I] reasoned.

## What the reading found that works (so no card)

- [V] `pnpm build` makes 11 pages; `pnpm typecheck`: 0 errors, 0 warnings.
- [V] Every internal link and anchor resolves.
- [V] No page scrolls sideways at 320, 375 or 1280 px.
- [V] With the open pull requests merged in, axe-core finds no colour-contrast failure on any page
  and one kind of failure in all: heading order (card 13).
- [V] The two typed copies of the season dates, the About page's divisions and the age chart agree.
- [V] No name of a player or a coach is in the archive or on a page. The board section names two directors.

## Not carded here, and why

| Finding | Why not |
|---|---|
| Schedule link, 404 page, page addresses, sitemap, icons, contact address, texts link, the app's links, README, contrast, 404 heading, footer headings, Escape key, `robots.txt`, the registration page's notice, previews of documents | Carded or built already: `docs/cards/20261224/` and pull requests 41 to 54 |
| How long browsers keep the site's files | The host's answer headers could not be read from here |
| `role="status"` on the registration notice, and a label on each game's date that screen readers skip | No reader loses anything: the text itself is read |
| `/spring-2027` after the jamboree | Dated: May 2027, with next season's dates |
| Issue 15 (age groups, each summer) | Dated: summer 2027 |
| Issues 1, 5, 12 | As `docs/cards/20261224/ORDER.md` says |
