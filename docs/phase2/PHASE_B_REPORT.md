# Phase B: Core website redesign: handover report

_Date: 2026-11-28 · Branch: `phase2/core-redesign` (from `phase2/foundations` `7e1d2c4`) · Worktree: `~/Projects/zenvyq-labs-phase2`_

**Status: Phase B is complete locally and awaiting your review.**
- **Nothing has been pushed.** The Vercel preview is still Phase A (`7e1d2c4`).
- Production, `main`, Vercel settings, environment variables and DNS were not touched.
- **All new copy is marked as a draft** and fails the release gate until you approve it (§4).

## 1. Preview

| | |
|---|---|
| **Local preview (now)** | **http://localhost:3107**: a production build (`next build` + `next start`) of the branch tip, on your Mac. It is open in the app's browser pane. |
| Vercel preview | Not updated. Updating it means pushing `phase2/core-redesign`, which needs your explicit approval. After that push, Vercel builds a protected, noindex preview URL, as it did in Phase A. |

To run the local preview again later:

```bash
cd ~/Projects/zenvyq-labs-phase2 && npm run build && npx next start -p 3107
```

## 2. Commits (local only, oldest first)

| Commit | What |
|---|---|
| `adf73c2` | www is the canonical host (decision 1 from Phase A) |
| `84aab45` | Phase A decisions recorded and the Phase B plan added |
| `6a868af` | Content: five services, draft register, FAQ, founder copy. **Note:** the deletion of the unused `CtaBand.tsx` landed in this commit by accident, not in the components commit. |
| `b6cae36` | Shared components and structured-data helpers |
| `b97811a` | Homepage, navigation CTA, footer |
| `b566d0e` | Services, About, Contact, Careers; breadcrumbs on inner pages |
| `43eafb3` | Tests: content rules, structured data, release gate; extended smoke checks |
| `c1d042c` | **Fix found in testing:** the hero overflowed at 320–375px. Every split grid now has a `minmax(0,1fr)` mobile track. |
| `adf4903` | **Fix found in testing:** per-page `og:url`, `og:title` and Twitter tags. This was a pre-existing production issue: every page reported the homepage. |
| `0c7be0e` | **Fix found in testing:** 44px touch targets for the header, footer, breadcrumbs, chips and project navigation |

## 3. What changed

**Homepage**, in the brief's order:
1. **Hero:** split layout with an "example workflow" diagram (Website → Automation → AI), labelled as illustrative.
2. **Problems:** editorial quote list on a tinted band. Each problem links to its service.
3. **Five services:** bento grid; the first two are large.
4. **Project showcase:** navy section with keyboard tabs. Shows AuraVerify and the macOS assistant ("In development"). **Bus Route is hidden from the homepage only.**
5. **Process:** five-step horizontal track.
6. **Zenvyq Media:** inset navy panel with channel and subscribe links. **No API, no embeds, no syncing.**
7. **FAQ:** two-column accordion.
8. **Enquiry CTA:** full-width navy band (every page except /contact).
9. **Footer.**

Each section has its own composition. Motion is limited to the hero diagram's single pulse and short fade-ins. Both stop under reduced motion.

**Other pages:**
- **Services:** sticky jump chips. Each service has four lists: problems, use cases, deliverables, what to enquire about. Also an industries tab set, a "start from the problem" navy section, and an `ItemList` of services in JSON-LD.
- **About:** monogram founder card (**placeholder only; no photo sourced or generated**), first-person story, "Why Zenvyq Labs exists" in navy, principles, process, and the technology list. **Node.js, Java and Spring are removed** (§7).
- **Contact:** the form now has accessible validation: an error summary, per-field messages, `aria-invalid` and `aria-describedby`, and focus moves to the first error. `?service=` preselection works for all five services.
- **Careers:** the Digital Content & Marketing Intern role, and every other role, is labelled **"Previous role · not currently open"**, followed by "No roles are currently open."
- **Site-wide:**
  - breadcrumbs, with `BreadcrumbList` JSON-LD, on inner pages;
  - an organisation, founder and website JSON-LD graph;
  - www canonicals, sitemap and `og:url`;
  - the navigation CTA reads "Start a project".

## 4. Draft copy for your review

Nothing below counts as approved.
- **On the page:** every block shows an amber "Draft copy · pending review" pill.
- **In code:** each block is registered in `src/data/drafts.ts`.
- **Release gate:** `npm run release-check` fails while any block is unapproved. It currently fails with 10 pending, as intended.
- **FAQ structured data:** `FAQPage` JSON-LD is emitted only once `faq` is approved.

To approve a block, tell me which ones; I set `approved: true` for each. To change one, send the new wording.

### 4.1 `heroSupport`: homepage hero supporting line
> Zenvyq Labs designs modern websites, adds practical AI and automates the repetitive work that slows a business down, so you can serve customers faster with less manual effort.

(Headline unchanged: "Build Better. Automate Smarter.")

### 4.2 `problems`: homepage "Problems we solve"
Heading: **Sound familiar?**
Intro: *Most projects start with a frustration rather than a technology. If one of these sounds like your business, there's a practical fix.*

| Problem | Links to |
|---|---|
| "Our website looks dated and doesn't bring in enquiries." | Modern Website Development |
| "We re-type the same information into three different tools." | Business Automation |
| "Follow-ups only happen when someone remembers." | Business Automation |
| "We know we should be more digital, but we don't have the skills in-house." | Technology Consulting & Custom Solutions |
| "AI could probably help us. We just don't know where to start." | AI Solutions |
| "Our spreadsheets no longer fit how the business runs." | Custom Software Development |

### 4.3 `serviceDetails`: services (homepage section and /services)
Homepage section heading: **Five ways we help you move forward.**
Intro: *Each service is scoped around a specific business problem. Use one on its own, or combine them.*

**Modern Website Development**
- **What it is:** Websites that explain what your business does, build credibility and make it easy to get in touch.
- **Problems:** Visitors leave without enquiring · The site looks outdated or isn't mobile-friendly · It's unclear what the business actually does · Pages load slowly
- **Use cases:** A first website for a new business or service · Rebuilding an outdated site so it works properly on phones · A focused landing page for one offer, with an enquiry form
- **Deliverables:** Responsive website · Page and message structure · Enquiry and contact flow · SEO basics and metadata · Deployment and handover
- **Enquire about:** A new website · Redesigning or rebuilding an existing site · A landing page or enquiry flow
- **Tech:** Next.js, React, TypeScript, Tailwind CSS

**AI Solutions**
- **What it is:** AI used where it genuinely helps, such as answering questions, reading documents, understanding images or assisting routine decisions.
- **Problems:** Staff answering the same questions repeatedly · Information locked inside documents · Slow first response to enquiries · Manual review of text and images
- **Use cases:** An assistant that answers common questions from your own information · Pulling key details out of documents, forms or images · Drafting replies or summaries for a person to check before sending
- **Deliverables:** A scoped use case · Model or API integration · A usable interface or chat widget · Fallbacks for when the AI is unsure · Documentation
- **Enquire about:** Whether AI suits a specific task · A chatbot or assistant for your website or team · Adding AI to a tool you already use
- **Tech:** Python, Gemini, Apple Vision & OCR

**Business Automation**
- **What it is:** Connecting the tools and workflows a business already uses so routine steps happen on their own.
- **Problems:** Leads going cold from slow follow-up · Copying data between tools · Missed reminders and notifications · Reports compiled manually every week
- **Use cases:** Acknowledging every new enquiry straight away · Moving form or spreadsheet data into the tools you use · Scheduled reminders and a weekly summary report
- **Deliverables:** A mapped workflow · Integrations through APIs · Scripts and scheduled jobs · Notifications · Handover documentation
- **Enquire about:** Automating one specific repetitive task · Connecting two tools that don't talk to each other · Alerts when something needs attention
- **Tech:** Python, REST APIs, Webhooks (the earlier WhatsApp-automation claim was removed because it was not evidenced)

**Custom Software Development**
- **What it is:** Web applications with a clean interface, a dependable backend and a data model that fits how your business actually runs.
- **Problems:** Work tracked across scattered spreadsheets · No single view of customers or orders · Manual hand-offs between people · Off-the-shelf tools that don't fit the workflow
- **Use cases:** An internal dashboard that replaces scattered spreadsheets · A simple portal for customers or staff · A small tool built around one specific workflow
- **Deliverables:** Frontend interface · Backend and REST APIs · Database design · Login and roles where required · Documentation
- **Enquire about:** A dashboard or internal tool · A web application or portal · Extending something you already have
- **Tech:** Python, Flask, Next.js, Swift / SwiftUI

### 4.4 `consulting`: Technology Consulting & Custom Solutions (new service)
- **What it is:** Help choosing a sensible approach before you commit money: what to build, what to buy, and what to leave alone. Where nothing off the shelf fits, we build it.
- **Problems:** Too many tools and no clear recommendation · Quotes you can't compare or evaluate · An idea for AI or automation that hasn't been scoped · A need that doesn't fit any product category
- **Use cases:** Choosing between a website builder and a custom build · Reviewing an existing site or system and prioritising fixes · Scoping an AI or automation idea before committing budget
- **Deliverables:** A clear summary of options · A recommended approach with trade-offs · A written scope you can take to any provider · Custom build where needed
- **Enquire about:** A technical review · A scoping session · A written recommendation
- **Tech:** none listed, on purpose

### 4.5 `process`: how we work (homepage and About)
Heading: **From first conversation to a working solution.**
Intro: *A simple, transparent process. Scope is agreed in writing before building starts, and we estimate timelines only once we understand the work.*
1. **Discover:** Understand the business, the problem and the outcome you want.
2. **Plan:** Agree the simplest workable solution and put the scope in writing.
3. **Build:** Design and develop in small steps, with progress you can see.
4. **Refine** *(new)*: Test with real use, fix what's rough and adjust what doesn't fit.
5. **Deliver** *(new)*: Launch, hand over documentation and agree any support.

### 4.6 `media`: homepage Zenvyq Media section
- **Eyebrow:** Zenvyq Media
- **Heading:** Ideas you can use, on video.
- **Body:** *Short videos on websites, AI and automation for business owners, from Zenvyq Labs.*
- **Buttons:** "Watch on YouTube" and "Subscribe", both pointing to the channel `@zenvyq-media`.
- **Graphic:** a decorative player, not a real video.

### 4.7 `faq`: homepage FAQ
Heading: **Questions, answered.** Side note: *Something else on your mind? Email hello@zenvyqlabs.com.*

1. **What does Zenvyq Labs do?** We build modern websites, add practical AI, automate repetitive business processes and develop custom software. We also offer technology consulting when you need advice before committing to a build.
2. **Who do you work with?** Small and growing businesses, startups, consultants and personal brands that want technology to save time or bring in more enquiries.
3. **How much does a project cost?** It depends on the scope. After an initial conversation we agree the scope and the price in writing before any work starts, so there are no surprises.
4. **How long does a project take?** That also depends on the scope. We'll give you an estimate once we understand what you need, rather than promise a fixed timeline up front.
5. **Do I need to know which technology I want?** No. Start with the problem you want to solve. We'll recommend the simplest option that fits, even if that means building less.
6. **How do I get started?** Send an enquiry through the contact page or email hello@zenvyqlabs.com with a few lines about your business and what you'd like to improve.

### 4.8 `aboutHero`: About page heading
- **Eyebrow:** About Zenvyq Labs
- **Heading:** A founder-led studio for practical technology.
- **Body:** *Zenvyq Labs was created around a simple idea: technology should make businesses better, not more complicated.*

### 4.9 `founderStory`: first-person founder story (About)
- **Heading:** "Why I build useful things."
- **Facts used:** Amity University Noida CS; Maincrafts Technology internship; led a team of three on AuraVerify; macOS assistant. **Please check each fact.**

> I'm Om. I studied Computer Science at Amity University in Noida, and most of what I've learned since has come from building things: a full-stack web internship at Maincrafts Technology, leading a team of three on AuraVerify, a system for spotting fake profiles, and now a macOS assistant that can listen, see and understand what's on the screen.
>
> Those projects taught me that the hard part is rarely the code. It's understanding the problem well enough to know what's worth building, and being honest when the answer is something smaller than expected.

The founder card beside it is not draft-marked; it states facts only:
- "Om Langade, Founder, Zenvyq Labs"
- "Computer Science graduate, Amity University, Noida"
- the Maincrafts internship
- portfolio and GitHub links
- the "OL" monogram placeholder

### 4.10 `whyExists`: "Why Zenvyq Labs exists" (About)
Heading: **Technology that earns its place in your business.**
- **Useful over impressive.** A lot of businesses know technology could save them time, but they're offered either generic templates or projects sized for much bigger budgets. I started Zenvyq Labs to work in between: understand the problem first, then build the simplest thing that actually solves it.
- **You talk to the builder.** Zenvyq Labs is founder-led. The person you explain your problem to is the person who designs and builds the solution, so nothing gets lost in hand-offs.
- **Honest about what we are.** We're an emerging studio. We won't pad our work with numbers we can't back up, and we'll tell you when a simpler option, or a different provider, would serve you better.

## 5. Your 11 conditions

| # | Condition | Result |
|---|---|---|
| 1 | Founder story, authentic and marked | Done (§4.9, §4.10). Verified facts only; marked as draft. |
| 2 | Draft copy not treated as approved | Done. 10 blocks are registered, shown with a pill, and fail the release gate (§4). |
| 3 | Bus Route hidden from the homepage only | Hidden from the homepage (`featured: false`; the smoke test asserts it). **Its project data is unchanged and its sitemap entry remains**, also asserted by the smoke test. **Please note:** the *shared* project-page template changed for all three projects: breadcrumbs, per-page social tags and 44px back/next links. So the Bus Route page renders those too, though its content is identical. If you want that page left exactly as before until Phase C, I can exempt it. |
| 4 | Media section static, links only | Done. No API, no embeds, no `<iframe>` (smoke-asserted). |
| 5 | Previous intern role kept, labelled | Done. "Previous role · not currently open" on every role (smoke- and unit-tested). |
| 6 | Verify Node.js or remove it | **Removed.** Not verifiable in the showcased projects (§7). |
| 7 | Distinct section compositions, restrained motion | Done (§3). Checked visually at 375px and 1440px in light and dark mode. |
| 8 | Monogram placeholder only | Done. The /about HTML contains only logo images plus the "OL" monogram. |
| 9 | www canonical in code and sitemap | Done for canonical, sitemap, robots, `og:url` and JSON-LD. No DNS or production change. |
| 10 | Separate branch; no push, merge, deploy, settings, env or paid services | Complied. Nothing was pushed. Cost $0. |
| 11 | Full acceptance checks, honestly reported | See §6. Checks not performed are listed as such. |

## 6. Test results

Everything marked ✅ was actually run during this session against the production build of the branch tip (`0c7be0e`), unless the row says otherwise.

### Build and automated

| Check | Result |
|---|---|
| `tsc --noEmit` | ✅ pass |
| `eslint .` | ✅ 0 errors, 0 warnings |
| `vitest run` | ✅ 61 passed, 1 skipped. The skipped test is the release gate, which runs only through `npm run release-check`. New suites: content rules (13), structured data (5). |
| `npm run release-check` | ⛔ **fails, as designed:** 10 unapproved drafts |
| `next build` | ✅ 18 routes. **Shared JS 103 kB (unchanged).** Homepage first load **143 kB vs 145 kB** in Phase A (−2 kB; AC-19 allows +15 kB). |
| `npm run smoke` (extended) | ✅ 9 pages plus robots, sitemap and 404. New assertions: www canonical, `og:url` equal to the canonical, `og:image` present, JSON-LD parses, organisation graph on every page, breadcrumbs on inner pages, no Java/Spring Boot/Node.js text, homepage sections in brief order, five services, Bus Route not on the homepage but kept in the sitemap, media links without iframes, careers labels, `?service=consulting` preselects |
| Smoke negative test | ✅ Run with the wrong expected host, it fails 10 checks. This confirms the new assertions actually run. |
| `npm audit --omit=dev` | ✅ 0 vulnerabilities |
| Client JS secret scan (28 chunks) | ✅ no key, token or secret-name patterns |

### Responsive

| Check | Result |
|---|---|
| Horizontal scroll and clipped content: 10 routes × 5 widths (320, 375, 768, 1024, 1440) | ✅ **50/50 clean**, after fixing the hero overflow. The first, weaker scan (`scrollWidth` only) missed that bug because `overflow-hidden` hid it; the stricter scan checks every element's box. |
| Visual review | ✅ Homepage screenshots at 375px and 1440px (all sections), header at 320px and 375px, mobile menu. |

### Keyboard and accessibility

| Check | Result |
|---|---|
| Skip link | ✅ First Tab focuses it; Enter moves focus to `<main>` |
| Project tabs | ✅ ArrowRight moves and selects, End jumps to the last tab, ArrowRight wraps to the first. Roving `tabIndex` is correct and panels toggle `hidden`. |
| FAQ | ✅ Enter opens; focus outline is 2px solid |
| Mobile menu | ✅ Focus moves into the menu, `aria-current` is on Services, Escape closes it and returns focus to the button |
| Form errors | ✅ An empty submit shows the alert "Please fix 3 fields below." and focus moves to Name. Each invalid field has `aria-invalid` and an `aria-describedby` pointing at its message, and errors clear as you type. |
| Headings | ✅ Every route has exactly one h1 and no skipped heading levels |
| Contrast | ✅ **2,038 text elements across 10 routes, light and dark: 0 below WCAG AA.** Method: computed colour against the nearest solid background. Gradient text and text over images are not covered by this method. |
| Touch targets | ✅ After the fix, no interactive element under 44px tall from 320 to 768px. Exceptions: inline links in body text, and the stretched service-card links, whose target is the whole card. The theme toggle is 36px wide × 44px tall under 360px. |

### Motion and theme

| Check | Result |
|---|---|
| Reduced motion | ⚠️ **Simulated, not emulated.** The browser pane can't set `prefers-reduced-motion`. Instead, the site's own `reduce` rules were forced on: all animations end after 0.01ms, every reveal block sits at opacity 1, and the hero workflow steps stay visible (only the decorative travelling dot hides). `Reveal` also checks `useReducedMotion()` in code, which was not runtime-tested. **Please confirm on a device with Reduce Motion turned on.** |
| Dark mode | ✅ Toggle works; navy sections stay navy; contrast passes (above) |

### SEO and structured data

| Check | Result |
|---|---|
| Per-page metadata | ✅ 10 routes: unique titles and descriptions (67–166 chars), www canonical, `og:url` equal to the canonical (after the fix), `og:image` and `twitter:image`, `index, follow` |
| JSON-LD | ✅ Parses on every page. The `@graph` holds ProfessionalService, Person and WebSite; plus BreadcrumbList on inner pages and an ItemList on /services. Unit tests check www URLs, `@id` links, and that it contains no ratings, reviews, address, phone, price range or employee counts. |
| Schema.org / Google Rich Results validator | ❌ **Not run.** These are external services. Run them on the Vercel preview after you approve the push. |

### Performance

These are local, unthrottled numbers on this Mac. They are **not** Lighthouse.

| Page | LCP | CLS |
|---|---|---|
| `/` mobile | 644 ms | 0 |
| `/` desktop | 476 ms | 0.0005 |
| `/about` desktop | 64 ms | 0 |
| `/services`, `/contact` | not reported by the pane | 0 |

The AC-17 target is CLS ≤ 0.05.

**Lighthouse (AC-20) was not run.** The CLI isn't installed, and I did not install it. AC-20 also calls for measuring it on the Vercel preview, so it follows an approved push.

### Contact form (AC-21)

✅ Verified locally with the Formspree request **stubbed in the page**:
- The form POSTs `formType, name, email, details` to `formspree.io`.
- On a 500 it shows "Something went wrong…" and keeps the form.
- On a 200 it shows "Message sent".
- Network log: **no request reached Formspree.**

A real test submission was not made; it needs your approval.

## 7. Findings

1. **Node.js removed.** The public repos linked to the showcased projects show no Node.js backend:
   - `Auraverify` is empty.
   - `auraverify-pro` is TypeScript/Vite, not Flask.
   - `CORTEX-GROWTH` is empty.
   - `JARVIS-X` contains only a zip file.

   Next.js still appears where it is genuinely used: this website.
2. **⚠️ Security: the private repo `Omlangade21/auraverify-pro` has a committed `.env` file.** I did not open it. If it holds real keys, rotate them and remove the file from Git history. This is your action; nothing was changed.
3. **Pre-existing production SEO bug, fixed on this branch:** every page's `og:url`, `og:title` and `og:description` pointed at the homepage.
4. **AuraVerify wording:** "Python and Flask application", matching the evidence. The old Java/Spring claim is gone from the whole site, and the smoke and unit tests enforce it.

## 8. Deviations and notes

- **Gradient usage (AC-18):** gradients appear on:
  - the hero accent word;
  - thin rules (process track, hero diagram, media panel);
  - small marks (the problem-list quote glyph, the 40px "ZM" media avatar);
  - a faint 13% glow behind the hero diagram.

  This follows `design-system.md` ("display text, thin rules, small marks") but is broader than AC-18's strict wording. The founder monogram uses no gradient. Tell me if you want any removed.
- **Navbar:** still uses the scroll listener from Phase A, not the IntersectionObserver the plan mentioned. Its behaviour is unchanged.
- **`CtaBand.tsx` deletion:** landed in content commit `6a868af`, not the components commit.
- **Tooling:** while extracting the draft copy for this report, `npx esbuild` downloaded esbuild into the npm cache. It was not added to the project or installed system-wide.
- Local `npm run check` needs Node 20 or later (as in Phase A).

## 9. Decisions waiting on you

1. **Approve or edit each draft block** in §4 (10 keys). The release gate blocks any production merge until then.
2. **Bus Route page:** keep the shared template improvements, or freeze that page exactly until Phase C (§5, row 3)?
3. **Founder photo:** send it when ready; the card takes a `photo` prop.
4. **Vercel plan:** still to be confirmed by you.
5. **2FA and the environment-variable audit:** still **PENDING** from Phase A.
6. **`auraverify-pro` `.env`:** review and rotate keys if needed (§7).
7. **Approval to push `phase2/core-redesign` for a Vercel preview.** After that I would run Lighthouse, the Schema.org and Rich Results validators, and a real-device reduced-motion check, and, only with your approval, one real test form submission.

## 10. Cost

**US $0.** No accounts, services or paid plans were created or connected.
