# NFLLSITEGETAPP — the public site leads families to the league's app, once it is in the stores

| | |
|---|---|
| Order | 1 of 1 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families finding the app before the first games, Sat 2027-03-06.** Today nothing on the site says where to get it |
| From | the phone-app review of 2026-12-24 (report `FABLE-E2E-LEAGUE-PHONEAPP-20261224`), "install"; nfyll/platform `docs/cards/20261224-phoneapp/` (pull request 160 there) |
| Builder | Opus 5.5 · high |
| Waits on | **the app live in both stores**, checked by the orchestrator (the two public store pages answer), who then gives the builder the two store addresses; the league president's word to publish (the words themselves are approved: Q224 App D, 2026-12-24). Not open with `NFLLSITESCHEDULE` (pull request 40: the same two pages) |
| Dated need | published by Fri 2027-02-26, with the schedule |
| Pull request body, first line | `Refs nfyll/infra#26 — NFLLSITEGETAPP` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `5eb6eee`)

- [V] The site names the app only on its privacy and terms pages (`src/pages/privacy.astro:8`,
  `:14-18`; `src/pages/terms.astro:14`). No page links to a store, and the home page and the
  Schedule page say nothing of an app (`grep -rn -i "app store\|google play\|NF LAX" src`: those
  two pages only).
- [V, read 2026-12-24] The app is not in either store yet: Apple's public lookup for the app's
  identifier answers no result, and the Play page for it answers 404. Version 1.0 was sent to
  both stores on 2026-12-21 and neither has released it (the orchestrator's record).
- [V] The store listing's support address is this site's home page (nfyll/platform
  `docs/cards/20261215-mobile/STORE-LISTING.md:25`), so a person who taps "Support" in a store
  lands here, on a page that does not mention the app.
- [V] An address the site links to lives in one constant
  (`src/data/seasons/spring-2027-team-registration.ts:28`, `REGISTRATION_APP_URL`), and the words
  of the season's pages in that same file.
- [I] On an iPhone, Safari shows its own "Open" or "View" bar for a site's app when the page
  carries Apple's `apple-itunes-app` meta line; it needs no script and nothing from this site.

## What to build

1. **Two constants** beside `REGISTRATION_APP_URL`: the app's App Store address and its Google
   Play address, as the orchestrator gives them. No other place writes either address.
2. **Home page and Schedule page:** one short block: a heading, one sentence and two plain text
   links, one to each store. The same component on both pages. It sits under the schedule block
   of card `NFLLSITESCHEDULE` if that is merged, and above the archive if not.
3. **Schedule page only:** Apple's `apple-itunes-app` meta line with the app's Apple number, in
   the page's head (a slot or a prop of `src/layouts/Base.astro`). No other page gets it.
4. **Words (APPROVED 2026-12-24, the league president's answer Q224 App D: "Claude uses them as
   written (Recommended)"):** heading "Get the NF LAX app"; sentence "The game schedule on your
   phone, free, with no sign-in needed."; link labels "App Store" and "Google Play". Used word
   for word; any other word is new and goes to the president first.

## Scope — may touch

`src/pages/index.astro`, `src/pages/schedule.astro`, `src/layouts/Base.astro` (the head slot or
prop only), one new component, `src/data/seasons/spring-2027-team-registration.ts` (the two
constants and the four approved lines).

## Scope — must not touch

No store badge picture (each store's artwork has its own rules; plain links need none). No
script, tracking, cookie, QR code or third-party embed. No link to any other organisation's
app. The privacy and terms pages. No e-mail address.

## Checks

`pnpm build` and `pnpm typecheck` pass. The built `/` and `/schedule` each hold the two links
once, to the constants' addresses; only `/schedule` holds the meta line.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The
builder never merges; the orchestrator merges only on the league president's word, after both
store pages answer.

## Done looks like

A parent on the league's site reaches the app's store page in one tap, on either kind of phone.

## Left out on purpose

Links that open the app straight from a web link (the app has no such links set up, and the
schedule needs none). A page of its own for the app.
