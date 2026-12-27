# NFLLSITETERMSMAIL — the address on the texting terms can be tapped

| | |
|---|---|
| Order | 21 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **A person who wants help with, or an end to, league texts** |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort low |
| New words | none |
| Waits on | pull request 46 merged (the same file) |
| Dated need | before league texting starts |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITETERMSMAIL` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] "Reply HELP for help, or e-mail info@nfyll.org." is plain text (`src/pages/terms.astro:16`). The same address on the privacy page is a link (`src/pages/privacy.astro:55`).

## What to build

1. Make the address in that sentence a `mailto:` link. No word is added, removed or changed. If `src/data/contact.ts` (pull request 48) is merged, take the address from it.

## Scope — may touch

`src/pages/terms.astro` (that sentence).

## Scope — must not touch

Every other sentence of the page.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- The page's text, tags removed, is byte for byte `main`'s; `dist/terms.html` holds the link once.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

One tap opens a message to the league.

## Left out on purpose

A telephone number.
