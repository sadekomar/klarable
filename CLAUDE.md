# CLAUDE.md: klarable

Klarable sells operations software to construction, contracting and trading
companies, in Egypt first and then the Gulf. Founders: Omar Sadek (product and
engineering) and Mohammed Shoukry (customers). Products are named by what they
do under the Klarable brand: Klarable Field (daily site reports) first, then a
CRM and a technical-office app.

## Layout

Turborepo with pnpm. Every app runs Next.js 16.4 on React 19; keep `next` on
the same version across apps.

| Path | What | Dev port |
| --- | --- | --- |
| `apps/website` | klarable.com marketing site (static) | 3000 |
| `packages/eslint-config` | shared ESLint flat configs | |
| `packages/typescript-config` | shared tsconfig presets | |

Planned: `apps/field` (3100), `apps/crm` (3200), `apps/office` (3300), one
multi-tenant Postgres per product behind `packages/database-*`.

Commands from the root: `pnpm dev`, `pnpm build`, `pnpm lint`,
`pnpm check-types`, `pnpm test`. One app: `pnpm --filter website dev`.

## Starting code: don't copy it in yet

Klarable's first products grow out of apps built for Alunaut and Argonaut.
Their code may only be imported once the written code transfer to Klarable is
signed. Until then, don't copy code, schemas, seed data or assets from those
repos. When it is signed, import from a clean snapshot: no git history, no
production data, uploads, contacts, `.env` files or keys, and no Alunaut or
Argonaut names or logos.

## Customers' data

Klarable is multi-tenant from day one. Every query is scoped to a tenant. No
customer's data, including Alunaut's and Argonaut's, goes into the repo,
fixtures, screenshots or logs. Seed data is invented.

## Working with several agents at once

- One task, one branch, one PR. Branch from `main`; never push to `main`.
- Parallel sessions work in separate git worktrees (`.claude/worktrees/`, ignored).
- Two dev servers on one app: give the second its own dist dir,
  `NEXT_DIST_DIR=.next-<name> pnpm --filter website dev -- --port 3010`.
- Claim shared files (root configs, `packages/*`) in the PR title, and keep
  changes there small, so parallel PRs don't conflict.
- Before opening a PR: `pnpm lint && pnpm check-types && pnpm build` pass.
- Omar merges. Sessions never merge their own PRs.

## Commits and PRs

Conventional Commit subjects (`feat(website): ...`). No `Co-Authored-By`
trailers and no "Generated with" lines; keep only the `Claude-Session:` link.
PR bodies follow the home repo's template (Omar writes "From Omar"; the
session writes "Summary (AI)" and "For agents"). Any PR that changes what
someone sees gets before/after screenshots.
