# NFLLSITECANONICAL — each page names its real address (no `.html`), the site lists its pages, and the tab icon is small

| | |
|---|---|
| Order | 2 of 4 |
| Repository | `nfyll/nfyll` (this one) |
| For | Families who search for the league under its new name, and anyone who shares a page's link |
| From | the end-to-end reading of 2026-12-24 |
| Builder | Opus 5.5 · high |
| Waits on | nothing (the only card of either set that changes `src/layouts/Base.astro`) |
| Dated need | none; the sooner the new name is read correctly by search engines the better |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITECANONICAL` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `5eb6eee`)

- [V] Every page tells search engines and link previews an address that is not the one people
  use. Live, 2026-12-24: `/about` carries
  `<link rel="canonical" href="https://northfloridalacrosse.com/about.html">` and the same in
  `og:url`; the home page carries `/index.html`. Cause: `astro.config.mjs` builds one file per
  page (`build.format: 'file'`), so `Astro.url.pathname` ends in `.html`
  (`src/layouts/Base.astro:40`, `og:url`; `:52`, canonical). The menu and every link use the
  short address (`/about`), and both answer `200`.
- [V] The site has no list of its pages: `/sitemap.xml` and `/sitemap-index.xml` answer `404`.
  `robots.txt` is only the host's managed block and names no sitemap.
- [V] The tab icon is the full logo: `Base.astro:50-51` point `rel="icon"` and
  `apple-touch-icon` at `/logo.png`, 500 × 421 px and 265,924 bytes, loaded by every first
  visit; `/favicon.ico`, which browsers ask for by themselves, answers `404`.

## What to build

1. **One address per page.** In `Base.astro`, work the page's address out once: the site's
   origin plus the path with a trailing `/index.html` turned into `/` and a trailing `.html`
   removed. Use it for both `canonical` and `og:url`. The origin comes from `Astro.site`
   (`astro.config.mjs`, `site`), not typed a second time.
2. **A sitemap with no new dependency:** one endpoint, `src/pages/sitemap.xml.ts`, that lists
   the public pages by those same short addresses (every page in `src/pages/` except `404`).
   The list is built from the pages' files, not typed by hand, so a new page appears by itself.
3. **A small icon:** `public/favicon.png` (48 × 48) and `public/apple-touch-icon.png`
   (180 × 180), both made from `public/logo.png` on a square, transparent or white ground; the
   two `<link>` lines point at them; `public/favicon.ico` (32 × 32) so the browser's own request
   is answered. `logo.png` itself stays (the pages show it).

## Scope — may touch

`src/layouts/Base.astro` (the three lines named above and the one address they share),
`src/pages/sitemap.xml.ts` (new), the three new icon files in `public/`.

## Scope — must not touch

`build.format` and `trailingSlash` in `astro.config.mjs` (changing them changes every address).
Any page's words. `og:image`. `robots.txt` (the host manages it). The fonts.

## Checks

- `pnpm build` and `pnpm typecheck` pass.
- In `dist/`: no file contains `.html"` inside a `canonical` or `og:url` line
  (`grep -l 'rel="canonical" href="[^"]*\.html"' dist/*.html` prints nothing); `index.html`'s
  canonical is `https://northfloridalacrosse.com/`.
- `dist/sitemap.xml` lists ten addresses (eleven pages less `404`), none ending in `.html`.
- The three icon files exist; each PNG is under 20 KB.

## Publishing

**A merge to `main` publishes the site to production.** The builder never merges; the
orchestrator merges on the league president's word.

## Done looks like

A search result or a shared link for the league opens the same address the menu uses, and the
tab shows the league's mark without loading a quarter-megabyte picture.

## Left out on purpose

Serving the fonts from the site itself (today they load from Google Fonts,
`Base.astro:53-56`): a separate choice. Search-console sign-up: an account step, not code.
