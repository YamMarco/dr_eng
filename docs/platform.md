# Platform: web, mobile, accounts

One SvelteKit codebase (`front/`), two build targets.

## Routes

| Path | What | Web | Mobile |
|---|---|---|---|
| `/`, `/about`, `/plans`, `/schools`, `/privacy`, `/terms`, `/accessibility` | `routes/(site)` - public pages, pre-rendered (`/schools`: the organizations page; its form opens a prefilled email for now) | yes | redirects to `/app` |
| `/checkout` | `routes/(site)/checkout` - client-only (needs the session) | yes | redirects to `/app` |
| `/app/...` | `routes/app` - the student app, client-only (`ssr = false`) | yes | yes (the whole bundle) |
| `/edit`, `/edit-exam`, `/edit-words`, `/vocab-images` | `routes/(admin)` - authoring tools | yes | redirects to `/app`, links hidden |
| `/kanban` | `routes/(admin)/kanban` - staff task board (to do / doing / done; assignee, priority, tags), table `kanban_tasks` via `/api/kanban`; on mobile the columns swipe (tabs on top) and a card select moves tasks | yes | redirects to `/app`, link hidden |
| `/lessons` | `routes/(admin)/lessons` - staff schedule of the group lessons (see "Group lessons") | yes | redirects to `/app`, link hidden |
| `/finance` | `routes/(admin)/finance` - staff finance page: running costs with monthly / yearly totals per currency; edit the list by hand in `lib/server/finance.ts` (server-only), served by `/api/finance` | yes | redirects to `/app`, link hidden |
| `/api/...` | server routes | yes | absent - the app calls the web deployment |

Home page (`/`) photos and looping videos: files in `front/static/home/`, paths in `$lib/site/media.ts`; an empty slot shows gradient art.

Old app URLs (`/unit/...`, `/settings`, `/streak`, `/book`) 308 to `/app/...` (`hooks.server.ts`).

## Builds

- **Web:** `npm run build` - `adapter-auto` (picks Vercel/Netlify/Cloudflare on the host). Vercel is only the dev site for now. Security headers and the install command (`npm ci`) are in `front/vercel.json`; the CSP (built pages only) in `vite.config.ts` - a new external origin (fonts, CDN, analytics) must be added there.
- **Mobile:** `npm run build:mobile` (`vite build --mode mobile`) - `adapter-static` SPA in `build-mobile/`.
  - `$lib/platform.ts` `MOBILE_BUILD` is the compile-time switch.
  - `.env.mobile` (committed, public values only) sets `VITE_API_BASE` to the web deployment (`https://www.engup.co.il`).
- The only public host is `www.engup.co.il`: `front/vercel.json` 308-redirects `dr-eng-five.vercel.app` there (Turnstile only allows the real domain). Point webhooks and callbacks at engup.co.il, never vercel.app.
- **All calls to our server go through `apiFetch` (`$lib/api.ts`):** base URL + the session's bearer token.
- **CORS:** the student APIs (`STUDENT_APIS` in `hooks.server.ts`) accept the mobile webview origin (`https://localhost`).

## Accounts (Supabase Auth, email + password)

Off until the env vars are set; the app then runs open, as before. Once set:

- `/app` shows the login screen until there's a session (`$lib/auth.svelte.ts`, `LoginScreen.svelte`): sign in, sign up, forgot password. Sign-up requires one checkbox (terms, privacy, 18+ or a parent agrees); its time is saved as `terms_accepted_at` in the user's metadata.
- **The email only verifies.** Sign-up and password reset send a link; everyday sign-in is email + password. Links open in a browser and point at the web deployment (`VITE_API_BASE` from the mobile app, else the current origin) + `/app`. A reset link lands on `/app` in "choose a new password" mode.
- The phone-code (OTP) sign-in is a disabled mockup (`OTP_ENABLED` in `LoginScreen.svelte`), not wired to anything.
- **Roles:** staff have `app_metadata.role = "admin"` (set only with the secret key: `node --env-file=.env.local scripts/create-admin.mjs <email>...`, passwords to `front/admin-users.local.txt`). `auth.isAdmin` gates the editing links, the `/edit`, `/edit-exam`, `/edit-words`, `/vocab-images`, `/kanban` and `/finance` pages, the debug tools and the settings developer section; `/api/content-edit/*`, `/api/kanban/*` and `/api/finance` return 403 to non-staff. With accounts off, everything stays open (dev).
- Every `/api` route needs `Authorization: Bearer <token>`, otherwise 401, except those named in `PUBLIC_APIS` (`hooks.server.ts`): `/api/waitlist` and `/api/cron/reminders` (checks `CRON_SECRET`). `hooks.server.ts` matches on `event.route.id`, never the raw path (`/api/%67rade` routes to `/api/grade`), and handlers check `locals` again.
- **LLM spend guard** (`server/llmGuard.ts`, on `/api/grade`, `/api/speak`, `/api/chat-speak`, `/api/ocr`): outside dev, accounts and `DATABASE_URL` on and a signed-in user (fails closed, so a preview without a DB has no LLM); with billing on, a plan with the route's product (402 otherwise; staff pass); caps from `server/llmLimits.ts` (same for every user, days reset at Israel midnight), counted in `llm_usage` per user, day and activity: a daily cap per user per activity (lesson, exam, ocr, speak, chat; exam grading is capped too, since the retake lock trusts the client's quiz id and attempt; 429, the UI shows a Hebrew "quota used up today" per activity), an app-wide daily cap (503) and a monthly COBE cap per user (429); a per-instance burst limit. `llmRoute` charges the activity of the parsed request.
- **Exam retake lock** (24h; review stays open). One exam mode: start, submit, get feedback, then locked: an attempt's open answers go to `/api/grade` in one `exam` request, a part per reading passage + the essay (part ids from the exam content, `quiz/examParts.ts`; any other part or exam is a 400). Each part is graded once per attempt and stored in `exam_attempts.grades`; a retry grades only the missing parts and is charged only for them. The attempt is done when every part of a request came back graded (`server/examLock.ts`). `/api/grade` refuses a new attempt within 24h of a done one, or of an unfinished one's first graded part (`examLocked`, `quiz/retake.ts`); the exam page hides start (from the synced attempt, unless a grade failed). Staff are exempt.
- **Settings > account:** sign out, and delete account (`DELETE /api/account`, which uses the secret key). Deleting also removes the account's progress and LLM usage rows and clears this device's; orders stay (purchase records for tax law).

### Turning it on

1. Env vars in `.env.local` and on the host:
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public; the mobile build reads them from `.env.local` too)
   - `SUPABASE_SECRET_KEY` (server only)
2. **Authentication > Sign In / Providers > Email:** "Confirm email" on, minimum password length 8, required characters: lowercase, uppercase and digits (the `weakPassword` message names these); Email OTP Expiration 900 (15 min, the confirmation email says so).
3. **Authentication > URL Configuration:** Site URL = the web deployment; add `<web deployment>/**` to Redirect URLs (the email links go to `/app`).
4. **Email sending:** Supabase's built-in sender is for testing only: a couple of emails an hour, and only to your organization's team members. Before real students sign up, set custom SMTP (needs a domain for Resend; Gmail with an app password works for development). Custom SMTP is Resend (`noreply@engup.co.il`); the branded Hebrew templates and their subjects are in `emails/auth/` (see its README).
5. **CAPTCHA (Cloudflare Turnstile):** create a widget in Cloudflare (hostnames: the web deployment's domain, plus `localhost` for the mobile webview), set its site key as `VITE_TURNSTILE_SITE_KEY` (public, web and mobile), and paste its secret key in Supabase **Authentication > Attack Protection > CAPTCHA** (provider Turnstile). Set both together: with only the Supabase side on, sign-in fails; with only the site key, the widget shows but nothing checks it. `Captcha.svelte` is invisible unless Cloudflare wants a click; sign in, sign up, reset and resend each spend one token.

## Plans, checkout, access

Off until `DATABASE_URL` is set (and accounts are on): `/api/access` then answers "active" for everyone and the app stays open.

- **Plans** live in `$lib/plans.ts`; copy in i18n `plans`. The server prices orders from there, never from the client. Every price is `app` (ours; coupons discount only this part) + `zoom` (the teacher's share: the group lessons).
- **Offers:** עצמאי (the app), קבוצתי (+ the weekly group lesson, featured, anchored against a tutor's `TUTOR_HOUR`) and COBE alone. Ids: `<offer>-<month|pack3|pack6>`, `+ -cobe` for COBE added on. Longer cycles cost less a month, on both parts. The page shows each as a plain price, never as a discount.
- **Cycles:** a month, 3 or 6 months, all from the day of purchase; access stacks, which is also how extensions work.
- **Packs:** 3 or 6 months from the day of purchase.
- **Pending promise:** `GUARANTEE` (a full-refund line on plans and checkout) is off until the terms match.
- **Installments** (`INSTALLMENTS`, on): plans of 3+ months split into interest-free card installments, up to one a month (`maxPayments`, passed to `startPayment`). Shown on plans, checkout and the FAQ; the terms say a refund counts the full price.
- **Refunds:** `refundOf` in `$lib/refund.ts` is the terms' rule: within 14 days everything minus the fee (5% of the price paid or ₪100, the lower) and teacher lessons held; after that, the paid months not started yet at the price paid per month, minus the fee (a monthly plan gets nothing). Months count back from the order's `access_until`, so extensions and a pass's free months work. Refunds and the terms change together.
- **Price lists:** `regular` and `launch` (the group lessons at 80 a month on every cycle). The site charges `PRICING`; switching it is the only change needed to go live with the other list.
- **Debug** on `/plans` (everywhere but engup.co.il, where it takes `?debug`): a floating button that flips the two page versions, regular and launch (launch prices plus their banner, card lines and FAQ, until `LAUNCH_END`); a panel with a simulated date, the pending promises and a regular / launch price table. Display only.
- **Access per product:** `/api/access` returns the app and COBE apart (`productsOf`; an unknown older plan id opens both). The app layout opens on either; a module the plan lacks shows `Paywall` with `lock` (`routes/app/unit/[unitId]/module/[moduleId]/+layout.svelte`). `llmGuard` checks the product: the speak and chat activities (`/api/speak`, `/api/chat-speak`) are COBE.
- **Tables** (`server/db/schema.ts`, RLS on with no policies and no grants to the API roles, so the publishable key can't touch them): `coupons` (code, percent off, optional plan, max uses, expiry) and `orders` (one per checkout; `paid`/`free` with `access_until` ahead = access).
- **Access gate:** `/app` shows `Paywall.svelte` (redeem a code; plans link on web only, store apps can't link to outside purchases) while `/api/access` says no. Staff always pass. If the server can't be reached the app stays open (offline use).
- **Checkout** (`/checkout?plan=<id>&coupon=<code>`): sign up / in (the confirmation email returns to the same URL), apply a code (`/api/checkout/quote`), then `/api/checkout`. A 100% code completes at once (`free` order); access stacks on any remaining time. A paid total goes to `startPayment` in `server/payments.ts`, which returns null until a provider is wired (503 `payments-unavailable`). Wiring one: implement `startPayment`, add a webhook route that calls `completeOrder`.
- **Coupons:** `node --env-file=.env.local scripts/create-coupon.mjs <RANDOM-CODE> --percent 100 --max 50 --expires 2027-01-01` (no code = list with use counts). The repo is public: a 100% code is random, never a word, and needs `--max` and `--expires`. Tester link: `<web>/checkout?coupon=<code>`.
- **Migrations:** `npm run db:migrate` (needs `DATABASE_MIGRATE_URL`, the session pooler on 5432). Set `DATABASE_URL` (transaction pooler, 6543) on the host too.

## Group lessons (Daily)

One weekly group lesson for plans with the `lessons` product (`productsOf`: the group offer; staff pass). Video is Daily Prebuilt (daily.co), embedded in the app: no Zoom, no accounts or installs for students.

- **Schedule:** the `lessons` table, one row per lesson (start, minutes, cancelled). Staff edit it on `/lessons` (`/api/lessons/schedule`, staff-only), on the same month calendar: pick a day, add a lesson or a weekly series from it in Israel wall-clock time (DST doesn't shift it), move, resize, cancel or delete its lessons; the coming lessons are listed below. Dates are typed d/m/yyyy and 24h. Cancel keeps the row; delete is for mistakes. One group for now; several would need a `group` column.
- **Rooms:** one private Daily room per lesson (`lesson-<id>`), open from 10 minutes before the start to 30 after the end (`joinWindow`, `$lib/liveLesson.ts`); `ensureRoom` (`server/daily.ts`) creates it on the first join, or moves its window if the lesson moved.
- **Lessons screen** (`/app/lessons`, the nav tab "שיעורים"): the next lesson (join button while open, else countdown and "ליומן"), a month calendar (`MonthCalendar.svelte`: Sunday first, a dot per lesson day, cancelled ones struck through, every day labelled in words), the chosen day's lessons and the latest recording. Home's card (`LiveLessonCard.svelte`) is the short version: when, and join or a link to the screen.
- **Joining:** `/app/lesson`, from the card or the screen while the lesson is open. The student types the name others will see (remembered on the device only); `/api/lessons/join` checks the plan and returns the room URL and a meeting token valid until the room closes; the page embeds the call (`?t=` token). No token, no entry, so access ends with the plan: nothing to sync or revoke. Daily gets a hash of the user id, never an email. Staff join as owners (record, remove people).
- **`/api/lessons` (GET):** `locked` (the card and screen link to `/plans`, web only) or `open` with the calendar's lessons (40 days back to 190 ahead, cancelled ones too) and whether there is a recording. 503 (card hidden) without Daily, the DB or a signed-in user.
- **Recordings:** the owner records to Daily's cloud from the call (after telling the students). `/api/lessons/recording` checks the plan and returns a link to the latest one, valid for an hour, asked on each click. The latest recording is cached 5 min per instance.
- **Security headers:** CSP `frame-src` and `Permissions-Policy` (`vercel.json`) allow `https://*.daily.co` for the camera, microphone, screen share and fullscreen.

### Turning it on

1. Create a Daily account; set `DAILY_API_KEY` on the host (server only).
2. `npm run db:migrate` (table `lessons`), then redeploy.
3. Add the lessons on `/lessons`.

## Waitlist

The home page CTAs (`$lib/site/JoinCtas.svelte`: waitlist or code, side by side) post an email to `/api/waitlist`: no account, stored lower-cased in the `waitlist` table (email + time only, users are minors). Duplicates are ignored, a honeypot field drops bots, and a daily cap (`DAILY_CAP`, 429) bounds what a script can write. Off (503) without `DATABASE_URL`. Read the list in Supabase's table editor.

## Progress sync

Progress follows the account (needs accounts and `DATABASE_URL`; otherwise it stays on the device). `localStorage` is the working copy; the `progress` table keeps one JSON row per key.

- **Synced keys:** `isSyncedKey` in `$lib/progressMerge.ts` (lessons, word deck, practice days, module location, last engagement, profile, my phrases, speaking stats, chat count, exam attempts and results). Theme, language, debug flags and the exam in-progress marker stay on the device; spoken-take audio never leaves it.
- **Writes:** stores save with `saveSynced(key, value)` (`$lib/progressSync.svelte.ts`), never `localStorage.setItem`, for a synced key. Pushed 3 s later in batches, and when the page is hidden. A store that holds the value in state registers `onSyncedChange(key, reload)`.
- **Merge** (`progressMerge.ts`, same code on client and `/api/progress`): never loses work. Max rounds per lesson, later review per word, union of days / phrases / results, newer `ts` / `submittedAt`; profile and last engagement keep the newer copy (`at`, the device clock). `{ replace: true }` overwrites (debug reset).
- **Sign-in:** pull, merge, push what differs. On a device the account used before, the app opens at once and merges in the background; on a new one it waits for the pull (max 4 s). Another account signing in on the device clears the previous one's local progress first (`progress-owner`).
- **Limits** (`/api/progress`): known keys only, 100 keys a request, 100 KB a value, 1 MB a body, 400 rows per user.
- **Renaming a lesson or exam id** (`legacyIds.ts`) now also needs the same rename on the `progress` rows.
- New synced key: add it to `isSyncedKey` and give it a merge in `mergeFor` (else newer copy wins).

## Install and daily reminder (web)

The site installs as a home-screen app (PWA) and sends one push reminder a day, at the hour the student picks. Web build only (`MOBILE_BUILD` hides it and skips the service worker).

- **Install:**
  - `static/manifest.webmanifest` plus the icons in `static/icons/` (rendered from the logo; re-render if the logo changes). `start_url` is `/app`.
  - `$lib/install.svelte.ts` keeps Chrome/Edge's one-time install prompt.
  - The student guide is `/app/install`: one tap where the browser offers it, otherwise steps per device (iPhone, Android, computer). Settings > practice links to it until the app is installed.
- **Service worker** (`src/service-worker.ts`): push and notification click only, no offline cache.
- **Reminder:**
  - Settings > practice > "תזכורת יומית" (`ReminderRow.svelte`, also on the streak screen and the install screen once installed). This device's push subscription is the on/off state; `/api/reminders` saves it (POST) or drops it (DELETE), max 5 devices per account.
  - Hour: once on, a picker (07:00-22:00 Israel time, default 17:00). Kept per device (`remind_hour`, and `localStorage` for display); changing it re-POSTs the subscription.
  - Endpoints are limited to the browsers' push services (`server/push.ts`, no SSRF).
  - Sign-out and account deletion drop it.
- **Send:** a GitHub Actions schedule (`.github/workflows/reminders.yml`, hourly at :05; Vercel Hobby crons are daily only) calls `/api/cron/reminders` (public by name, checks `CRON_SECRET`, fails closed).
  - Sends to devices whose hour has come, up to 2 hours late (GitHub schedules can lag or skip a run). Skips students whose synced `activity-days` already has today (Israel date), and sends at most once a day per device.
  - Expired subscriptions (404/410) are deleted. A reminder not delivered within 4 hours is dropped.
- **Per device** (`ReminderStatus`): the reminder row explains what this device needs instead of offering a switch that can't work. On iPhone, push works only in the installed app (iOS 16.4+): not installed means an "להתקנה" button (the browser's install dialog where it has one, else the guide), installed but older means "update iOS". A social app's in-app browser (Instagram, TikTok...) gets "open in Safari / Chrome", and the guide says the same. On the iPhone tab, the guide notes that reminders need the install.

### Turning it on

1. `npx web-push generate-vapid-keys`. Set `VITE_VAPID_PUBLIC_KEY` (public) and `VAPID_PRIVATE_KEY` (server only) in `.env.local` and on Vercel.
2. `CRON_SECRET` (long random string) on Vercel and as a GitHub repo secret (the workflow sends it).
3. `npm run db:migrate` (table `push_subscriptions`).
4. Redeploy. Until the keys are set, the reminder row is hidden and the routes answer 503.

## Feedback reports

The "משוב" tab on every `/app` screen (`FeedbackButton.svelte`) opens a report sheet. Signed out it's a mail link to `support@engup.co.il`; signed in it's a form:

- **Sent:** the text, the page URL, the lesson / exam screen (`$lib/screenContext.svelte.ts`, set by LessonRunner and QuizRunner), viewport, UI language and an optional screenshot.
- **Screenshot:** taken when the sheet opens (`$lib/screenshot.ts`, `modern-screenshot`, loaded on first use). It captures the full-screen overlay if one is open (lesson, exam), else the visible part of the page. Elements marked `data-no-screenshot` (the tab, the sheet) are left out. JPEG, max 1280 px wide.
- **`/api/feedback`:** signed-in only. Emails the report through Resend (`RESEND_API_KEY`, sender `team@engup.co.il`, reply-to the student) to `support@engup.co.il`, which ImprovMX forwards to the team's Gmail. Template: `server/feedbackEmail.ts`, all client text escaped.
- **Limit:** 5 an hour per user, in memory (per instance); nothing is stored. Off (503) without `RESEND_API_KEY`.
- Testers' WhatsApp group: `TESTERS_GROUP` in `$lib/support.ts`, shown to signed-in users.
- Tester phase (`TESTER_PHASE` in `$lib/support.ts`): `TesterWelcome.svelte` greets each tester once per device, after onboarding: a test version, the feedback button, AI can err, the group shows phone numbers.

## Word-card images

Public Supabase Storage bucket `vocab-images`. Content keeps `/vocab-images/<file>`; `lesson-screens/vocabImage.ts` maps it to the bucket URL. `/edit` uploads go straight to the bucket (live at once). Bulk copy: `node --env-file=.env.local scripts/upload-vocab-images.mjs <folder>`.

