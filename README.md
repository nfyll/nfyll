# North Florida Lacrosse League — public website

The league's public site, **https://northfloridalacrosse.com**. The old name `nfyll.org`
(and `www.nfyll.org`) forwards to it.

An [Astro](https://astro.build) static site: plain pages, no server code. It holds no form,
sets no cookie and asks for no account.

## Pages (`src/pages/`)

| Address | File | What it is |
|---|---|---|
| `/` | `index.astro` | Home |
| `/about` | `about.astro` | How the league works; the board; how to reach the league |
| `/clubs` | `clubs.astro` | The member Clubs |
| `/schedule` | `schedule.astro` | Games: the Spring 2026 archive until this season's schedule is published |
| `/spring-2027` | `spring-2027.astro` | The Spring 2027 season: dates and divisions |
| `/team-registration-2027` | `team-registration-2027.astro` | How a Club registers its teams for Spring 2027 |
| `/sponsors` | `sponsors.astro` | Sponsoring the league |
| `/contact` | `contact.astro` | The league's e-mail address (a mail link; no form) |
| `/privacy` | `privacy.astro` | Privacy policy |
| `/terms` | `terms.astro` | Terms of service, including the texting terms |
| (any wrong address) | `404.astro` | Page not found |

Shared header, footer and styles: `src/layouts/Base.astro`. Components: `src/components/`.

## Where the league's working systems are

The league's own registration platform (repository `nfyll/platform`) is the system of record.
This site only links to it:

- **Team registration, rosters and payment:** https://register.northfloridalacrosse.com/
  (Club leaders sign in there). The address is one constant, `REGISTRATION_APP_URL`, in
  `src/data/seasons/spring-2027-team-registration.ts`.
- **The game schedule and the "Get league texts" sign-up** are pages of that same site, open
  to anyone with no sign-in.

The Spring 2027 season's facts (dates, divisions, fees) are kept in `src/data/seasons/`, copied
from the platform's own records.

## The Spring 2026 archive

The Schedule page shows last season from a bundled archive in
`src/data/leagueops/spring-2026/`, read by `src/lib/leagueops.ts`. Nothing is fetched from
anywhere when the site is built or viewed. `docs/leagueops-api-contract.md` records an earlier
design for a live connection; it is superseded by the league's own platform.

## Build and check

```
pnpm install
pnpm dev         # local preview
pnpm build       # builds dist/
pnpm typecheck   # astro check
```

## Publishing

`.github/workflows/deploy.yml` builds the site and uploads it to Azure Static Web Apps.

- **A merge to `main` publishes the site to production.** Merges happen only on the league
  president's word.
- A pull request gets its own preview address (the workflow posts it on the pull request);
  closing the pull request removes the preview.

The host itself is described in the league's infrastructure repository (`nfyll/infra`).

## Who does what

Changes arrive as pull requests. New words a visitor reads are proposed to the league president
and published only once approved. Names of children, parents, coaches or any person do not go
in this repository: it is public.
