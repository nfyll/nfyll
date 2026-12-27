# NFLLSITEPRIVACYDATE — the Privacy Policy's date says when it last changed, and cannot fall behind again

| | |
|---|---|
| Order | 9 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families deciding whether to give the league a cell number,** and the carrier's reviewer, who reads this page |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | PROPOSED, listed below |
| Waits on | nothing to build; **the league president's approval of the new date line** before publishing (the page is approved as written) |
| Dated need | before league texting starts |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEPRIVACYDATE` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The page says "Updated December 19, 2026." (`src/pages/privacy.astro:8`) and promises "If this page changes, the date at the top changes." (`:55`).
- [V] The "Text messages" section, on keeping cell numbers, was added the next day, 2026-12-20 (commit `5eb6eee`, pull request 39), and the date was not changed (`git show 5eb6eee -- src/pages/privacy.astro`).
- [V] Nothing checks the promise.

## What to build

1. The date line reads **PROPOSED** "Updated December 20, 2026." If the president approves other changes to this page first, use the date of the last one.
2. A test that keeps a fingerprint of the policy's text beside its date: when the text changes and the date does not, the test fails and says so. Use `NFLLSITETESTS`' set-up if it is merged; if not, one Node test file.

## Scope — may touch

`src/pages/privacy.astro` (the date in line 8), one test file.

## Scope — must not touch

Every other word of the page. `terms.astro`.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- The built page's text differs from `main`'s by the date only.
- Change one word of the policy in a throwaway copy: the test fails.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

The page keeps its own promise.

## Left out on purpose

What the policy covers (`NEEDS-OWNER.md`, question 3).
