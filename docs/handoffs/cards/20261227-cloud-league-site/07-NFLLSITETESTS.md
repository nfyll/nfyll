# NFLLSITETESTS — the site's first tests: links work, each page is whole, and the wording the law prescribes is on every page

| | |
|---|---|
| Order | 7 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families who tap a link, and the league's standing as a charity.** Nothing checks either today |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | none |
| Waits on | nothing. Not open with another card that edits `package.json` (`NFLLSITELOCKEDBUILD`; `NFLLSITEOPENNOTICE` if it adds a test script) |
| Dated need | before the open site pull requests are merged, if it can be |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITETESTS` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The repository has no test at all, and `pnpm lint` only prints "lint: stub" (`package.json`).
- [V] The footer's solicitation statement carries the comment "Wording is prescribed by statute — do not paraphrase, do not sentence-case" (`src/layouts/Base.astro:396-407`). Nothing would notice if it changed.
- [V] Today all internal links and anchors of the eleven built pages resolve (checked by script, 2026-12-27), so the test starts green on that.

## What to build

A `test` script with Node's own runner (`node --test`), no new dependency, reading the built `dist/`:

- every internal link and `#anchor` on every page leads to a page and an `id` that exist;
- every page has one title, and each title is used once;
- every page has exactly one `h1` (the 404 page joins once pull request 51 is merged: list it as a named exception until then);
- every page's footer holds the solicitation statement, compared character for character with a copy in the test, and the registration number;
- no game in `src/data/leagueops/spring-2026/canonical.ts` has a field outside the `Game` type of `src/lib/leagueops.ts:49-61`, so no score can be carried in (Node 22 reads that file directly).

## Scope — may touch

`tests/` (new), `package.json` (the `test` script).

## Scope — must not touch

Every page. The workflow (`NFLLSITELOCKEDBUILD`; once both are merged, one line there runs the tests).

## Checks

- `pnpm build && pnpm test` passes on `main`.
- Prove each test bites: break one link, one anchor and one word of the statement in a throwaway copy, and quote the three failures in the pull request.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

A dead link or a changed legal line fails before it is published.

## Left out on purpose

Visual tests. Following outside links.
