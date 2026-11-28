# Environment configuration

Names only. Real values live in `.env.local` (git-ignored) and in Vercel → Project → Settings → Environment Variables, set separately for **Preview** and **Production**.

## Structure

| File | Purpose |
|---|---|
| `src/lib/env/schema.ts` | Zod schema for every server variable, plus `featureStatus()` |
| `src/lib/env/server.ts` | `serverEnv()` and `isFeatureEnabled()`; guarded by `import "server-only"`, so importing it from a client component fails the build |
| `src/config/site.ts` | Public, non-secret site constants (and the three existing `NEXT_PUBLIC_*` values) |
| `.env.example` | Template with every name and safe defaults |

## Rules (enforced by `tests/secrets.test.ts` and `tests/env.test.ts`)

1. No secret may use the `NEXT_PUBLIC_` prefix (only `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is allowed, because site keys are public by design).
2. Client components may not import `@/lib/env/server`.
3. Validation errors name the variable, never its value.
4. **Kill switches:** each integration is off unless its `FEATURE_*` flag is `"true"` **and** all its required variables exist. Turning a flag off disables the feature immediately on the next request or deploy, without touching code.

## Variables

| Name | Scope | Phase | Required for |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | existing | canonical, sitemap, OG |
| `NEXT_PUBLIC_FORM_ENDPOINT` | public | existing | current Formspree form |
| `NEXT_PUBLIC_WHATSAPP_URL` | public | existing | click-to-chat link |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | public | E | spam protection widget |
| `FEATURE_MEDIA_SYNC` | server | D | kill switch |
| `FEATURE_LEADS_API` | server | E | kill switch |
| `FEATURE_CHAT` | server | E | kill switch |
| `SUPABASE_URL` | server | D/E | media sync, leads, chat |
| `SUPABASE_SERVICE_ROLE_KEY` | server (secret) | D/E | server-side DB writes |
| `YOUTUBE_CHANNEL_ID` | server | D | `UChoDQl4nQWf-rkYMSRdvTIA` (verified) |
| `YOUTUBE_API_KEY` | server (secret) | D | extra metadata (optional) |
| `WEBSUB_CALLBACK_SECRET` | server (secret) | D | HMAC verification of push notifications |
| `CRON_SECRET` | server (secret) | D | protects the reconciliation endpoint |
| `REVALIDATE_SECRET` | server (secret) | D | protects on-demand revalidation |
| `LEADS_NOTIFY_EMAIL` | server | E | defaults to `hello@zenvyqlabs.com` |
| `EMAIL_PROVIDER_API_KEY` | server (secret) | E | provider not yet chosen |
| `EMAIL_FROM` | server | E | verified sender address |
| `TURNSTILE_SECRET_KEY` | server (secret) | E | server-side token check |
| `ANTHROPIC_API_KEY` | server (secret) | E | chatbot |
| `CHAT_MODEL` | server | E | model id |
| `CHAT_MONTHLY_BUDGET_USD` | server | E | hard spending ceiling (max 500 accepted) |

No values are set anywhere yet, and no external service is connected.
