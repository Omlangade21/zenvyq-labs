# Phase A: Foundations handover report

_Date: 2026-11-28 · Branch: `phase2/foundations` (worktree `~/Projects/zenvyq-labs-phase2`) · Base: `origin/main` `a4c3f7f` (= production) · Preview commit: `7e1d2c4`_

**Status:** Phase A complete. One item, the Vercel environment-variable audit, is pending your 2FA setup. Phase B has not started.

## 1. Completed

**Repository & production safety**
- Inspected every worktree, branch, uncommitted change, patch file and deployment record (details: [repository-and-deployment.md](repository-and-deployment.md)).
- **Confirmed production:** Vercel deploys `main`; the live commit is `a4c3f7f` (v3 multi-page site). Only the local `main` ref was stale.
- **Verified backup** at `~/Backups/zenvyq-labs/2026-11-28-pre-phase2/`: all-refs Git bundle, uncommitted diffs, worktree archives, patch files, deployment records, checksums. A restore was test-cloned and the diffs re-applied cleanly.
- Phase 2 work is in a **new worktree and branch**. No existing branch, worktree, patch or uncommitted file was touched.

**Dependencies**
- Next 15.5 + React 18.3.1 is a supported combination. No React upgrade is needed.
- Next **15.5.28 → 15.5.29** (patch release; fixes 3 moderate advisories) is in its own commit. `npm audit`: 0 vulnerabilities.
- Added (exact versions): `zod` 4.6.7, `server-only` 0.0.1; dev: `vitest` 4.1.12, `eslint` 9.39.5, `eslint-config-next` 15.5.29, `@eslint/eslintrc` 3.3.7. No major-version changes; React and Tailwind are unchanged.

**Design foundations** ([design-system.md](design-system.md))
- Token system on the approved palette: light by default, Midnight Navy `.ink` sections, brand gradient utilities, and radius, shadow and motion tokens.
- Every text/background colour pair meets WCAG AA, and tests enforce it.
- Fixed a live bug: `rounded-ui` was used but never defined.
- The site no longer follows the OS dark-mode setting. Dark is now opt-in.
- Open Graph image rebuilt on the brand palette.

**Shared components & navigation**
- New components: `Section`, `ActionButton`, `Button` sizes, and `StatusBadge` with the four approved maturity labels.
- Mobile menu: focus moves into it, Tab is trapped, Escape closes it and restores focus, it closes on resize, `aria-current` is correct, and touch targets are 44px.
- The skip link now moves focus to `<main>`.

**Environment & safety rails** ([environment.md](environment.md))
- Server env is Zod-validated and protected by the `server-only` guard.
- Feature flags double as **kill switches**: a flag alone cannot enable a half-configured integration.
- `.env.example` lists every variable name, with no values.
- Zenvyq Media channel resolved: `UChoDQl4nQWf-rkYMSRdvTIA`.

**Testing foundation:** `npm run check` (typecheck, lint and unit tests) and `npm run smoke` (HTTP smoke test).

**Database architecture proposal:** [database-architecture.md](database-architecture.md). **Nothing created.**

**Preview deployment** (pushed with your approval)
- Only `phase2/foundations` was pushed. `main` and production were not modified.

## 2. Test results

### Local

| Check | Result |
|---|---|
| `tsc --noEmit` | ✅ pass |
| `eslint .` | ✅ 0 errors, 0 warnings (2 pre-existing warnings fixed) |
| `vitest run` | ✅ 41/41 (the contrast test also fails as expected on a deliberately weak colour) |
| `next build` | ✅ 18 pages; shared JS 103 kB (unchanged) |
| `npm run smoke` on local prod build | ✅ 9 pages, robots, sitemap, 404 |
| Manual keyboard test (375px + desktop) | ✅ menu focus, Tab wrap, Escape, skip link |
| `npm audit` | ✅ 0 vulnerabilities |

### Vercel Preview

- **Deployment:** id `8128235966`, environment **Preview**, `production_environment: false`, state **success**.
- **URL:** https://zenvyq-labs-l91cpfxj2-omlangade21s-projects.vercel.app
- **Branch alias:** `zenvyq-labs-git-phase2-foundations-omlangade21s-projects.vercel.app`.
- **Access:** protected by Vercel Authentication, and served with `x-robots-tag: noindex`.

| Check (signed in) | Result |
|---|---|
| `/`, `/services`, `/projects`, `/projects/auraverify`, `/projects/macos-ai-assistant`, `/about`, `/careers`, `/contact`, `/privacy` | ✅ all 200, unique titles, canonical present, one `<h1>`, skip link |
| `robots.txt`, `sitemap.xml` (`application/xml`), `/opengraph-image` (`image/png`) | ✅ 200 |
| Unknown route | ✅ 404 |
| Default theme | ✅ light (`#F4F7FC` body background and `theme-color`) |
| Client JS secret scan (15 chunks, 607 kB) | ✅ no API keys, tokens or service-role keys, and no secret variable names. The only external URLs are the public Formspree endpoint and the WhatsApp link. |
| Production untouched | ✅ latest Production deployment is still `a4c3f7f` (2026-10-31) |

## 3. Pending: environment-variable audit

The Vercel → Settings → Environment Variables page is behind a Vercel 2FA setup prompt. As you instructed, the prompt was not bypassed, the Vercel CLI was not installed, and no setting was viewed or changed.

**Status: PENDING** until you finish the 2FA setup. The audit will then be read-only and cover:

- variable names and which environments each applies to;
- that no secret uses a `NEXT_PUBLIC_` name;
- that Preview and Production are scoped separately.

No values will be viewed or recorded.

What is already confirmed:
- No secrets exist in the repository.
- No secret material appears in the shipped client JS (table above).
- Phase A requires **no** new environment variables: every new feature is off by default.

## 4. Outstanding issues

1. **SEO (pre-existing, production):** canonical URLs and the sitemap use `https://zenvyqlabs.com`, which 308-redirects to `www`. **Fixed locally** (§5.1); it reaches the preview with the next approved push, and production only after an approved merge.
2. **Content not yet updated:** the site still describes 4 services and makes the old AuraVerify Java/Spring claims. These are Phase B/C work.
3. `Section` and `StatusBadge` aren't used by pages yet (Phases B/C).
4. Lighthouse has not been run yet; it is planned for Phase G.
5. Local tests need Node ≥ 20 (Vitest 4). Vercel builds are unaffected.
6. **Vercel account 2FA** is not set up yet. This is your action. It is recommended because this account controls the live site.

## 5. Decisions (received 2026-11-28)

| # | Decision | Action taken |
|---|---|---|
| 1 | Primary host is **https://www.zenvyqlabs.com** | Done locally (not pushed). `canonicalSiteUrl()` in `src/config/site.ts` rewrites the bare domain to www even if `NEXT_PUBLIC_SITE_URL` still holds it. `.env.example`, the contact page and tests are updated. Verified by a build run with `NEXT_PUBLIC_SITE_URL=https://zenvyqlabs.com`: sitemap, robots, canonical and `og:url` all use www. Tests: 43/43. No DNS or Vercel change. |
| 2 | Keep optional dark mode; light stays the default; ink sections stay | No change needed; matches Phase A |
| 3 | Vercel plan | You will confirm separately |
| 4 | Keep `UChoDQl4nQWf-rkYMSRdvTIA` as the proposed channel ID; integration not activated | No change; the integration stays off |
| 5 | Update local `main` | Done. `main` was not checked out in any worktree and had no commits missing from `origin/main`. Fast-forwarded `7f13c7b → a4c3f7f` (`git fetch origin main:main`, which refuses anything that isn't a fast-forward). Nothing discarded. |
| 6 | 2FA | You will handle it; the env audit stays **PENDING** (§3) |

Not pushed, on your instruction: the www change and these doc updates are uncommitted local changes in the `phase2/foundations` worktree. The preview at `7e1d2c4` is unchanged.

## 6. Cost

**US $0.** No accounts, services or paid plans were created or connected.

## 7. Next phase (not started)

**Phase B: core website redesign.** The plan is in [PHASE_B_PLAN.md](PHASE_B_PLAN.md). It starts only after your explicit approval.
