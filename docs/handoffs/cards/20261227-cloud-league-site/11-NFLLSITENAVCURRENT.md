# NFLLSITENAVCURRENT — the menu tells a screen reader which page is open, and the phone menu closes when the keyboard leaves it

| | |
|---|---|
| Order | 11 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Visitors who use a screen reader or a keyboard** |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort medium |
| New words | PROPOSED, listed below |
| Waits on | `NFLLSITESKIPLINK` (card 10: the same lines); pull requests 50 and 51 merged; **the league president's approval of one PROPOSED word** before publishing |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITENAVCURRENT` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The open page is marked in the menu by a class only, that is by colour and weight (`src/layouts/Base.astro:351`, `:177`). No page has `aria-current` (counted: 0 on five pages).
- [V] The menu has no name (`:349`); the Schedule page has a second, named one (`schedule.astro:64`), so a list of the page's menus shows one without a name.
- [V] At 375 px: open the menu, press Tab past its last link. The menu stays open over the page while the focus is on a button behind it. Pull request 51 changes the Escape key only.
- [V] With scripts switched off the Menu button does nothing and the links stay hidden (`:203`).

## What to build

1. `aria-current="page"` on the link whose address **is** the open page. `/spring-2027` lights "Schedule" (`spring-2027.astro:18`): give it `aria-current="true"`, not `page`.
2. **PROPOSED** `aria-label="Main"` on the menu (read by screen readers only).
3. The phone menu closes when the focus leaves both the menu and its button.
4. Without scripts the links show, and the button does not.

## Scope — may touch

`src/layouts/Base.astro` (the menu and its script).

## Scope — must not touch

The links, their words and order. The footer.

## Checks

- `pnpm build` and `pnpm typecheck` pass; each built page of the menu has one `aria-current="page"`; the 404 page has none.
- By keyboard at 375 px: tabbing out closes the menu and the focus stays where it went.
- With scripts off at 375 px the six links are visible.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

A screen reader says "Clubs, current page"; the menu never covers what the keyboard is on.

## Left out on purpose

A new menu design. New entries (`NEEDS-OWNER.md`, question 2).
