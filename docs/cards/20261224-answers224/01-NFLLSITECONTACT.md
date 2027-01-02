# NFLLSITECONTACT — the public site gives one contact address, info@nfyll.org

| | |
|---|---|
| Order | 1 of 2 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families and Clubs writing to the league.** Today the site gives the board's address in six places, while the privacy page, the terms page, the app's footer and the store listing give `info@nfyll.org` |
| From | the end-to-end reading of 2026-12-24 (finding M4, question D3); the league president's answer Q224 D3, 2026-12-24: "info@nfyll.org everywhere (Recommended)" |
| Builder | Opus 5.5 · medium |
| Waits on | nothing to build. **Publishing is a production change: a merge to `main` publishes the site, so the orchestrator merges only on the president's word, at the step "merge `NFLLSITECONTACT`"** |
| Dated need | published before registration opens, Mon 2027-01-04 |
| Pull request body, first line | `Refs nfyll/infra#26 — NFLLSITECONTACT` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `5eb6eee`)

- [V] The board's address, `board@nfyll.org`, is in exactly six places of the built pages
  (`git grep -n "board@nfyll" -- src`):
  1. `src/layouts/Base.astro:65` — the page's structured data, `"email": "board@nfyll.org"`;
  2. `src/layouts/Base.astro:383` — the footer link on every page;
  3. `src/pages/about.astro:107` — "Email board@nfyll.org for any league inquiry. …";
  4. `src/pages/clubs.astro:22` — "If you don't know which club covers your area, email board@nfyll.org and we'll point you to the right one.";
  5. `src/pages/contact.astro:18` — the button under the heading "Email the board";
  6. `src/pages/sponsors.astro:58` — "Interested? Email board@nfyll.org — …", a `mailto:` with the subject `Sponsorship%20inquiry`.
- [V] `src/pages/privacy.astro:55` and `src/pages/terms.astro:16` already give `info@nfyll.org`.
- [V] The app's contact address is `info@nfyll.org` (nfyll/platform `apps/app/src/copy.ts:44`,
  `LEAGUE_CONTACT`, approved 2026-12-19).
- [V] `README.md:21` names `board@nfyll.org` for the contact page; `NFLLSITEREADME`
  (`docs/cards/20261224-e2e/`, pull request 42) rewrites that file, so this card leaves it.
- [I] The board's mailbox keeps working; mail already sent to it still arrives (the answer's
  option said so; no mail setting changes).

## What to build

1. **One constant**, `LEAGUE_CONTACT = "info@nfyll.org"`, in one small data file
   (`src/data/contact.ts`), so the address is typed once.
2. **The six places above** use it: the address shown and the `mailto:` target become
   `info@nfyll.org`. **One heading changes, and no other character of any sentence**: the
   contact page's card heading "Email the board" reads "Email the league" (the president's
   answer Q227, 2026-12-24: "Change to "Email the league" (Recommended)"); the sponsors link
   keeps its subject.
3. **No other address changes.** The two officers' own addresses on the About page
   (`src/pages/about.astro:99`, `:104`) stay (Q227: "Leave the two officers' addresses
   (Recommended)").

## Scope — may touch

`src/layouts/Base.astro` (lines 65 and 383 only), `src/pages/about.astro` (line 107 only),
`src/pages/clubs.astro` (line 22 only), `src/pages/contact.astro` (lines 16 and 18 only),
`src/pages/sponsors.astro` (line 58 only), `src/data/contact.ts` (new).

## Scope — must not touch

Any other word of any page. `privacy.astro` and `terms.astro` (approved and already right).
`README.md` (`NFLLSITEREADME`). Any mailbox, forward or mail record. No form.

## Checks

`pnpm build` and `pnpm typecheck` pass. `grep -rn "board@nfyll" dist` prints nothing;
`grep -c "info@nfyll.org"` finds the address on every built page's footer. Each changed page's
text, with tags removed and the address taken out (and "Email the board" read as "Email the
league"), is byte for byte what it was.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The
builder never merges; the orchestrator merges on the president's word.

## Done looks like

Every page of the league's site, the app and the store listing give one address,
`info@nfyll.org`.

## Left out on purpose

Any other word of the contact page (a word change: the president's). The officers' own
addresses (Q227). Turning off the board's mailbox.
