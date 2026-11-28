# Zenvyq Labs website

Next.js 15.5 (App Router) · React 18.3 · TypeScript · Tailwind CSS 3.4 · Framer Motion · Lucide icons.
Production: https://www.zenvyqlabs.com (Vercel, deploys from `main`).

## Run

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build
```

## Quality checks

```bash
npm run check      # typecheck + lint + unit tests
npm run smoke      # HTTP smoke test against a running build (BASE_URL=http://localhost:3000 by default)
```

Unit tests (`tests/`, Vitest) cover design-token contrast, environment and kill-switch rules, secret-exposure guards, and navigation/sitemap integrity.

## Configuration

- Site constants: `src/config/site.ts`
- Environment variables: `.env.example` (names only) and `docs/phase2/environment.md`
- Server-only env access: `src/lib/env/server.ts` (never import it from a client component)

## Design system

Light-first with permanent Midnight Navy feature sections (`.ink`). Tokens: `src/design/tokens.ts` + `src/app/globals.css`. Rules and contrast table: `docs/phase2/design-system.md`.

## Content rules

No invented clients, testimonials, statistics, team size or project outcomes. Project status uses only the four approved maturity labels (`src/data/status.ts`). Careers roles are marked `previous` unless explicitly approved as open.

## Enquiry forms

`src/components/LeadForm.tsx` → `src/lib/submit.ts` (Formspree today). The success state is shown only when the endpoint returns OK. Phase E replaces this with a server-side `/api/leads` endpoint.

## Phase 2 documentation

See `docs/phase2/`: the phase reports, repository and deployment state, design system, environment, and database architecture proposal.
