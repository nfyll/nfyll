# NFLLSITEFOOTERLOGO — the USA Lacrosse logo is sent at the size it is shown, and two unused pictures are removed

| | |
|---|---|
| Order | 18 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Families on phone data:** the footer logo is on every page |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort low |
| New words | none |
| Waits on | nothing |
| Dated need | none |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITEFOOTERLOGO` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The footer loads `public/usa-lacrosse-logo-white-text.png`, 720 × 293 px and 54,851 bytes, to show it 150 px wide (`src/layouts/Base.astro:390`). It is the heaviest picture on every page but About. The About page loads a second one, 64,417 bytes, at 180 px (`about.astro:87`).
- [V] Tried: at 450 px wide (three times 150) the same PNGs are 27 KB and 33 KB; with a reduced palette about 10 KB and 11 KB.
- [V] Nothing uses `public/hero-map.png` (333,852 bytes, published with the site) or `src/assets/brand/nfyll-logo.jpg` (67,244 bytes): `git grep` finds only a README line.

## What to build

1. Replace both logo files, same names and same proportions: 450 px wide. Use the reduced palette only if the edges and the colours look the same at three times zoom.
2. Delete the two unused files.

## Scope — may touch

The four picture files.

## Scope — must not touch

The shown sizes, the clear space, the colours or the shape of the logo (`Base.astro:307-323` quotes the owner's guide). `hero-map.svg`, `logo.png`, `og-card.png`.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- Each logo is under 35 KB and has the same width-to-height ratio within one pixel.
- Pictures of the footer and the About section at three times zoom, before and after.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

A page costs about 28 to 44 KB less on a first visit.

## Left out on purpose

The link-preview card (`og-card.png`): only sharing services load it.
