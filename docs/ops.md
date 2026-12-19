# Staff panel (`ops/`)

Staff-only panel at `ops.engup.co.il`. A separate SvelteKit app and Vercel project (root directory
`ops`), sharing no code bundle with the student app. Hebrew UI, RTL. Reached from the app's settings
(developer section, admins only, opens in a new tab).

## Pages
- `/` עלויות: running costs, this month (live), past months, and the 50/50 split.
- `/dashboard` לוח בקרה: non-staff user count (`ops.user_count()`).
- `/kanban` לוח משימות: staff task board (to do / doing / done; assignee, priority, tags; done tasks untouched 14 days fold into an archive), table `public.kanban_tasks`. Edits apply at once and save through the page's form actions; a failed save reloads the board. On mobile the columns swipe and a card select moves tasks.
- Nav links out (new tab) to the app's `/lessons` (teachers use it too) and `/vocab-images` (needs the app's content); both stay admin-guarded there.

## Security
- Sign-in: the app's own accounts (Supabase Auth), `app_metadata.role = "admin"` only, Turnstile on the form. A wrong password and a non-staff account get the same answer.
- Session: host-only `__Host-` cookies (httpOnly, Secure, SameSite=Strict). Every request re-checks the token with Supabase (`auth.getUser`) and the role; sign in again 12 h after typing the password (the token's `amr` time).
- Every page renders on the server; no client data API (writes are form actions). `cache-control: no-store`, strict CSP (only Turnstile outside), `noindex`, `robots.txt` disallow, `frame-ancestors 'none'`. Hooks match `route.id`.
- Database: the restricted `ops_app` user (`drizzle/0024_ops.sql`, `0025_ops_staff_pages.sql`, `0026_ops_ledger_edit.sql`): the `ops` schema's two tables (`ledger`: select, insert, update, delete; not exposed by the Supabase API), `public.kanban_tasks` (RLS, no API policies), and `ops.usage()` / `ops.user_count()`, which return only sizes and counts. Never the app's `DATABASE_URL`.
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

History: the daily job upserts the month's row in `ops.snapshots`; the last one is the month's record (on the 1st it also closes the previous month). Split: `ops.ledger`, added, edited (עריכה) and deleted (מחיקה, with a confirm) on the page; balance at today's rate (shared cost: half to the payer; transfer: all).

## Setup
1. Migrate (`cd front && npm run db:migrate`), then in the Supabase SQL editor: `ALTER ROLE ops_app WITH LOGIN PASSWORD '<long random>';`. `OPS_DATABASE_URL` = the transaction pooler URL with user `ops_app.<project-ref>` and that password.
2. Vercel: project `engup-ops` from this repo, root directory `ops`, region Frankfurt; domain `ops.engup.co.il` (DNS at sitesdepot: CNAME `ops` → the target Vercel shows on the domain page).
3. Env vars (Production only): see `ops/.env.example`. `PUBLIC_SUPABASE_*` and `PUBLIC_TURNSTILE_SITE_KEY` = the app's values.
4. Turnstile widget: add `ops.engup.co.il` to its hostnames. Supabase Auth needs no change (no email links here).
5. Staff: `scripts/create-admin.mjs` in `front/` (the same role as the app).
