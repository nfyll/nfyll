# Build order — public-site cards from the league president's answers of 2026-12-24 (Q224, league part)

Written 2026-12-24 from `main` at `5eb6eee`. **Documents only.** Adds to pull requests 40
(`docs/cards/20261224/`), 41 (`docs/cards/20261224-phoneapp/`) and 42
(`docs/cards/20261224-e2e/`) and repeats none of them.

Builder: **Opus 5.5 · medium.**

**A league production change is never automatic.** A merge to `main` publishes this site to
production, so every card here is merged only on the president's word, at the step its card names.

## The cards

| # | Card | Answer (word for word) | Waits on |
|---|---|---|---|
| 1 | [`NFLLSITECONTACT`](01-NFLLSITECONTACT.md) | Q224 D3: "info@nfyll.org everywhere (Recommended)" | nothing to build; published on the president's word |
| 2 | [`NFLLSITETEXTSENTRY`](02-NFLLSITETEXTSENTRY.md) | Q224 D4: "After carrier approval (Recommended)" | the carrier's approval; `NFLLSITETEXTSLINK`; the words shown to the president |

Card 1 touches `Base.astro`, `about.astro`, `clubs.astro`, `contact.astro`, `sponsors.astro`;
`NFLLSITECANONICAL` (pull request 42) also edits `Base.astro`: whichever merges second rebases.
Card 2 touches `schedule.astro` with `NFLLSITESCHEDULE` and `NFLLSITEGETAPP`: one at a time.

**Other answers that land on cards already open here:** Q224 App D, "Claude uses them as
written (Recommended)", makes `NFLLSITEGETAPP` (pull request 41) ready with its words approved:
heading "Get the NF LAX app"; line "The game schedule on your phone, free, with no sign-in
needed."; links "App Store" and "Google Play". Q224 D4 leaves `NFLLSITETEXTSLINK` (pull
request 42) as written and ready.

## Rules for every card

1. One card, one pull request, not a draft; the body's first line is the one the card gives.
   Never write close, closes, closed, fix, fixes, fixed, resolve, resolves or resolved before
   an issue number.
2. No names of children, parents, coaches or any person, in any file or pull request.
3. The builder calls no outside service, switches no setting and merges nothing.
4. No new words a person reads. Neither card adds one.
5. Every claim is marked VERIFIED (run or read, and where) or INFERRED.
