# Handoff: costs dashboard (ops.engup.co.il)

Built and merged: the `ops/` app (see `docs/ops.md`). Not live yet: nothing below has been done. The service connections were written without access to the services (the dev sandbox blocks them), so each needs a first real run.

## To do

### Go live (owner)
- [ ] Run migration `0024_ops` (`cd front && npm run db:migrate`).
- [ ] Supabase SQL editor: `ALTER ROLE ops_app WITH LOGIN PASSWORD '<long random>';` and build `OPS_DATABASE_URL` (transaction pooler, user `ops_app.<project-ref>`).
- [ ] Vercel: new project from the repo, root directory `ops`, region Frankfurt.
- [ ] Domain `ops.engup.co.il` on that project + DNS CNAME `ops` → `cname.vercel-dns.com`.
- [ ] Env vars (Production only), per `ops/.env.example`: `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `PUBLIC_TURNSTILE_SITE_KEY`, `OPS_DATABASE_URL`, `CRON_SECRET` (new random value).
- [ ] Turnstile widget: add `ops.engup.co.il` to its hostnames.
- [ ] Give Emil the admin role if he hasn't it (`front/scripts/create-admin.mjs`).
- [ ] Sign in, check the 3 moved payments in the split (domain, half-domain refund, Gemini) and the balance (Emil owes Yam ₪7.50).

### Keys (owner), one at a time, each checked on the page's "חיבורים"
- [ ] Vercel: a token with the narrowest scope (`VERCEL_TOKEN`) + `VERCEL_TEAM_ID` (`team_5vBY4uwbbWkluuNFxpWETSzj`). On Hobby it shows "אין חיובים" (no charges exist); it fills in after the upgrade to Pro.
- [ ] OpenAI: admin key with read-only scope (`OPENAI_ADMIN_KEY`). Decide whether OpenAI is still used directly, or only through the AI Gateway.
- [ ] GitHub: fine-grained token, account permission "Plan: read" (`GITHUB_BILLING_TOKEN`), `GITHUB_BILLING_USER=YamMarco`.
- [ ] Daily: `DAILY_API_KEY` (the app's key; Daily has no read-only key).
- [ ] Sentry: token with `org:read` (`SENTRY_TOKEN`), `SENTRY_ORG=anglit`.
- [ ] AI Gateway (optional, decide): needs the app's inference key `AI_GATEWAY_API_KEY`, no read-only kind exists. Skip once on Vercel Pro (its charges are in Vercel's bill).

### Fix after the first real run (dev)
- [ ] Any source showing "שגיאה" / "תשובה בפורמט לא צפוי": compare the real response with its source file (`ops/src/lib/server/sources/`) and fix the field names.
- [ ] Bank of Israel rate: confirm the dollar rate shows (else "אין שער מטבע").
- [ ] Trigger the snapshot once by hand (`curl -H "Authorization: Bearer $CRON_SECRET" https://ops.engup.co.il/api/cron/snapshot`) and check `ops.snapshots` has the month's row.
- [ ] Next month: check the previous month appears under "חודשים קודמים", and the AI Gateway line counts a full month.

### Keep up to date (owner)
- [ ] `ops/src/lib/server/config.ts`: real plan names and prices (all set to the free plans), Supabase Pro quotas/overage prices on upgrade, Daily and Sentry prices; check against each pricing page.
- [ ] Add the payment provider's fees as a source or a typed cost once it's chosen (`docs/handoffs/payments.md`).

### Possible later (not decided)
- Resend usage: needs a full-access key (it can also send), so it's typed for now.
- Supabase egress isn't counted (not readable from the database).
- Correcting a wrong payment: add a correcting line; there's no delete on purpose.
