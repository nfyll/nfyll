# NFLLSITEPREVIEWDOCS — a pull request that changes only documents no longer takes one of the site's preview places

| | |
|---|---|
| Order | 2 of 2 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Every site change waiting to be checked before opening.** Three site pull requests fail today because the preview places are all taken, three of them by cards-only pull requests |
| From | the Fable triage of 2026-12-27: runs 52133859875, 52133806879 and 52133770238 (pull requests 50, 51, 53) failed with "This Static Web App already has the maximum number of staging environments" |
| Builder | Opus 5.5 · medium |
| Migration | none |
| Second reader | no |
| Waits on | nothing |
| Dated need | as soon as it can merge; it unblocks pull requests 50, 51 and 53 |
| Pull request body, first line | `Refs nfyll/infra#26 — NFLLSITEPREVIEWDOCS` |
| Rules for every card | `ORDER.md` beside this file |

## What is true today (`main` at `32560f2`)

- [V] The site's workflow (`.github/workflows/`, "Deploy to Azure Static Web Apps") runs its
  "Build + Deploy" job on every pull request event that is not `closed`, and a second job removes the
  preview when a pull request closes.
- [V] 2026-12-27: thirteen pull requests are open; the runs for pull requests 50, 51 and 53 failed with
  Azure's message that the app already has the maximum number of preview environments (read from the
  failed log of run 52133859875).
- [V] Pull requests 41, 42 and 43 change only files under `docs/cards/` and each holds a preview of a
  site that is identical to `main`.

## What to build

1. **Skip the preview when nothing the site is built from changed.** In the pull-request path of the
   workflow, a first step lists the files the pull request changes (by the API, not by a checkout
   depth trick). When every one is under `docs/` or is a `*.md` file at any depth, the deploy step is
   skipped and the job still ends in success with the line "documents only: no preview made". A push to
   `main` always deploys, as today.
2. **The closed-pull-request job** still runs for every pull request, so a preview made before this
   change is removed when its pull request closes.
3. **Do not use `paths-ignore` on the trigger** if the job is a required check: a skipped workflow would
   leave the check waiting for ever. Read the repository's required checks by REST and say what you
   found.
4. **`README.md` or the workflow's header comment:** two sentences on the rule and on the limit it
   works around.

## Scope — may touch

`.github/workflows/` (the one site workflow), `README.md` (two sentences).

## Scope — must not touch

The production deploy on `main`. Any Azure setting; raising the limit is a paid plan and not asked. Deleting anyone's preview by hand.

## Checks

`actionlint` if the runner has it (say whether it ran); the workflow's own run on this pull request is the proof: this card's pull request changes a workflow file, so it makes a preview as before; say so.

## Done looks like

A cards-only pull request shows a green check and takes no preview place; pull requests 50, 51 and 53 pass once places are free.

## Left out on purpose

Freeing the places taken today (the orchestrator merges or closes pull requests 41, 42 and 43, which removes theirs).
