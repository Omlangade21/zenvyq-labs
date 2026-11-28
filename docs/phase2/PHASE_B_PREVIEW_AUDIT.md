# Phase B: Vercel Preview audit

_Date: 2026-11-28 · Branch: `phase2/core-redesign` · Commit: `407fa6e` · Pushed with your approval_

**Status:** The preview is live and audited.
- 3 defects found. None has been fixed yet; each needs your approval to fix and re-push:
  - two are Phase B regressions;
  - one already exists on production.
- Nothing was merged or deployed to Production.
- Phase C has not started.

## 1. Deployment

| Item | Value |
|---|---|
| Push | Only `refs/heads/phase2/core-redesign` was pushed, as a new branch. All other remote refs are unchanged (`main` is still `a4c3f7f`, `phase2/foundations` is still `7e1d2c4`). |
| Deployment | id `8132080313`, environment **Preview**, `production_environment: false`, state **success** (16:12 UTC) |
| URL | https://zenvyq-labs-gvzna0dnn-omlangade21s-projects.vercel.app |
| Branch alias | `zenvyq-labs-git-phase2-core-redesign-omlangade21s-projects.vercel.app` |
| Access | Vercel Authentication (302 to SSO when signed out); every response carries `x-robots-tag: noindex` |
| Production | The latest Production deployment is still `a4c3f7f` (2026-10-31). Untouched. |
| Settings | No DNS, domain, Vercel setting or environment-variable change. No integrations or paid services. |

## 2. Results

### Pages (signed in, on the preview)

Pages checked: `/`, `/services`, `/projects`, `/projects/auraverify`, `/projects/macos-ai-assistant`, `/projects/bus-route-optimization`, `/about`, `/careers`, `/contact`, `/privacy`.

| Check | Result |
|---|---|
| Status, title, h1 | ✅ All 200, unique titles, exactly one `<h1>` |
| Canonical and `og:url` | ✅ www canonical; `og:url` matches the canonical |
| Social tags | ✅ `og:image` present, `twitter:card` = `summary_large_image` |
| JSON-LD | ✅ Parses on every page; breadcrumbs on inner pages; ItemList on /services; no FAQPage (FAQ copy not yet approved) |
| Draft labels | ✅ Shown on the homepage, /services and /about |
| Content rules | ✅ No Java, Spring Boot or Node.js text; no iframes |
| Sitemap | ✅ `application/xml`, 10 URLs, all www, Bus Route entry still present |
| Other routes | ✅ `robots.txt` 200; `/opengraph-image` returns `image/png`; unknown route returns 404 |

### Lighthouse 13.6.0

Lighthouse could not run against the preview. It is behind Vercel Authentication, and getting past that needs a protection-bypass setting, which I did not change. So these figures come from **the same commit (`407fa6e`) built and served locally** (`next start`). Hosting and network timing differ from Vercel.

Scores are Performance / Accessibility / Best Practices / SEO.

| Page | Mobile | Desktop |
|---|---|---|
| `/` | 100 / 100 / 100 / 100 ¹ | 100 / 100 / 100 / 100 |
| `/services` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/projects` | 100 / 100 / 100 / 100 | **90** / 100 / 100 / 100 (CLS 0.212, defect D2) |
| `/projects/auraverify` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/about` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/careers` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/contact` | 100 / 100 / 100 / **92** | 100 / 100 / 100 / **92** (defect D3) |
| `/privacy` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

¹ The first mobile run of `/` scored 76: one unattributed 1.2 s main-thread task gave TBT 1,190 ms. Three re-runs all scored 100 (TBT 0–10 ms, LCP 0.9 s), so I treated the first run as machine noise.

Typical LCP: 0.8–0.9 s on mobile, 0.2 s on desktop.

### Structured data

- **Schema.org Validator** (code input, using the JSON-LD the pages serve):
  - Homepage graph (ProfessionalService, Person, WebSite): **0 errors, 0 warnings**.
  - `/services` (BreadcrumbList, ItemList of five Service items): **0 errors, 0 warnings**.
  - `/projects/auraverify` (BreadcrumbList): **0 errors, 0 warnings**.
- **Google Rich Results Test** (code input): breadcrumbs on `/projects/auraverify` gave **1 valid item, eligible**.
  - ProfessionalService, Service and ItemList have no Google rich-result type.
  - FAQPage is not emitted until the FAQ copy is approved.
- URL mode could not be used in either validator, because neither can reach the protected preview.

### Responsive, navigation, showcase, form, themes (on the preview)

| Check | Result |
|---|---|
| Overflow, 10 pages × 320/375/768/1024/1440 | ✅ No page scrolls horizontally. Wide items sit inside intentional scrollers (project tabs, service chips, industries). ❌ One clipped element at 320 px: defect D1. |
| Mobile menu (375 px) | ✅ Opens with focus on "Home", lists all pages and the CTA, Escape closes it and returns focus to the button |
| Project showcase | ✅ AuraVerify and macOS tabs; Bus Route absent; ArrowRight moves focus and selection and switches the panel |
| Themes | ✅ Dark gives `rgb(16,24,40)` and light restores `rgb(244,247,252)`. Dark-mode contrast scan of the homepage (transitions off): 184 text elements, 0 below AA. |
| Contact form | ✅ `?service=consulting` preselects Consulting. An empty submit marks name, email and details invalid and moves focus to Name. ✅ **No request to Formspree** (blocked in-page as a safeguard; network log shows none). |

## 3. Defects found

| # | Severity | Where | What | Proposed fix |
|---|---|---|---|---|
| D1 | Medium, Phase B | Enquiry CTA on every page except /contact, 320 px only | The three contact cards are 334 px wide on a 320 px screen. Their right edge is clipped by about 30 px. The list grid has no `grid-cols-1` mobile track, so the implicit track takes the content's min-content width. My pre-push scan missed this. | Add `grid-cols-1` to `EnquiryCta.tsx` line 22. Extend the overflow scan to flag elements clipped by `overflow-hidden` ancestors. |
| D2 | Medium, Phase B | `/projects`, desktop, cold load | CLS 0.212 (production: 0.036). At 1350 px the new heading "Selected work, clearly labelled." wraps to 2 lines in the fallback font (147 px) and fits on 1 line in Hanken Grotesk (73 px). When the font loads, the project list jumps 73 px. | Add metric-matched fallback `@font-face` rules (`size-adjust` / `ascent-override`), and use `text-wrap: balance` on page heroes. Re-measure CLS on all pages. |
| D3 | Low, already on production | `/contact` | Reading `?service=` makes the page dynamic. Next 15.5 then streams its `<title>`, description and canonical into `<body>` (about byte 21,000) for browsers and Googlebot, and Lighthouse flags "no meta description". Production `/contact` does the same today. | Read the service parameter on the client (`useSearchParams` in the form, inside Suspense). The page becomes static again with metadata in `<head>`. |

## 4. Not tested or not possible

- **Lighthouse on the Vercel preview itself:** blocked by Vercel Authentication; the local build of the same commit was used instead.
- **Validators in URL mode:** same reason; code input was used.
- **A real form submission:** not done, as instructed. The success and error states were tested earlier against a stubbed endpoint.
- **Reduced motion on a real device:** the browser pane cannot emulate it. Please check on a device with Reduce Motion turned on.
- **Dark-mode contrast on the preview:** scanned on the homepage only. All pages were scanned on the local build before the push (2,038 elements, 0 failures).
- **Real phones and Safari:** checked with Chromium viewport emulation only.

## 5. `auraverify-pro` committed `.env` (read-only investigation)

**Method.** Metadata came from the GitHub API. A redacting classifier read the file in memory and printed only categories, never variable names or values. Nothing was cloned or modified.

**Repository.**
- Private, 0 forks, single branch `main`, 15 commits.
- `.env` (350 bytes) was added in one commit: `532ec9ad`, 2026-03-27, at the root.
- `.gitignore` exists but has no `.env` rule.

**Contents (classified):**

| Entry | Kind |
|---|---|
| 1 | Short `VITE_` value with no key pattern |
| 2 | `VITE_` secret-like name; the value is a **Supabase JWT with `role: anon`** (expires 2036-03-27) |
| 3 | `VITE_` Supabase project URL |

No `service_role` key, database password, or provider key (OpenAI, Google, AWS, Stripe, GitHub) was found.

**Assessment: low risk.**
- Vite compiles every `VITE_` variable into the public browser bundle, so anyone who loads the deployed app can already read these values.
- The Supabase anon key is meant to be public. Data safety depends entirely on **Row Level Security**.

**Advice:**
1. **Check RLS on every table** in that Supabase project (Dashboard → Table Editor or Authentication → Policies). Any table with RLS off can be read and written by anyone holding the anon key. This is the important action.
2. **Rotation is optional.** Do it only if RLS was ever off on sensitive tables.
   - Rotating the legacy JWT secret also invalidates the `service_role` key and logs everyone out.
   - The gentler route is Supabase's newer publishable/secret API keys, then disabling the legacy anon key.
3. **Hygiene** (when you choose, in that repo):
   - add `.env` and `.env.*` to `.gitignore`;
   - run `git rm --cached .env`;
   - commit a `.env.example` with names only.
4. **History rewrite is not recommended.** The values are public by design, and a rewrite (`git filter-repo`) would need a force-push. Reconsider only if a real secret is ever committed; in that case rotate first, then rewrite.

## 6. Cost

**US $0.** Lighthouse 13.6.0 ran via `npx` from the npm registry: it is cached in the npm cache, not installed globally.
