# Needs the owner — decisions from the reading of the public site, 2026-12-27

Only the league president can answer these. No card builds any of them. The cards that wait for an
answer are named. Each has a recommendation; "as recommended" is a full answer.

## 1. The new words in nine cards

Nothing below is published until it is approved. Change any of them freely.

| Card | Where | PROPOSED words |
|---|---|---|
| 1 `NFLLSITEHOMECLOSED` | Home, from 2027-02-18 | "Spring 2027 Opens Saturday, March 6" · "Team registration closed on February 17, 2027." |
| 1 | Home, at all times | "Every division the league offers for Spring 2027." in place of "Every division below is open for team registration." |
| 2 `NFLLSITEHOMESEASON` | Home, 2027-03-06 to 05-08 | "SPRING 2027 · IN-SEASON" · "Spring 2027 Game Schedule →" |
| 2 | Home, after 2027-05-08 | "Spring 2028 dates will be announced soon." |
| 5 `NFLLSITEPOINTERS` | Contact | "Which age group is my child in, and when is the season? See Spring 2027." · "Registering your club's teams? See team registration." |
| 9 `NFLLSITEPRIVACYDATE` | Privacy Policy | "Updated December 20, 2026." |
| 10 `NFLLSITESKIPLINK` | every page, on the keyboard's first Tab | "Skip to content" |
| 11 `NFLLSITENAVCURRENT` | the menu, screen readers only | "Main" |
| 15 `NFLLSITECLUBFILTER` | Schedule, 2026 archive | "Showing 31 games" (the real count) |
| 19 `NFLLSITEDESCRIPTIONS` | search results and shared links | seven sentences, listed in the card |
| 20 `NFLLSITECLUBCARDS` | club cards, screen readers only | "(opens in a new tab)" |

**Most urgent:** card 1, needed by 2027-02-17, and card 2, by 2027-02-26.

## 2. Should the menu lead to the season and to team registration?

The menu is Home, About, Clubs, Schedule, Sponsors, Contact (`src/layouts/Base.astro:21-28`). The
Spring 2027 page (dates, age groups) and Team Registration are in neither the menu nor the footer.
From About, a visitor must go through Home or Schedule to find them.
**Recommended:** one new entry, "Spring 2027", which already links to team registration, and "Team
Registration" in the footer.

## 3. The Contact page's map, and what the Privacy Policy covers

Opening Contact loads a Google map (`src/pages/contact.astro:32-39`), so Google learns of the visit
whether or not the visitor looks at the map. A plain "Open in Google Maps" link is already above it.
The Privacy Policy speaks of the app and the registration website (`src/pages/privacy.astro:8`, `:14`);
it does not mention this website, the map, or the fonts that Google sends today (card 3 ends those).
**Recommended:** remove the map and keep the link. Then one sentence can say this site keeps nothing
about its visitors beyond the host's own logs. The policy is approved wording, so the sentence is yours.

## 4. Who runs the league: two people, or volunteers from across the clubs?

Contact says "Two-person volunteer board" (`contact.astro:9`), under the label "REACH THE BOARD". About
says "Volunteer board members from across the clubs run scheduling, division alignment, and field
operations" (`about.astro:37`) and lists two directors. A parent or a sponsor reads both.
**Recommended:** one sentence, used on both pages. Pull request 48 also raised the Contact wording.

## 5. "Last season ran 190 games": were seven of them played?

The Sponsors page tells sponsors this (`src/pages/sponsors.astro:18`), and the archive says "190 games".
Seven of the 190, all in the afternoon of the 2026-05-02 jamboree, are marked "postponed" and no later
game between the same teams is recorded. If they were not played, the number is 183.
**Recommended:** say 183 unless someone remembers them being played.

## 6. Where does a family learn that games are off, or report a safety concern?

- No page says how the league announces a weather delay or a cancellation. Texts are named only on
  the terms and privacy pages, and wait for the carrier.
- No page says whom to tell about a child's safety or an adult's conduct. No code of conduct,
  concussion or background-check information is on the site or linked from it.

This is not a finding that the league lacks these, only that a parent cannot find them here.
**Recommended:** before 2027-03-06, give two or three sentences for each; a card then places them. For
the second, the words should come from the league's own policy and its USA Lacrosse membership duties.

## 7. A mail-migration runbook is in this public repository

`docs/m365-mail-migration-runbook.md` holds internal set-up detail: an administrator's sign-in name,
mail-provider account names, and where secrets are kept on someone's computer (no secret itself was
found in it). Anyone can read it.
**Recommended:** if the move is finished, delete the file; if not, move it to a private repository.
Older versions stay in the history either way.

## 8. Scores and names in the repository's history

Cards 16 and 17 take scores and names out of the files as they are now. Older commits keep them.
**Recommended:** leave the history. Rewriting it breaks every open pull request, for little gain.

## 9. Should a failing check stop a merge?

`main` has no required check, so a pull request whose build failed can still be merged and published
(read from the branch's protection settings, 2026-12-27).
**Recommended:** once cards 6 and 7 are merged and preview places are free, make "Build + Deploy"
required. It is a repository setting; a builder does not change it.

## 10. Where will a sponsor's logo go?

Every tier promises "Logo + link on the sponsors page" (`sponsors.astro:29`, and "Everything in …" above
it). The page has no place for one.
**Recommended:** nothing until a 2027 sponsor signs; then one small card.

## 11. This batch's folder

The order for this batch named `docs/handoffs/cards/`. The repository's other sets are in `docs/cards/`,
and their queue files count paths from there. This batch is where the order said; its queue files count
from `docs/handoffs/cards/`.
**Recommended:** say if it should move to `docs/cards/20261227-cloud-league-site/`; nothing else changes.
