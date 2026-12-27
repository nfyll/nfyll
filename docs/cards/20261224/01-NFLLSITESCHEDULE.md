# NFLLSITESCHEDULE — the public site leads families to the league's own Spring 2027 game schedule

| | |
|---|---|
| Order | 1 of 1 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **The schedule, due Fri 2027-02-26, and the first games, Sat 2027-03-06.** Families who open the site's Schedule page must reach this season's games |
| From | nfyll/nfyll#1 (season-aware schedule pages), as it stands now that the league runs its own schedule; nfyll/platform card `NFLLSITEPAGES` (`docs/cards/20261215/06-NFLLSITEPAGES.md` there), task 2, "a link to the game schedule" |
| Builder | Opus 5.5 · high |
| Waits on | the league's schedule address answering (nfyll/platform `docs/cards/20261213-domain/HAND-STEPS.md`, step **L1**, `schedule.northfloridalacrosse.com`), checked by the orchestrator. The builder may build before that; the pull request says the address is not yet checked |
| Dated need | merged and published by Fri 2027-02-26 |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITESCHEDULE` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `5eb6eee`)

- [V] The site's Schedule page and the home page read the league's schedule only from a bundled
  archive of Spring 2026 (`src/lib/leagueops.ts:1-22`, "v1 (current): reads from a BUNDLED ARCHIVE
  of Spring 2026 schedule data"; `src/pages/schedule.astro:1-20`; `src/pages/index.astro`). The
  live data source it waited for (nfyll/nfyll#1, "Implementation gating") was never published.
- [V] The league now runs its own schedule: the public game schedule of the league's registration
  platform, with no sign-in, at `schedule.northfloridalacrosse.com` once hand step L1 is done
  (nfyll/platform `docs/DOMAIN-MOVE.md:17`, `:75`; `docs/decisions/NFLLPUBLICPAGE.md`).
- [V] So from the season's first games, the site's Schedule page will still show "ARCHIVE" and
  the Spring 2026 games (`schedule.astro:48-60`, `getActiveSeasons` reads the archive's seasons
  only, `src/lib/leagueops.ts:69-71`), and the home page's "Browse the 2026 Archive →" or "This
  weekend's games →" leads there too (`index.astro:52-66`).
- [V] Spring 2027's dates are announced on the site (`src/data/seasons/spring-2027.ts:22-25`,
  `draft: false`, opening day 2027-03-06).

## What to build

1. **Schedule page:** above everything else, one short block that leads to the league's game
   schedule for Spring 2027: a heading and one link to the schedule address. The address comes
   from **one constant** beside `REGISTRATION_APP_URL` (`src/data/seasons/spring-2027-team-registration.ts:28`),
   as that file does for the registration address. The Spring 2026 archive stays below it,
   headed as the archive it is.
2. **Home page:** the schedule button ("This weekend's games →" / "Browse the 2026 Archive →")
   points to the same address from the first game week, and to `/schedule` before it; the
   registration button is unchanged.
3. **Words:** at most a heading, one sentence and one link label, each marked PROPOSED in the
   pull request's description with the date. Nothing is published until the league president
   has approved them.
4. Remove nothing else. `src/lib/leagueops.ts` and the archive stay (the 2026 archive is still
   shown).

## Scope — may touch

`src/pages/schedule.astro`, `src/pages/index.astro`, `src/data/seasons/spring-2027-team-registration.ts`
(the one constant), and a component if the block is shared.

## Scope — must not touch

No form, tracking script, cookie or third-party embed. No copy of the schedule's data into this
site (the league's platform is the one source). No other page. No e-mail address other than one
`@nfyll.org` already on the site. No store badge.

## Checks

`pnpm build` and `pnpm typecheck` (`astro build`, `astro check`; `package.json`) pass.
The built `/schedule` and `/` contain the link once each, to the constant's address.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`, on push to
`main`). So the builder never merges, and the orchestrator merges only on the league president's
word, after the schedule address answers. The pull request's own preview build is not production.

## Done looks like

From the first game week, a parent who taps Schedule on the league's site reaches this season's
games in one tap.

## Left out on purpose

Season-aware pages driven by an outside league tool, standings, and anything else of
nfyll/nfyll#1's first design: the league plays no standings (`src/lib/leagueops.ts:4-6`) and its
schedule lives on its own platform now.
