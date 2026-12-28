# NFLLSITELOCKEDBUILD — production is built from the same versions that were tested, and a fresh checkout installs

| | |
|---|---|
| Order | 6 of 21 |
| Repository | `nfyll/nfyll` (this one), the league's public site |
| For | **Everyone who relies on the site on a given morning, and every builder.** A publish can bring in tool versions nobody has tried |
| From | the reading of the public site of 2026-12-27 (`ORDER.md` beside this file) |
| Builder | one build session · effort high |
| New words | none |
| Waits on | `NFLLSITEPREVIEWDOCS` merged (pull request 54 holds its card: the same workflow file) |
| Dated need | before the run of merges that publishes the open site pull requests, if it can be |
| Pull request body, first line | `Refs nfyll/nfyll#1 — NFLLSITELOCKEDBUILD` |
| Rules | `ORDER.md` beside this file |

## What is true today (`main` at `56ea738`)

- [V] The repository locks its versions in `pnpm-lock.yaml`, but the host's build does not read it. The log of the last production publish (run 52144116263, 2026-12-27) says "Running 'npm install'...", "added 334 packages". `package.json` allows any Astro 6 (`^6.3.0`); the lock says 6.3.7 and the registry's newest 6 is 6.4.8 on the same day.
- [V] `pnpm install --frozen-lockfile` on a fresh checkout **exits 1** with the current pnpm (12.31.0): "Ignored build scripts: esbuild, sharp". No pnpm version is named in `package.json`, so each machine takes the newest. `pnpm build` still works afterwards, but any script that stops on an error stops there.
- [V] With a `pnpm-workspace.yaml` that allows those two scripts (`allowBuilds: esbuild: true, sharp: true`), the same command exits 0 (tried in a copy).
- [V] The workflow has no `concurrency` rule (`.github/workflows/deploy.yml`). [I] Two merges close together can finish out of order and leave the older site published.

## What to build

1. `package.json`: name the pnpm version (`packageManager`). Add `pnpm-workspace.yaml` with the two allowed scripts.
2. The workflow installs with `pnpm install --frozen-lockfile`, runs `pnpm typecheck` and `pnpm build`, then hands the finished `dist` to the publish action with its own build switched off (`skip_app_build: true`).
3. A `concurrency` group for `main`, so publishes run one at a time and in order; never cancel one that is running.

## Scope — may touch

`.github/workflows/deploy.yml`, `package.json`, `pnpm-workspace.yaml` (new), `pnpm-lock.yaml` only if naming the version changes it.

## Scope — must not touch

Any newer version of a dependency. Any Azure setting or secret. The "Close PR preview environment" job.

## Checks

- On a fresh checkout `pnpm install --frozen-lockfile` exits 0.
- This pull request's own run: the log shows the frozen install and no `npm install`; the preview shows the same eleven pages.
- `staticwebapp.config.json` (pull request 44), if merged, is still in what is sent.

## Publishing

**A merge to `main` publishes the site to production** (`.github/workflows/deploy.yml`). The builder never
merges; the orchestrator merges only on the league president's word.

## Done looks like

What was tested is what is published.

## Left out on purpose

Upgrading Astro. Making the check required on `main` (`NEEDS-OWNER.md`, question 9).
