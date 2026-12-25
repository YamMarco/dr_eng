# Platform: web, mobile, accounts

One SvelteKit codebase (`front/`), two build targets.

## Routes

| Path | What | Web | Mobile |
|---|---|---|---|
| `/`, `/about`, `/plans`, `/schools`, `/privacy`, `/terms`, `/accessibility` | `routes/(site)` - public pages, pre-rendered (`/schools`: organizations page, hidden - returns 404, unlinked; organizations email us from the /plans card) | yes | redirects to `/app` |
| `/checkout` | `routes/(site)/checkout` - client-only (needs the session) | yes | redirects to `/app` |
| `/app/...` | `routes/app` - the student app, client-only (`ssr = false`) | yes | yes (the whole bundle) |
| `/edit`, `/edit-exam`, `/edit-words`, `/vocab-images`, `/voice-check` | `routes/(admin)` - authoring tools and the staff check of the recorded vocab voices | yes | redirects to `/app`, links hidden |
| `/lessons` | `routes/(admin)/lessons` - staff schedule of the group lessons (see "Group lessons") | yes | redirects to `/app`, link hidden |
| `/api/...` | server routes | yes | absent - the app calls the web deployment |

Home page (`/`) and About photos: files in `front/static/home/`, used by the components in `$lib/site/home/` and the pages.

Old app URLs (`/unit/...`, `/settings`, `/streak`) 308 to `/app/...` (`hooks.server.ts`).

## Builds

- **Web:** `npm run build` - `adapter-auto` (picks Vercel/Netlify/Cloudflare on the host). Security headers and the install command (`npm ci`) are in `front/vercel.json`; the CSP (built pages only) in `vite.config.ts` - a new external origin (fonts, CDN, analytics) must be added there.
- **Mobile:** `npm run build:mobile` (`vite build --mode mobile`) - `adapter-static` SPA in `build-mobile/`.
  - `$lib/platform.ts` `MOBILE_BUILD` is the compile-time switch.
  - `.env.mobile` (committed, public values only) sets `VITE_API_BASE` to the web deployment (`https://www.engup.co.il`).
- The public hosts are `www.engup.co.il` and `dev.engup.co.il` (staging): `front/vercel.json` 308-redirects `dr-eng-five.vercel.app` there (Turnstile only allows the real domain). Point webhooks and callbacks at engup.co.il, never vercel.app.
- **All calls to our server go through `apiFetch` (`$lib/api.ts`):** base URL + the session's bearer token.
- **CORS:** every non-staff API accepts the mobile webview origin (`APP_ORIGINS` in `hooks.server.ts`, `https://localhost`).

## Environments and release

**Until further notice: `dev` is paused.** Code and content go straight to `main` (production): commit and push to `main`, edit content on `www.engup.co.il/edit` (with the password). Don't edit on `dev.engup.co.il`. The flow below applies again when the owner says so.

| Branch | Site | What |
|---|---|---|
| `dev` | `dev.engup.co.il` (Vercel preview, branch domain) | staging: code merges here and content is edited here (`GITHUB_BRANCH=dev`); `noindex` (`front/vercel.json`) |
| `main` | `www.engup.co.il` | production: changes only by a release |

- **Code:** short feature branches -> `dev`. Never push to `main` directly.
- **Content:** edited on `dev.engup.co.il/edit`; every save is a commit on `dev`.
- **Release (Yam only):** check dev, then a GitHub PR `dev` -> `main`, merge. Rollback: Vercel "Instant Rollback".
- **Production editor is locked:** on production (`VERCEL_ENV=production`) a git-committing save (`/api/content-edit`, `/review`, `/rules`) also needs `CONTENT_EDIT_PASSWORD` (ASCII, header `x-edit-password`, 423 otherwise; unset = always locked). The editor asks for it in a dialog (`content-edit/unlock.svelte.ts`). A save there commits to `main`, so after one: merge `main` into `dev`.
- **One database for both:** staging writes real rows; test with a staff/test account. A migration hits production at once, so it must work with the code already live (add, never rename/drop before the release).
- **Env vars:** server secrets are Production + Preview (`GITHUB_TOKEN/OWNER/REPO`, `DATABASE_URL`, `AI_GATEWAY_API_KEY`, `RESEND_API_KEY`, ...). `GITHUB_BRANCH` is set only for production (`main`) and Preview branch `dev` (`dev`); `server/github.ts` has no fallback, so other previews can't commit. All previews, `dev.engup.co.il` included, need a Vercel login (Hobby: team members only); staff without a Vercel seat edit on production with the password until the Pro plan.
- **External allow-lists include `dev.engup.co.il`:** Turnstile hostnames, Supabase Auth redirect URLs.

## Tests and CI

- **Unit** (`front/tests/*.test.ts`, `npm test`, Node's test runner): content shape and rules, grading and exam lock, plans and refunds, progress merge, word lists, guided-solution scripts. Rebuilds the lesson meta first.
- **Types and lint:** `npm run check`, `npm run lint` (Prettier + ESLint; `@shadcn/lint` rejects colors that are not tokens, except in the staff editors). `npm run verify` = lint + types + unit tests; run it when merging a branch, not for every change.
- **Browser** (`front/e2e/`, Playwright): `npm run e2e` (phone + desktop projects: smoke, journeys, exams, settings, words, robustness), and on demand `e2e:content`, `e2e:persona`, `e2e:accounts`, `e2e:realai` (real AI calls, never in CI).
- **CI** (`.github/workflows/ci.yml`, every PR and push to `main`): `npm test`, `npm run check`, `npm run lint`, `npm run e2e` in `front/`, plus the staff panel's own checks. The hourly reminder job is `reminders.yml`.

## Accounts (Supabase Auth, email + password)

Off until the env vars are set; the app then runs open, as before. Once set:

- `/app` shows the login screen until there's a session (`$lib/auth.svelte.ts`, `LoginScreen.svelte`): sign in, sign up, forgot password. Sign-up requires one checkbox (terms, privacy, 18+ or a parent agrees); its time is saved as `terms_accepted_at` in the user's metadata.
- **The email only verifies.** Sign-up and password reset send a link; everyday sign-in is email + password. Links open in a browser and point at the web deployment (`VITE_API_BASE` from the mobile app, else the current origin) + `/app`. A reset link lands on `/app` in "choose a new password" mode.
- The phone-code (OTP) sign-in is a disabled mockup (`OTP_ENABLED` in `LoginScreen.svelte`), not wired to anything.
- **Roles:** staff have `app_metadata.role = "admin"` (set only with the secret key: `node --env-file=.env.local scripts/create-admin.mjs <email>...`, passwords to `front/admin-users.local.txt`). `auth.isAdmin` gates the editing links, the `/edit`, `/edit-exam`, `/edit-words` and `/vocab-images` pages, the debug tools and the settings developer section (debug toggle + a new-tab link to the staff panel, `docs/ops.md`; imported on demand, so a non-admin never downloads it); `/api/content-edit/*` returns 403 to non-staff. The task board and staff dashboard live on the staff panel. With accounts off, everything stays open (dev).
- Every `/api` route needs `Authorization: Bearer <token>`, otherwise 401, except the hourly jobs named in `PUBLIC_APIS` (`hooks.server.ts`): `/api/cron/reminders`, `/api/cron/renewals`, each checking `CRON_SECRET` itself (fails closed). `hooks.server.ts` matches on `event.route.id`, never the raw path (`/api/%67rade` routes to `/api/grade`), and handlers check `locals` again.
- **LLM spend guard** (`server/llmGuard.ts`, on `/api/grade`, `/api/speak`, `/api/cobe/grade`, `/api/chat-speak`, `/api/ocr`): outside dev, accounts and `DATABASE_URL` on and a signed-in user (fails closed, so a preview without a DB has no LLM); with billing on, a plan with the route's product (402 otherwise; staff pass); caps from `server/llmLimits.ts` (same for every user, days reset at Israel midnight), counted in `llm_usage` per user, day and activity: a daily cap per user per activity (lesson, exam, ocr, speak, chat; exam grading is capped too, since the retake lock trusts the client's quiz id and attempt; 429, the UI shows a Hebrew "quota used up today" per activity), an app-wide daily cap (503) and a monthly COBE cap per user (429); a per-instance burst limit. `llmRoute` charges the activity of the parsed request.
- **Exam retake lock** (24h; review stays open). One exam mode: start, submit, get feedback, then locked: an attempt's open answers go to `/api/grade` in one `exam` request, a part per reading passage with open answers, per essay, and in a literature exam (D, F) per exam part with every open answer (part ids from the exam content, `quiz/examParts.ts`; any other part or exam is a 400). Each part is graded once per attempt and stored in `exam_attempts.grades`; a retry grades only the missing parts and is charged only for them. The attempt is done when every part of a request came back graded (`server/examLock.ts`). `/api/grade` refuses a new attempt within 24h of a done one, or of an unfinished one's first graded part (`examLocked`, `quiz/retake.ts`); the exam page hides start (from the synced attempt, unless a grade failed). Staff are exempt.
- **COBE exam** (`server/cobe.ts`, `lib/cobe/`): part by part, a part locks when the student moves on. Each set's takes stay on the device (IndexedDB, cleared on submit and sign-out); the newest is uploaded (`PUT /api/cobe/audio`) to the private `cobe-audio` bucket as the set's cloud copy, and `cobe_sessions` holds the part, Part A's topic and the server's start time, so any device continues on the same clock (`/api/cobe/session`). Submit: the student picks a take per set (time-out: the newest), the picked ones become the cloud copies, `/api/cobe/grade` grades the sets of 20 s and more (activity `speak`, one call per set) into `exam_attempts` (the 24h lock), then deletes the audio and the session. Part C is graded against the clip's text (the video screen's `transcript`, never shown). An uploaded clip lives in the private `cobe-clips` bucket; the session sends short-lived links to it. Draft exams are invisible to students. Time out with the exam open: auto-submit. Time out while away (not submitted): the next visit expires it - an unfinished attempt in `exam_attempts` (no grades, the 24h lock from the end of its time), audio and session deleted, recorded as "לא הוגש". All COBE routes check `COBE_OPEN` and the COBE plan.
- **Settings > account:** sign out, and delete account (`DELETE /api/account`, which uses the secret key). Deleting removes the user, its progress, LLM usage, exam attempts and push subscriptions, and clears this device; orders stay (purchase records for tax law).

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
- **Offers:** עצמאי (the app), קבוצתי (+ the weekly group lesson, featured, anchored against a tutor's `TUTOR_HOUR`) and COBE alone. Ids: `<offer>-<month|pack3|pack6>`. Each product (the app plan, COBE) is its own order and subscription; COBE costs `COBE_ADDON` while an app plan runs or is in the same checkout (`planById(id, pricing, withApp)`, `cart`). Longer cycles cost less a month, on both parts. The page shows each as a plain price, never as a discount.
- **Cycles:** a month, 3 or 6 months, all from the day of purchase; a new order stacks on the same product's remaining time only, which is also how extensions work.
- **Refund, renewal, installments, `GUARANTEE` rules:** `docs/policies.md`. `refundOf` in `$lib/refund.ts` counts months back from the order's `access_until`, so extensions and a pass's free months work; it and the terms change together.
- **Installments** (`INSTALLMENTS`, on): `maxPayments` passed to `startPayment`; shown on plans, checkout and the FAQ.
- **Price lists:** `regular` and `launch` (the group lessons at 80 a month on every cycle). The site charges `PRICING`; switching it is the only change needed to go live with the other list.
- **Debug** on `/plans` (everywhere but engup.co.il, where it takes `?debug`): a floating button that flips the two page versions, regular and launch (launch prices plus their banner, card lines and FAQ, until `LAUNCH_END`); a panel with a simulated date, the pending promises and a regular / launch price table. Display only.
- **Access per product:** `/api/access` returns the app and COBE apart (`productsOf`; an unknown older plan id opens both). The app layout opens on either; a module the plan lacks shows `Paywall` with `lock` (`routes/app/unit/[unitId]/module/[moduleId]/+layout.svelte`). `llmGuard` checks the product: the speak and chat activities (`/api/speak`, `/api/chat-speak`) are COBE.
- **Tables** (`server/db/schema.ts`, RLS on with no policies and no grants to the API roles, so the publishable key can't touch them): `coupons` (code, percent off, optional plan, max uses, expiry) and `orders` (one per checkout; `paid`/`free` with `access_until` ahead = access).
- **Access gate:** a signed-in user without an app plan (`/api/access` says no, a COBE-only plan too) gets the free version, not a wall. Staff always pass. If the server can't be reached the app stays open (offline use).
- **Free content** (`$lib/free.ts`, "גרסת ניסיון חינמית"): one list of free lessons (start of C reading and C vocabulary, start of E Part I) and the first `FREE_WORDS` words of a module's first word list. Never applies to COBE (its own plan). Rules for the list: no AI-graded screen in a free lesson (the AI routes refuse users without a plan, so the screen would stall) and every prerequisite of a free lesson is free. The gate is client-side, like the paywall: lesson content ships in the bundle.
  - **One mark for "locked by plan":** `PlanPill` (an inverted ink pill, lock + "במנוי"), always beside a visible title, never sage or gold. A lesson not reached yet keeps the plain grey lock.
  - **Where it shows:** the nav (a strip above the phone tabs, a pill in the desktop bar); home's module row in place of the hook when nothing there is free (`isModuleLocked`; the bars stay, so cards keep their shape); the module page's exams row and any skill row with no free lesson (`isSectionLocked`); a module with no free next lesson gets an upgrade card in the big-card slot; path nodes (section color, title, pill; `isLessonUnlocked` is false and "continue to next lesson" skips them); locked word lists. Each opens `UpgradeSheet`. The module's exam and chat pages, opened by URL, show `Paywall` (lock `free`).
  - A plan that ends drops to the free version: progress stays, done paid lessons lock.
- **Upgrade screens:** `UpgradeSheet` (what the subscription opens, the plans button, the code behind "יש לי קוד") and `Paywall` (full page) both use `RedeemForm` (activates in place). The plans link is web only: store apps can't link to outside purchases, so there only the code shows.
- **Checkout** (`/checkout?plan=<id>&cobe=1&coupon=<code>`; `cobe=1` adds COBE to an app plan): sign up / in (the confirmation email returns to the same URL), apply a code (`/api/checkout/quote`), then `/api/checkout` with `plans` (one id per product). One order per product, sharing `orders.checkout_id`; a coupon goes on one order (its plan, else the app plan). A 100% total completes at once (`free` orders). A paid total goes to `startPayment` in `server/payments.ts` once, which returns null until a provider is wired (503 `payments-unavailable`). Wiring one: implement `startPayment`, add a webhook route that calls `completeCheckout`.
- **Subscriptions:** per product, the latest-ending `paid` order (`subscriptions` in `billing.ts`); it renews unless `orders.renew_cancelled_at`. Settings "ניהול מנויים" (`SubscriptionSection`, shown while one runs): a row per product with its dates and cancel, "ביטול הכל" when 2+ renew; `/api/subscription` GET the list, DELETE `{ product: app | cobe | all }`. `/api/cron/renewals` (hourly, `reminders.yml`) emails the reminder via Resend 7 days before `access_until`, once per order (`renewal_reminded_at`). The renewal charge waits for the provider (`docs/handoffs/payments.md`).
- **Coupons:** `node --env-file=.env.local scripts/create-coupon.mjs <RANDOM-CODE> --percent 100 --max 50 --expires 2027-01-01` (no code = list with use counts). The repo is public: a 100% code is random, never a word, and needs `--max` and `--expires`. Tester link: `<web>/checkout?coupon=<code>`.
- **Migrations:** `npm run db:migrate` (needs `DATABASE_MIGRATE_URL`, the session pooler on 5432). Set `DATABASE_URL` (transaction pooler, 6543) on the host too.

## Group lessons (Daily)

One weekly group lesson for plans with the `lessons` product (`productsOf`: the group offer; hosts pass). Video is Daily Prebuilt (daily.co), embedded in the app: no Zoom, no accounts or installs for students. Daily's call screen is English only (no Hebrew `lang`).

- **Hosts:** staff (`role: admin`) and teachers (`app_metadata.teacher`, set with `node --env-file=.env.local scripts/set-teacher.mjs <email>`, `--remove` to undo; reaches the app on the next token refresh). One account can be both. Every host has the same powers: owner of the room (straight in, mute one or all, remove, let people in, share the screen, record) and closes the lesson for everyone. Every host shows as "🎓 מורה · <name>" (`teacherName`); the mark comes first and a typed name can't contain it.
- **Students:** start with the mic and camera off (everyone does), can't share the screen, and knock: they wait in Daily's waiting room until a host lets them in, so nobody talks before the teacher is there. A host who leaves without closing leaves the call running until the room closes.
- **Schedule:** the `lessons` table, one row per lesson (start, minutes, cancelled, ended). Hosts edit it on `/lessons` (`/api/lessons/schedule`, hosts only; teachers reach it from the "שיעורים" tab, staff from the staff panel), on the same month calendar: pick a day, add a lesson or a weekly series from it in Israel wall-clock time (DST doesn't shift it), move, resize, cancel or delete its lessons; the coming lessons are listed below. Dates are typed d/m/yyyy and 24h. Cancel keeps the row; delete is for mistakes. One group for now; several would need a `group` column.
- **Rooms:** one private Daily room per lesson (`lesson-<id>`), open from 10 minutes before the start to 30 after the end (`joinWindow`, `$lib/liveLesson.ts`); `ensureRoom` (`server/daily.ts`) creates it on the first join, or moves its window if the lesson moved.
- **Lessons screen** (`/app/lessons`, the nav tab "שיעורים"): the next lesson (join button while open, else countdown and "ליומן"), a month calendar (`MonthCalendar.svelte`: Sunday first, a dot per lesson day, cancelled ones struck through, every day labelled in words), the chosen day's lessons and the latest recording. Home's card (`LiveLessonCard.svelte`) is the short version: when, and join or a link to the screen.
- **Joining:** `/app/lesson`, from the card or the screen while the lesson is open. The student types the name others will see (remembered on the device only); `/api/lessons/join` checks the plan and returns the room URL and a meeting token valid until the room closes; the page embeds the call (`?t=` token). No token, no entry, so access ends with the plan: nothing to sync or revoke. Daily gets a hash of the user id, never an email.
- **Closing for everyone:** a host's call screen has "סיום השיעור לכולם" (with a confirm step). `/api/lessons/end` sets `ended` on the lesson first, then moves the room's close to 10 seconds ahead (Daily refuses a past one; it then removes whoever is left, waiting room too) and removes everyone in the call. A lesson is over when `ended` or past its window (`lessonOver`; time is never written): no join (410 "השיעור הסתיים"), the card and the tab move to the next lesson. The call screen checks `/api/lessons` every 15 s and swaps the call for "השיעור הסתיים" once its lesson ended.
- **`/api/lessons` (GET):** `locked` (the card and screen link to `/plans`, web only) or `open` with the calendar's lessons (40 days back to 190 ahead, cancelled ones too) and whether there is a recording. 503 (card hidden) without Daily, the DB or a signed-in user.
- **Recordings:** a host records to Daily's cloud from the call (after telling the students; needs the card on file in Daily, $0.0135 a recorded minute). `/api/lessons/recording` checks the plan and returns a link to the latest one, valid for an hour, asked on each click. The latest recording is cached 5 min per instance.
- **Security headers:** CSP `frame-src` and `Permissions-Policy` (`vercel.json`) allow `https://*.daily.co` for the camera, microphone, screen share and fullscreen. Each of these also lists `self`: a page can't hand a frame a permission it doesn't hold itself.

### Turning it on

1. Create a Daily account; set `DAILY_API_KEY` on the host (server only).
2. `npm run db:migrate` (table `lessons`), then redeploy.
3. Mark the teachers (`scripts/set-teacher.mjs`), then add the lessons on `/lessons`.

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

## Error monitoring (Sentry)

Org `anglit`, project `engup`, EU region (`de.sentry.io`). Errors only: no tracing, replay or user feedback.

- **Config:** `$lib/sentry.ts` (DSN, shared options); client init in `hooks.client.ts`, server init at the top of `hooks.server.ts` (adapter-auto doesn't support `instrumentation.server.ts`), plus `sentryHandle` and `handleError` there. `llmRoute` reports its 502s itself (an HttpError never reaches `handleError`).
- **Privacy (users are minors):** `dataCollection` turns off IP, cookies, headers, bodies, query strings, AI inputs/outputs and stack-frame variables; console breadcrumbs are dropped. The server tags the account id only (`Sentry.setUser({ id })`), never the email. Named in the privacy policy's providers list.
- **Environments:** `production` (www), `dev` (dev.engup.co.il / Vercel previews), `mobile`. The dev server, local previews and e2e/CI runs (`local`) send nothing.
- **Source maps:** made, uploaded and deleted from the build only when `SENTRY_AUTH_TOKEN` is set at build time (Vercel, sensitive); without it none are generated. Never on the mobile build.
- **CSP:** the ingest origin is in `connect-src` (`vite.config.ts`).
- **Alerts:** in the Sentry dashboard (email on a new issue).

## Feedback reports

The "משוב" tab on every `/app` screen (`FeedbackButton.svelte`) opens a report sheet. Signed out it's a mail link to `support@engup.co.il`; signed in it's a form:

- **Sent:** the text, the page URL, the lesson / exam screen (`$lib/screenContext.svelte.ts`, set by LessonRunner and QuizRunner), viewport, UI language and an optional screenshot.
- **Screenshot:** taken when the sheet opens (`$lib/screenshot.ts`, `modern-screenshot`, loaded on first use). It captures the full-screen overlay if one is open (lesson, exam), else the visible part of the page. Elements marked `data-no-screenshot` (the tab, the sheet) are left out. JPEG, max 1280 px wide.
- **`/api/feedback`:** signed-in only. Emails the report through Resend (`RESEND_API_KEY`, sender `team@engup.co.il`, reply-to the student) to `support@engup.co.il`, which ImprovMX forwards to the team's Gmail. Template: `server/feedbackEmail.ts`, all client text escaped.
- **Limit:** 5 an hour per user, in memory (per instance); nothing is stored. Off (503) without `RESEND_API_KEY`.

## Word-card images

Public Supabase Storage bucket `vocab-images`. Content keeps `/vocab-images/<file>`; `lesson-screens/vocabImage.ts` maps it to the bucket URL. `/edit` uploads go straight to the bucket (live at once). Bulk copy: `node --env-file=.env.local scripts/upload-vocab-images.mjs <folder>`.

## Voice

- Vocab words (word cards, spell-word, Module E decks) play recordings: public bucket `vocab-audio`, `<voice>/<key>.mp3` (slow = the same file at 0.75x, pitch kept), key from the word as spoken (`vocabAudio.ts`; `speechText.ts` drops markup and `(...)`), so content has no audio field. Voices: Kokoro `af_sky` / `am_adam` (US English, like the browser voice), picked in settings (`voicePref`, device only).
- Everything else, and a word without a recording, uses the browser's `speechSynthesis` (`speech.ts`).
- The engine runs only on the dev PC, never in the app or on Vercel. Its model lives in `C:\Users\yam\Documents\projects\SDK\kokoro\model` (files from github.com/thewh1teagle/kokoro-onnx releases). After adding words, from `front/`: `node --env-file=.env.local scripts/vocab-audio.mjs`. It compares the bucket with the app's word list (`scripts/vocab-words.mjs`), records only the missing words (`scripts/vocab-audio.py`, via `uv`) in a temp folder, uploads them and deletes the folder. No clips are kept locally; it also lists bucket clips no word uses any more.

