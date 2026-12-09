# Costs dashboard (`ops/`)

Staff-only running costs at `ops.engup.co.il`: this month (live), past months, and the 50/50 split.
A separate SvelteKit app and Vercel project (root directory `ops`), sharing no code bundle with the
student app. Hebrew UI, RTL.

## Security
- Sign-in: the app's own accounts (Supabase Auth), `app_metadata.role = "admin"` only, Turnstile on the form. A wrong password and a non-staff account get the same answer.
- Session: host-only `__Host-` cookies (httpOnly, Secure, SameSite=Strict). Every request re-checks the token with Supabase (`auth.getUser`) and the role; sign in again 12 h after typing the password (the token's `amr` time).
- Every page renders on the server; no client data API. `cache-control: no-store`, strict CSP (only Turnstile outside), `noindex`, `robots.txt` disallow, `frame-ancestors 'none'`. Hooks match `route.id`.
- Database: the restricted `ops_app` user (`drizzle/0024_ops.sql`): the `ops` schema's two tables (not exposed by the Supabase API) and `ops.usage()`, which returns only sizes and a user count. Never the app's `DATABASE_URL`.
- Keys are read-only where the service offers it, set only on the ops Vercel project, never `PUBLIC_*`.
- `/api/cron/snapshot` (daily, Vercel Cron) checks `CRON_SECRET` with a constant-time compare and fails closed.

## Figures
Each line is labelled: **מחויב** (the service's bill), **מחושב** (usage × a unit price), **ידני** (typed).

| Service | How | Key (env) |
|---|---|---|
| Vercel | bill API (FOCUS charges by service); Hobby has none ("אין חיובים") | `VERCEL_TOKEN` (read-only token), `VERCEL_TEAM_ID` |
| Vercel AI Gateway | credits API: total spent now − at month start | `AI_GATEWAY_API_KEY` (no read-only kind exists; optional) |
| OpenAI | Costs API | `OPENAI_ADMIN_KEY` (admin key, read-only) |
| GitHub | billing usage report (personal account) | `GITHUB_BILLING_TOKEN` (fine-grained, "Plan: read"), `GITHUB_BILLING_USER` |
| Supabase | plan + usage above quota × price; usage from `ops.usage()` (no egress) | `OPS_DATABASE_URL` |
| Daily | participant minutes above the free ones × price per minute | `DAILY_API_KEY` |
| Sentry | plan price; errors shown against the quota | `SENTRY_TOKEN` (`org:read`), `SENTRY_ORG` |
| Domain, Resend, Turnstile | typed | - |

Plan prices, quotas, unit prices and typed costs: `ops/src/lib/server/config.ts`; update it when a plan changes. A missing key shows "לא מחובר"; a failure shows "שגיאה" and leaves that source out (never a guess). Shekels: Bank of Israel daily rate, saved with each snapshot.

History: the daily job upserts the month's row in `ops.snapshots`; the last one is the month's record (on the 1st it also closes the previous month). Split: `ops.ledger`, added on the page; balance at today's rate (shared cost: half to the payer; transfer: all).

## Setup
1. Migrate (`cd front && npm run db:migrate`), then in the Supabase SQL editor: `ALTER ROLE ops_app WITH LOGIN PASSWORD '<long random>';`. `OPS_DATABASE_URL` = the transaction pooler URL with user `ops_app.<project-ref>` and that password.
2. Vercel: new project from this repo, root directory `ops`, region Frankfurt; domain `ops.engup.co.il` (DNS CNAME `ops` → `cname.vercel-dns.com`).
3. Env vars (Production only): see `ops/.env.example`. `PUBLIC_SUPABASE_*` and `PUBLIC_TURNSTILE_SITE_KEY` = the app's values.
4. Turnstile widget: add `ops.engup.co.il` to its hostnames. Supabase Auth needs no change (no email links here).
5. Staff: `scripts/create-admin.mjs` in `front/` (the same role as the app).
