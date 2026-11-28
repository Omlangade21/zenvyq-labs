# Database architecture proposal (for approval: nothing has been created)

Status: **proposal only.** No Supabase project exists, no migration has been applied, and no data is collected. Part 6 approval gate: this document gives the schema, security model, expected usage and cost questions. Creating or connecting the project waits for your approval.

## 1. What needs a database, and when

| Need | Phase | Without a DB? |
|---|---|---|
| Zenvyq Media video library + sync state | D | Possible (ISR re-reads the RSS feed), but the feed only holds the **latest 15 uploads**, so older videos would drop off the site. A store is needed for a permanent library. |
| Lead records | E | Email-only is possible. A DB adds a durable record if email delivery fails. |
| Chat sessions / messages | E | Needed for qualification summaries, abuse limits and spend tracking. |

**Recommendation:** one Supabase project (Postgres), accessed **only from the server** with the service-role key. The browser never talks to the database, so no public (`anon`) key is shipped at all.

## 2. Synchronisation architecture (Phase D outline)

```
YouTube upload ─┬─▶ WebSub hub push ──▶ POST /api/media/websub  (HMAC-verified) ─┐
                │                                                                ├─▶ upsert videos ─▶ revalidateTag("videos")
                └─▶ RSS feed (latest 15) ◀── GET /api/media/reconcile (scheduled) ┘
                                              └─ optional YouTube Data API videos.list (1 unit / 50 ids)
```

- **Discovery:** RSS feed `feeds/videos.xml?channel_id=…` (free, no key).
- **Fast path:** WebSub (PubSubHubbub) subscription. Treated as a *hint*, not a guarantee: the handler re-reads the feed rather than trusting the payload.
- **Safety net:** scheduled reconciliation compares the feed (and optionally `playlistItems.list` on the uploads playlist for full history) with the table; marks videos that disappear as `unavailable` instead of deleting them; renews the WebSub lease.
- **Idempotency:** `youtube_id` is the primary key; every write is an `upsert`, so duplicate notifications are harmless.
- **Shorts:** a flag derived from duration (≤ 3 min) plus a `/shorts/` URL check, recorded with `shorts_source` so the heuristic can be audited.
- **Private / unlisted:** they never appear in the public feed. Videos that turn private are hidden on the next reconcile.
- **Quota:** `videos.list` / `playlistItems.list` cost 1 unit per call (default quota 10,000 units/day). Avoid `search.list` (100 units).
- **Scheduler options:** Vercel Cron (Hobby plan: once per day) **or** a GitHub Actions scheduled workflow calling the protected endpoint every 30–60 min (the repository is public, so standard runners are free; schedules can be delayed at busy times). Decided in Phase D.

## 3. Proposed schema (draft SQL: not applied)

```sql
-- Videos mirrored from YouTube (public metadata only)
create table public.videos (
  youtube_id      text primary key check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  channel_id      text not null,
  title           text not null,
  description     text not null default '',
  published_at    timestamptz not null,
  updated_at_yt   timestamptz,                       -- <updated> from the feed
  duration_s      integer,                           -- null until Data API enrichment
  is_short        boolean not null default false,
  shorts_source   text check (shorts_source in ('duration','url','manual')),
  thumbnail_url   text,
  view_count      bigint,                            -- optional, never shown as a claim
  status          text not null default 'public' check (status in ('public','unavailable','hidden')),
  playlist_ids    text[] not null default '{}',
  first_seen_at   timestamptz not null default now(),
  last_synced_at  timestamptz not null default now()
);
create index videos_published_idx on public.videos (published_at desc) where status = 'public';

-- One row per sync attempt (WebSub push, scheduled reconcile, manual)
create table public.sync_runs (
  id            bigint generated always as identity primary key,
  trigger       text not null check (trigger in ('websub','cron','manual')),
  started_at    timestamptz not null default now(),
  finished_at   timestamptz,
  ok            boolean,
  inserted      integer not null default 0,
  updated       integer not null default 0,
  marked_unavailable integer not null default 0,
  error         text                                 -- message only; no secrets or payload bodies
);

-- Enquiries (Phase E). Only fields the form asks for; no IP address stored.
create table public.leads (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  source          text not null check (source in ('form','chat')),
  service         text,
  problem         text not null check (char_length(problem) <= 5000),
  name            text not null check (char_length(name) <= 200),
  email           text not null check (char_length(email) <= 320),
  company         text,
  timeline        text,
  budget_currency text check (budget_currency in ('INR','USD')),
  budget_band     text,                              -- values pending your approval
  consent_at      timestamptz not null,              -- explicit consent is required to store a lead
  notified_at     timestamptz,                       -- set when the email to hello@ succeeds
  delete_after    timestamptz not null default now() + interval '24 months'
);

-- AI consultant (Phase E)
create table public.chat_sessions (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  last_seen_at  timestamptz not null default now(),
  turns         integer not null default 0,
  input_tokens  integer not null default 0,
  output_tokens integer not null default 0,
  cost_usd      numeric(10,5) not null default 0,
  lead_id       uuid references public.leads(id) on delete set null,
  delete_after  timestamptz not null default now() + interval '90 days'
);
create table public.chat_messages (
  id          bigint generated always as identity primary key,
  session_id  uuid not null references public.chat_sessions(id) on delete cascade,
  created_at  timestamptz not null default now(),
  role        text not null check (role in ('user','assistant')),
  content     text not null check (char_length(content) <= 8000)
);

-- Security: RLS on, and NO policies for anon/authenticated → the public API can read nothing.
alter table public.videos        enable row level security;
alter table public.sync_runs     enable row level security;
alter table public.leads         enable row level security;
alter table public.chat_sessions enable row level security;
alter table public.chat_messages enable row level security;
-- Server code uses the service_role key, which bypasses RLS, from Route Handlers / Server Components only.
```

Monthly spend for the chatbot kill switch = `sum(cost_usd)` over `chat_sessions` for the current month, checked before each model call.

## 4. Security model

- **No browser access to the database.** No `anon` key is shipped, RLS is on with zero policies, and every read and write goes through server code.
- The service-role key exists only in Vercel server env (`SUPABASE_SERVICE_ROLE_KEY`). The `tests/secrets.test.ts` guard stops it gaining a `NEXT_PUBLIC_` name.
- Public visitors cannot read leads or transcripts through any route. Admin viewing is via the Supabase dashboard (2FA recommended).
- Inputs are length-limited in both Zod and SQL `check` constraints.

## 5. Retention & deletion (proposed: needs your decision before real data)

| Data | Keep | Then |
|---|---|---|
| Leads | 24 months after submission | Deleted by scheduled job (`delete_after`) |
| Chat sessions + messages | 90 days | Deleted (cascade) |
| Chat sessions that became a lead | Summary copied to the lead; transcript still deleted at 90 days | |
| Sync runs | 30 days | Deleted |
| Videos | While public on YouTube | Hidden when unavailable; purged after 30 days unavailable |

Deletion on request: by email to `hello@zenvyqlabs.com`, actioned by deleting the lead row (cascades). The Privacy page will be updated before collection starts (Phase E).

## 6. Expected usage & cost (figures to re-verify on the pricing pages at approval time)

| Item | Estimate |
|---|---|
| Videos | ~2 KB/row → 1,000 videos ≈ 2 MB |
| Leads | ~3 KB/row → 1,000 leads ≈ 3 MB |
| Chat | ~1 KB/message → 1,000 sessions × 12 messages ≈ 12 MB |
| Bandwidth | Server-to-DB only; pages are cached and revalidated by tag, so DB egress is small (well under 1 GB/month) |

Against Supabase's **Free** plan as last published (500 MB database, 5 GB egress, 2 active projects; **free projects are paused after a week of inactivity**), this fits comfortably. The scheduled sync keeps the project active. **Pro** is about **US $25/month** if you ever need backups with point-in-time recovery, no pausing, or more capacity.

**Hosting note (needs your attention):** Vercel's **Hobby** plan is described by Vercel as for personal, non-commercial use, and limits cron jobs to once per day. Please confirm which Vercel plan the `zenvyq-labs` project is on. A business website may need **Pro** (about US $20 per member per month), which would also allow more frequent cron runs.

## 7. Decisions requested (Phase D/E, not now)

1. Approve the Supabase Free plan (one project, region close to Vercel `bom1`, e.g. Mumbai `ap-south-1`).
2. Approve the retention periods above.
3. Confirm the Vercel plan, and choose a scheduler: Vercel Cron vs GitHub Actions.
4. Whether to enable the YouTube Data API (free; needs a Google Cloud project and API key) or rely on RSS only (no durations, so Shorts detection is weaker).
