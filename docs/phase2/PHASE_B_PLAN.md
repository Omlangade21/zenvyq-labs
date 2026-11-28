# Phase B: Core website redesign — implementation plan

_Status: **Approved and implemented.** Prepared 2026-11-28 on `phase2/foundations` (Phase A, preview `7e1d2c4`); approved with 11 conditions and built on `phase2/core-redesign` (see `PHASE_B_REPORT.md`, `PHASE_B_PREVIEW_AUDIT.md`). Draft copy finalised in the release commit; production release is tracked in `PHASE_B_PREVIEW_AUDIT.md` §8. The plan text below is kept as approved, not rewritten after the fact._

## 0. Scope

**In scope** (brief, Part 13):

- Homepage.
- Navigation.
- Services.
- About.
- Contact.
- Careers.
- Footer.
- Responsive experience.
- Shared design system, applied to every page.

**Out of scope** (later phases), and how Phase B handles each:

| Item | Phase | In Phase B |
|---|---|---|
| Verified project showcase, AuraVerify facts from source, BuddyOS merge | C | Homepage gets the showcase *component*, fed by the existing project data with one correction (§3.5) |
| YouTube sync, `/media` pages, video embeds | D | Homepage gets a **static** Media section that links to the channel. No API calls, no data fetched (§3.7) |
| `/api/leads`, Supabase, Turnstile, email notification | E | The contact form keeps today's Formspree submission unchanged; only the design changes |
| Chatbot, WhatsApp alerts | E/F | Not touched |
| Vercel Analytics | later | Not added |
| Lighthouse 90+ sign-off | G | Measured and reported in B, not gated (§6) |

**Unchanged in Phase B:**

- URLs: every existing route and anchor keeps working.
- Dependencies: no new runtime dependencies are planned. Framer Motion is already installed and is enough.
- Environment variables, Vercel settings, DNS and production.

## 1. Delivery & safety

1. **Branch:** I'll create `phase2/core-redesign` from `phase2/foundations` in the same worktree. Phase A stays intact as its own branch.
2. **Commits:** small, one per area (data → components → pages → SEO → tests).
3. **Push:** none until you approve. A push would create a new **Preview** only. No merge to `main`, no production deploy.
4. **Check gate:** before any preview, `npm run check`, `next build` and `npm run smoke` must all pass.
5. **Stop point:** at the end of B I stop with a report and preview, as the brief requires.

## 2. Shared components

| Component | File | Status | Notes |
|---|---|---|---|
| `Section` | `src/components/Section.tsx` | exists (A) | Used by every page section from now on (tones default, band, ink) |
| `StatusBadge` | `src/components/StatusBadge.tsx` | exists (A) | Used by the homepage project showcase |
| `Button` / `ActionButton` | `src/components/Button.tsx` | exists (A) | Unchanged |
| `Navbar` | `src/components/Navbar.tsx` | redesign | See §3.1 |
| `Footer` | `src/components/Footer.tsx` | redesign | See §3.9 |
| `HeroWorkflow` | `src/components/home/HeroWorkflow.tsx` | **new** | Website → Automation → AI workflow diagram (see §3.2) |
| `ProblemGrid` | `src/components/home/ProblemGrid.tsx` | **new** | Six problems, each linked to the matching service |
| `ServiceCard` | `src/components/ServiceCard.tsx` | **new** | Shared by Home and Services. Restrained hover, whole card is the link, visible focus |
| `ProjectShowcase` | `src/components/home/ProjectShowcase.tsx` | **new** | Tabbed showcase (accessible tabs with arrow-key support); visuals labelled "Illustrative" |
| `ProcessSteps` | `src/components/ProcessSteps.tsx` | **new** (replaces inline markup) | Five steps; used on Home and About |
| `MediaFeature` | `src/components/home/MediaFeature.tsx` | **new** | Static, on an ink section. Channel link and subscribe link only |
| `Faq` | `src/components/Faq.tsx` | **new** | Native `<details>`/`<summary>`; works without JS; content shared with the FAQ JSON-LD |
| `EnquiryCta` | `src/components/EnquiryCta.tsx` | replaces `CtaBand` | Final call to action: email, enquiry form and WhatsApp |
| `FounderCard` + `PhotoPlaceholder` | `src/components/about/FounderCard.tsx` | **new** | Monogram "OL" on the brand gradient, fixed aspect ratio (no layout shift). Takes an optional `photo` prop for later |
| `Breadcrumbs` | `src/components/Breadcrumbs.tsx` | **new** | Visible trail plus `BreadcrumbList` JSON-LD |
| `JsonLd` | `src/components/JsonLd.tsx` | **new** | Server component, escaped JSON. Emits structured data only |
| `Industries` | `src/components/Industries.tsx` | move | Moves from Home to the Services page ("Where this applies") |
| `HeroVisual` | `src/components/visuals.tsx` | remove | Replaced by `HeroWorkflow`. `ProjectVisual` is kept |
| `ui.tsx` (`SectionHead`, `PageHero`) | — | restyle | Restyled with the Phase A tokens; existing callers stay compatible |

## 3. Pages & content

Copy marked **[DRAFT — needs approval]** is new wording. Everything else reuses current, already-published text or verified facts.

### 3.1 Navigation (all pages)

- **Links:** Services · Projects · About · Careers · Contact (unchanged; Media is added in Phase D).
- **"Start a project" button** on desktop (→ `/contact`). The theme toggle stays.
- **Scroll behaviour:** the header is transparent over the hero and gets a solid background and hairline border after scrolling. A small client script uses `IntersectionObserver`, not a scroll listener.
- **Mobile menu:** keeps every Phase A accessibility behaviour (focus trap, Escape, `aria-current`, 44px targets) and adds the CTA at the bottom.

### 3.2 Homepage `/` (brief, Part 3.1 order)

1. **Navigation.**
2. **Hero** (Ice Blue tint, subtle grid texture)
   - Eyebrow: "Websites · AI · Automation · Custom software"
   - H1: **"Build Better. Automate Smarter."** (approved tagline; still the single h1)
   - Supporting text **[DRAFT]**: "Zenvyq Labs designs modern websites, adds practical AI and automates the repetitive work that slows a business down, so you can serve customers faster with less manual effort."
   - Buttons: **Start a project** (→ `/contact`) · **See how we help** (→ `#services`)
   - Visual: `HeroWorkflow`.
     - Content: three linked nodes — *Website enquiry → Automated follow-up → AI-assisted reply* — with a signal that travels along the path.
     - Built with SVG and Framer Motion, about 1.5 kB of markup, no canvas, no 3D.
     - It sits below the fold on mobile, so it doesn't affect the largest-contentful-paint (LCP) text.
     - With `prefers-reduced-motion`, a static diagram is shown instead.
3. **Problems we solve** **[DRAFT]**. Six cards, each with "→ related service":
   - "Your website looks dated or doesn't bring enquiries" → Websites
   - "Your team re-types the same data between tools" → Automation
   - "Routine follow-ups and reminders depend on someone remembering" → Automation
   - "You don't have the in-house skills to go digital" → Consulting
   - "You suspect AI could help but don't know where to start" → AI
   - "Spreadsheets no longer fit how the business runs" → Custom software
4. **Services:** five `ServiceCard`s (§3.3 content). Each has a short line, three example use cases, and links to "Learn more" (`/services#id`) and "Enquire" (`/contact?service=id`).
5. **Project showcase** (ink section): `ProjectShowcase` tabs plus `StatusBadge`, with the content limits in §3.5. "All projects →" links to `/projects`.
6. **How we work:** `ProcessSteps`, five steps (Discover → Plan → Build → Refine → Deliver). No durations are promised.
7. **Zenvyq Media** (§3.7).
8. **FAQ** (§3.8).
9. **Final enquiry CTA:** `EnquiryCta`, showing `hello@zenvyqlabs.com`, the enquiry form button and WhatsApp.
10. **Footer.**

**Moved off the homepage:**

- Highlights strip: absorbed into the Hero and Services sections.
- "Why Zenvyq Labs" reasons: move to About.
- Industries: move to Services.
- Tech stack: moves to About.
- About/Careers teaser cards: replaced by links in the footer and the CTA.

All of this content stays on the site.

### 3.3 Services `/services`

- **Five services**, in the brief's order. Existing anchor ids are kept so current links don't break; one id is new.

| # | Title (brief) | id | Change |
|---|---|---|---|
| 01 | Modern Website Development | `websites` | Renamed from "Website Development" |
| 02 | AI Solutions | `ai` | Renamed from "AI Solutions & Integrations"; integrations are covered in the copy |
| 03 | Business Automation | `automation` | Copy kept |
| 04 | Custom Software Development | `software` | Tech list restricted to verified technologies (see below) |
| 05 | Technology Consulting & Custom Solutions | `consulting` | **New [DRAFT]** |

- **Data model** (`src/data/content.ts` `Service`):
  - Adds `useCases: string[]` and `enquire: string[]`, so every service covers the brief's four points: what it does, the problem it solves, use cases, and what you can enquire about.
  - Keeps `problems` and `deliverables`.
  - Drops the per-service "tech" chips from the cards. They are kept only where verified.
- **Draft copy for service 05** **[DRAFT]**:
  - Summary: "Independent technical advice before you build or buy. We help you choose a sensible approach, scope it, and build anything off-the-shelf tools can't cover."
  - Use cases:
    - Choosing between a website builder and a custom build
    - Reviewing an existing site or system and prioritising fixes
    - Scoping an AI or automation idea before committing budget
    - One-off tools that don't fit any other category
  - Enquire about: a technical review, a scoping session, or a written recommendation.
- **Tech lists:**
  - Remove Java and Spring Boot. They appeared only because of the AuraVerify claim, which is now known to be wrong.
  - Keep Next.js, React, TypeScript, Tailwind CSS, Python, Flask, Swift/SwiftUI, Gemini and Apple Vision, which are evidenced by this site, AuraVerify (Flask) and BuddyOS.
  - Node.js stays only if you confirm it.
- **Page layout:**
  - Hero.
  - Sticky chip navigation for the five services.
  - One section per service, alternating default and band backgrounds.
  - "Where this applies" (the Industries content, moved from Home, with its "not a list of past clients" disclaimer kept).
  - The "Start from the problem you have" ink section, now with five entries.
- **SEO:** the metadata description is updated to name all five services. `Service` JSON-LD for each, nested under `ProfessionalService`.

### 3.4 About `/about`

- **Hero** **[DRAFT]**: "A founder-led studio for practical technology."
- **Founder section:**
  - `FounderCard` with the monogram placeholder. No photo is sourced or generated; a real photo can be dropped in later through the `photo` prop.
  - Name, title, and the verified facts already published: CS graduate from Amity University, Noida, and Full Stack Web Developer Intern at Maincrafts Technology.
  - Links to your portfolio and GitHub.
- **First-person founder story and "Why Zenvyq Labs exists"**: these need **your words** (decision 1).
  - I'll leave clearly marked slots with a short draft built only from facts already on the site, for you to replace or approve.
  - Nothing about clients, milestones, revenue or team size.
- **How we work:** the six principles (moved from Home) and `ProcessSteps`.
- **Tools we build with:** the stack, minus Java and Spring Boot (as in §3.3).
- **SEO:** `Person` (founder) nested in `Organization` JSON-LD, and breadcrumbs.

### 3.5 Homepage project showcase: content limits (until Phase C)

- **AuraVerify:**
  - Remove the Java/Spring Boot claims everywhere: summary, "built" list, tech chips, and the `/projects/auraverify` page.
  - Describe it as a Flask project.
  - No new facts are added until the Phase C source review.
  - Status badge: none, until Phase C assigns one from evidence.
- **Multimodal macOS AI Assistant (BuddyOS):**
  - Status **In Development** via `StatusBadge`.
  - The rename and merge into "BuddyOS" happens in Phase C.
- **Bus Route Optimization:** left out of the homepage showcase, because it stays "pending until sources are supplied". Its existing page and sitemap entry are left alone until Phase C (decision 3).
- **Visuals:** every visual stays labelled "Illustrative interface, not a screenshot".

### 3.6 Contact `/contact`

- **Layout:**
  - Two columns: the form on the left; email (`hello@zenvyqlabs.com`), WhatsApp and "What happens next" on the right.
  - "What happens next" **[DRAFT]**: "We read every enquiry and reply by email. If it's a fit, we suggest a short call to scope it." No response-time promise.
- **Form:**
  - Behaviour unchanged (Formspree; success is shown only when the endpoint returns OK).
  - Service options become the five services plus "Not sure yet".
  - `?service=<id>` preselects the matching option. This already works for the existing ids; `consulting` is added.
- **Budget field:** not added until you supply the INR/USD brackets (brief, Part 15).
- **Accessibility:**
  - Errors are announced via `aria-live`.
  - Each invalid field gets `aria-invalid` and `aria-describedby`.
  - 44px touch targets.
- **Website line** shows `www.zenvyqlabs.com` (already changed).

### 3.7 Zenvyq Media section (homepage, static)

- An ink section containing:
  - The title "Zenvyq Media".
  - **[DRAFT]** "Short videos on websites, AI and automation for business owners."
  - "Watch on YouTube" and "Subscribe" links to the verified channel URLs in `site.media`.
- **No embeds, thumbnails, API calls or channel-ID usage** in Phase B. Phase D replaces this with synced videos.
- **Alternative:** leave the section out until Phase D (decision 4).

### 3.8 FAQ (homepage) **[DRAFT — every answer needs your approval]**

Answers are limited to what is already true. Anything I can't verify is phrased as "we'll confirm when scoping".

1. *What does Zenvyq Labs do?* Modern websites, AI solutions, business automation, custom software, and technology consulting.
2. *Who do you work with?* Small and growing businesses, startups, consultants and personal brands.
3. *How much does a project cost?* It depends on scope. We agree the scope and price in writing before work starts. (No figures until the brackets are approved.)
4. *How long does a project take?* It depends on scope. We'll give an estimate after the discovery conversation. (No fixed timelines, per the brief.)
5. *Do I need to know what technology I want?* No. Start from the problem, and we'll recommend the simplest option that fits.
6. *How do I start?* Send an enquiry, or email hello@zenvyqlabs.com.

`FAQPage` JSON-LD is emitted only if you approve the answers and they appear on the page word for word.

### 3.9 Careers `/careers`

- Redesigned to the new system. Content and safeguards are kept:
  - The "Before you apply" panel stays.
  - Every role keeps the status `previous` and the badge "Previous role · not confirmed open".
  - The register-interest mailto links stay.
- **Hero copy:** unchanged.
- **Digital Content & Marketing Intern:** stays listed as a *previous* role, since it isn't advertised as open. Removing it is your call (decision 5).
- **Test:** a new unit test fails if any role has status `open`. That gate remains until you approve a vacancy.

### 3.10 Footer (all pages)

- **Columns:**
  - Brand: logo, description, tagline.
  - Company: nav links + Privacy.
  - Services: all five.
  - Contact: email, `www.zenvyqlabs.com`, WhatsApp.
  - Elsewhere: GitHub (founder), portfolio, **Zenvyq Media on YouTube** (verified URL).
- **Not included:** company LinkedIn, until a verified URL is supplied (brief, Part 15).
- **Bottom row:** copyright with the current year, and a Privacy link.

### 3.11 Site-wide SEO (Phase B portion)

- **Root layout JSON-LD:** `Organization` + `ProfessionalService` (name, url = www, email, founder, `sameAs` = GitHub, YouTube) and `WebSite`. No address, ratings or reviews.
- **Breadcrumbs:** `BreadcrumbList` on every page except Home.
- **Metadata:** updated titles and descriptions for the five services. Canonicals and sitemap already use www.

## 4. Files

- **New:**
  - `src/components/{ServiceCard,ProcessSteps,Faq,EnquiryCta,Breadcrumbs,JsonLd}.tsx`
  - `src/components/home/{HeroWorkflow,ProblemGrid,ProjectShowcase,MediaFeature}.tsx`
  - `src/components/about/FounderCard.tsx`
  - `src/data/{faq,problems,founder}.ts`
  - `src/lib/structured-data.ts`
  - `tests/{content,structured-data}.test.ts`
- **Modified:**
  - `src/app/{page,layout}.tsx`
  - `src/app/{services,about,contact,careers}/page.tsx`
  - `src/app/projects/page.tsx` and `src/app/projects/[slug]/page.tsx` (AuraVerify claim removal only)
  - `src/components/{Navbar,Footer,ui,visuals,LeadForm}.tsx`
  - `src/data/{content,forms}.ts`
  - `src/app/globals.css` (only if a token is missing)
  - `scripts/smoke.mjs` (new assertions)
  - `docs/phase2/PHASE_B_REPORT.md`
- **Removed:** `src/components/CtaBand.tsx` (replaced by `EnquiryCta`) and `HeroVisual`.

## 5. Acceptance criteria

### Content and honesty

- [ ] **AC-1:** Exactly five services appear on Home, Services, the Footer and the contact dropdown, with the brief's titles and order. No social media marketing service.
- [ ] **AC-2:** Each service shows what it does, the problems it solves, at least three use cases, and what to enquire about.
- [ ] **AC-3:** No "Java" or "Spring" anywhere in rendered HTML. A test greps the build output.
- [ ] **AC-4:** No invented clients, testimonials, figures, team size, timelines or prices. Every **[DRAFT]** string is either approved by you or kept off the page.
- [ ] **AC-5:** The founder image area shows the placeholder. No external or generated photo is used.
- [ ] **AC-6:** No careers role is marked open. A test enforces it.
- [ ] **AC-7:** Projects shown on the homepage use only the four approved maturity labels, or no label.

### Structure and SEO

- [ ] **AC-8:** The homepage contains the ten brief sections in order, each with a labelled landmark or heading.
- [ ] **AC-9:** Every route has a unique title and description, exactly one h1, a logical h2/h3 order, and a www canonical.
- [ ] **AC-10:** JSON-LD parses, uses only true facts, uses the www url, and passes the Schema.org validator.
- [ ] **AC-11:** All old URLs and anchors still resolve (`/services#websites|ai|automation|software`, and the `?service=` values).

### Accessibility

- [ ] **AC-12:** Full keyboard path on 375px and desktop covering the skip link, nav, menu, project tabs (arrow keys), FAQ, form and footer. Focus is always visible.
- [ ] **AC-13:** All text meets WCAG AA (the Phase A token tests plus a spot-check of new combinations). Touch targets are at least 44px.
- [ ] **AC-14:** With `prefers-reduced-motion`, nothing moves; the hero shows a static diagram.
- [ ] **AC-15:** Form errors are announced, and fields expose `aria-invalid`/`aria-describedby`.

### Design

- [ ] **AC-16:** Light by default. Ink (navy) sections stay navy in both themes. The optional dark mode works on every new component.
- [ ] **AC-17:** No horizontal scroll from 320px to 1440px. No layout shift from the hero visual or founder placeholder (CLS ≤ 0.05 on the preview).
- [ ] **AC-18:** Gradients only on the hero accent, the founder placeholder and the primary CTA, following the usage rules in `design-system.md`.

### Performance and functionality

- [ ] **AC-19:** The homepage first-load JS grows by no more than about 15 kB over the Phase A baseline (shared JS: 103 kB).
- [ ] **AC-20:** Lighthouse mobile on the preview is measured and reported for every category. Target 90+; any score below 90 is explained, not hidden.
- [ ] **AC-21:** The contact form still submits to Formspree, and success is shown only on OK. Tested against the preview with your approval of one test submission. Otherwise, verified locally with a mocked endpoint.

### Quality gate

- [ ] **AC-22:** `npm run check`, `next build` and `npm run smoke` all pass. The smoke test is extended to check five services, the FAQ, no Java/Spring, and the JSON-LD.
- [ ] **AC-23:** Production, `main`, Vercel settings and env variables are untouched. The preview is pushed only after you approve.

## 6. Risks

- **Draft copy:** the founder story, consulting service, FAQ and section copy are the main schedule risk. They can't go live without your approval.
- **Lighthouse on the preview:** the SSO wall doesn't affect Lighthouse run from a signed-in browser, but scores on preview infrastructure can differ slightly from production.
- **Homepage length:** ten sections is long. Mitigations: tight section rhythm, sticky nav CTA, and anchor links in the hero.

## 7. Decisions needed before implementation

1. **Founder story:** will you write the first-person story and the "why Zenvyq Labs exists" text, or should I draft from existing facts for you to edit?
2. **Draft copy:** approve the drafts for the consulting service, problems, hero support line and FAQ, or send edits.
3. **Bus Route Optimization:** hide only from the homepage in B (recommended), or also remove its page and sitemap entry now?
4. **Media section in B:** a static channel link (recommended), or leave it out until Phase D?
5. **Careers:** keep the previous Digital Content & Marketing Intern role listed?
6. **Node.js** in the tech lists: keep or remove?
7. **Approve Phase B** itself.
