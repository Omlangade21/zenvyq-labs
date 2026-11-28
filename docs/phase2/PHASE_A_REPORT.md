# Phase A: Foundations implementation report

_Date: 2026-11-28 · Branch: `phase2/foundations` (worktree `~/Projects/zenvyq-labs-phase2`) · Base: `origin/main` `a4c3f7f` (= production)_

## 1. Completed

**Repository & production safety**
- Inspected every worktree, branch, uncommitted change, patch file and deployment record (details: [repository-and-deployment.md](repository-and-deployment.md)).
- **Confirmed production:** Vercel deploys `main`; the live commit is `a4c3f7f` (v3 multi-page site, PR #2). The Phase 1 "production vs redesign branch" discrepancy is resolved. Only the local `main` ref was stale.
- **Verified backup** at `~/Backups/zenvyq-labs/2026-11-28-pre-phase2/`: all-refs Git bundle, uncommitted diffs, full worktree archives, patch files, deployment records, checksums. A restore was test-cloned and the diffs re-applied cleanly.
- Phase 2 work is in a **new worktree and branch**. No existing branch, worktree, patch or uncommitted file was touched.

**Dependencies**
- Next 15.5 + React 18.3.1 is a **supported** combination (Next's peer range includes `^18.2.0`). No React 19 upgrade is needed.
- Next **15.5.28 → 15.5.29** (patch, fixes 3 moderate advisories) in its own commit. `npm audit`: 0 vulnerabilities.
- Added (exact versions): `zod` 4.6.7, `server-only` 0.0.1; dev: `vitest` 4.1.12, `eslint` 9.39.5, `eslint-config-next` 15.5.29, `@eslint/eslintrc` 3.3.7.

**Design foundations** ([design-system.md](design-system.md))
- New token system on the approved palette: light-first default, Midnight Navy `.ink` sections, brand gradient utilities with usage rules, radius/shadow/motion tokens.
- **Every text pair meets WCAG AA**, enforced by tests.
- Fixed a live bug: `rounded-ui` was used but never defined.
- OS-driven dark mode removed. Dark is now an opt-in preference, and a previously saved choice is respected.
- Open Graph image rebuilt on the brand palette.

**Shared components & navigation**
- `Section` (tones + landmark labelling), `ActionButton`, `Button` sizes, `StatusBadge` + the four approved maturity labels.
- Mobile menu: focus moves in, Tab is trapped, Escape closes and restores focus, the menu closes on resize, `aria-current` is correct, 44px touch target, direct email link.
- Skip link now moves focus to `<main>`.

**Environment & safety rails** ([environment.md](environment.md))
- Zod-validated server env, `server-only` guard, feature flags that double as **kill switches** (a flag alone cannot enable a half-configured integration).
- `.env.example` documents every Phase D/E variable by name.
- Zenvyq Media channel resolved and cross-verified: `UChoDQl4nQWf-rkYMSRdvTIA`.

**Testing foundation**
- `npm run check` = typecheck + ESLint (new flat config) + Vitest.
- `npm run smoke` = dependency-free HTTP smoke test against any running build.

**Database architecture proposal** ([database-architecture.md](database-architecture.md)): schema, RLS model, sync design, retention and cost questions. **Nothing created.**

## 2. Not done / incomplete

- No page layouts were redesigned. That's Phase B; existing pages simply pick up the new tokens.
- No preview deployment yet: the branch is **not pushed** (see decisions).
- Lighthouse not run. It's planned for Phase G, and Phase A changes no page structure.
- `StatusBadge` and `Section` exist but aren't used by pages yet (Phases B/C).

## 3. Files created

`src/design/tokens.ts`, `src/components/Section.tsx`, `src/components/StatusBadge.tsx`, `src/data/status.ts`, `src/lib/env/schema.ts`, `src/lib/env/server.ts`, `eslint.config.mjs`, `vitest.config.mts`, `scripts/smoke.mjs`, `tests/{tokens,env,secrets,routes}.test.ts`, `tests/stubs/empty.ts`, `docs/phase2/*.md`

## 4. Files modified

`package.json`, `package-lock.json`, `.env.example`, `.gitignore`, `README.md`, `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/opengraph-image.tsx`, `src/config/site.ts`, `src/components/{Navbar,ThemeSelector,Button,visuals}.tsx`

## 5. Dependencies

See section 1. No major-version change; React and Tailwind unchanged.

## 6. Environment variables required now

None. All new variables are optional and every feature defaults to off. Full list in [environment.md](environment.md).

## 7. Database migrations

None applied. Draft SQL is in the proposal, awaiting approval.

## 8. Security

Secret-prefix guard, client-import guard, value-free validation errors, kill switches, RLS-with-no-policies design. No secrets exist in the repo or were created.

## 9. Cost implications

**US $0 so far.** No accounts or services were created or connected. Open question: the Vercel plan (Hobby is non-commercial and limits cron to once per day).

## 10. Build & test results

| Check | Result |
|---|---|
| `tsc --noEmit` | ✅ pass |
| `eslint .` | ✅ 0 errors, 0 warnings (2 pre-existing warnings fixed) |
| `vitest run` | ✅ 41/41 (contrast test also confirmed to fail on a deliberately weak colour) |
| `next build` | ✅ 18 pages; shared JS 103 kB (unchanged) |
| `npm run smoke` on local prod build | ✅ 9 pages (200, unique titles, canonical, one h1, skip link, lang), robots, sitemap, 404 |
| Manual keyboard test (375px + desktop) | ✅ menu focus-in, Tab wrap, Escape → toggle, skip link → main |
| `npm audit` | ✅ 0 vulnerabilities |

## 11. Known issues

- **Pre-existing SEO issue (production):** canonical URLs and sitemap use `https://zenvyqlabs.com`, which 308-redirects to `www.zenvyqlabs.com`. Search engines see canonicals pointing at redirects. Fix = choose one primary host (decision below).
- Existing copy still describes 4 services and the old AuraVerify Java/Spring claims. These are Phase B/C content items and haven't been changed yet.
- Node: Vitest 4 needs Node ≥ 20 for local tests (site `engines` still says ≥ 18.17; Vercel builds are unaffected).

## 12. Preview deployment

Not yet created. Pushing `phase2/foundations` to GitHub would make Vercel build a **Preview** deployment (production deploys only from `main`). Waiting on your go-ahead.

## 13. Decisions required

1. **Push `phase2/foundations` to GitHub** to get a Vercel preview URL?
2. **Primary host:** `www.zenvyqlabs.com` (matches today's redirect; recommended) or the bare domain? I'd then set the canonical default in code. No Vercel or DNS change.
3. **Dark mode:** keep the optional dark preference, or remove it so the site is light-only with navy feature sections (less to maintain and QA)?
4. **Vercel plan:** which plan is the project on? (This affects cron frequency and commercial-use terms.)
5. **Channel:** confirm `UChoDQl4nQWf-rkYMSRdvTIA` is your Zenvyq Media channel.
6. **Local `main`:** OK to fast-forward the local `main` ref to `origin/main`? It's non-destructive, and no other branch is touched. Optional.

## 14. Recommended next phase

**Phase B: core website redesign** (homepage structure from the brief, five services, About with founder placeholder, Contact, Careers, footer), built on these tokens and components.
