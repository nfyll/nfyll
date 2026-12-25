# NFLLSITETEXTSENTRY — a "Get league texts" link on the Spring 2027 page and the Schedule page, once the carrier approves league texting

| | |
|---|---|
| Order | 2 of 2 |
| Repository | `nfyll/nfyll` (this one) |
| For | **League texting**: families, coaches and Club leaders who want schedule changes and safety notices by text |
| From | the end-to-end reading of 2026-12-24 (question D4); the league president's answer Q224 D4, 2026-12-24: "After carrier approval (Recommended)" |
| Builder | Opus 5.5 · medium |
| Waits on | **the carrier's approval of the league's texting registration**, recorded by the orchestrator; **`NFLLSITETEXTSLINK` merged** (`docs/cards/20261224-e2e/03-NFLLSITETEXTSLINK.md`, pull request 42: it makes the form's address constant this card reuses); **the words shown to the president first** (the answer's option said the words are shown to the president first). Not open with `NFLLSITESCHEDULE` or `NFLLSITEGETAPP` (pull requests 40 and 41: the same Schedule page) |
| Dated need | none; the day after the carrier approves |
| Pull request body, first line | `Refs nfyll/platform#145 — NFLLSITETEXTSENTRY` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `5eb6eee`)

- [V] No page of the site links to the "Get league texts" form (the reading of 2026-12-24
  followed every link). The form is live, with no sign-in, at
  `https://register.northfloridalacrosse.com/#/texts`; it collects the choice and sends nothing.
- [V] The carrier's registration of league texting is pending (the reading of 2026-12-24); no
  text is sent.
- [V] "Get league texts" is the form's own title, approved on 2026-12-24 (Q224 D5;
  nfyll/platform `apps/app/src/copy.ts:1280`, `TEXTS.TITLE`), and the words the terms page
  already uses (`src/pages/terms.astro:14`).

## What to build (only after the three waits above)

1. On `src/pages/spring-2027.astro` and `src/pages/schedule.astro`: **one plain link whose text
   is "Get league texts"**, to the form's address constant of `NFLLSITETEXTSLINK`. The same
   small component on both pages.
2. **No other word.** If the president, when shown it, wants a sentence beside the link, the
   sentence is his, word for word, and goes in the same component; the builder writes none.
3. The pull request's description lists the link text and where it sits, as **shown to the
   president on (date)**, with his answer quoted.

## Scope — may touch

`src/pages/spring-2027.astro`, `src/pages/schedule.astro`, one new component.

## Scope — must not touch

The menu, the footer, the privacy and terms pages. The form (it stays on the registration
site). No script, cookie or tracking.

## Checks

`pnpm build` and `pnpm typecheck` pass. The built `/spring-2027` and `/schedule` each hold the
link once, to the constant's address. No other page changes.

## Publishing

**A merge to `main` publishes the site to production.** The builder never merges; the
orchestrator merges only on the president's word, after the carrier's approval is recorded,
at the step "merge `NFLLSITETEXTSENTRY`".

## Done looks like

Once texts can be sent, a family reading the season's page or the schedule reaches the sign-up
form in one tap.

## Left out on purpose

A link before the carrier approves (the president's answer). A menu entry. A form on this site.
