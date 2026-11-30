# Handoff: group lessons on Zoom (if we switch back)

The app runs the group lessons on Daily (`docs/platform.md`, "Group lessons (Daily)"). There is no Zoom code in the app. This file is what to set up and build to move them to Zoom.

Full working code: commit `cc621af7` (`git show cc621af7:<path>`): `front/src/lib/server/zoom.ts`, `front/src/routes/api/lessons/+server.ts`, `front/src/routes/api/cron/lessons/+server.ts`, `front/src/routes/api/account/+server.ts`, `front/src/lib/dashboard/LiveLessonCard.svelte`, `front/drizzle/0013_zoom_registrants.sql`.

## Why Daily, and what Zoom needs

- **Paid Zoom only.** On a free (Basic) account, adding a registrant fails: HTTP 400 "Only available for paid users". Free also caps a meeting at 40 minutes, and only records to the host's computer. Pro is about $17 a month.
- Students leave the app: the meeting opens in Zoom (app or browser tab).
- Access ends with the plan only when a cleanup job runs (hourly), not on every join.
- Daily: free up to 10,000 participant-minutes a month, embedded in the app; a card on file only for cloud recording.

## Zoom account setup (teacher's Pro account)

1. One recurring meeting, weekly, fixed time (a "no fixed time" meeting has no schedule to read). Zoom caps the occurrences: renew it when they run out.
   - Registration required: register once, attend any. Approval: **manual** (we approve ours through the API; anyone else stays pending). Registration emails to registrants off.
   - Waiting room on, passcode on, no join before host, screen share host only, no private chat between participants, auto-recording off.
   - Cloud recording sharing: passcode protected, never public; auto-delete after 30 days (Pro has 5 GB).
2. Zoom App Marketplace, same account: a **Server-to-Server OAuth** app, activated, with only these scopes:
   - `meeting:read:meeting:admin`
   - `meeting:write:registrant:admin`
   - `meeting:delete:registrant:admin`
   - `cloud_recording:read:list_recording_files:admin`
3. Env (server only, Vercel Production): `ZOOM_ACCOUNT_ID`, `ZOOM_CLIENT_ID`, `ZOOM_CLIENT_SECRET`, `ZOOM_MEETING_ID` (digits, no spaces). Never paste the secret into a chat; if it was, regenerate it.

## How it worked

- **Token:** `POST https://zoom.us/oauth/token?grant_type=account_credentials&account_id=<id>` with Basic auth (client id:secret). Cache it until a minute before `expires_in`.
- **Register** (first time, after the student types a name): `POST /v2/meetings/<id>/registrants` `{ email, first_name: name, auto_approve: true }` returns `registrant_id` and a personal `join_url`. The email is an alias per user, never the real one: `s-<first 20 hex of sha256(userId)>@lessons.engup.co.il` (no mailbox). The same alias returns the same registration, so a double submit is safe.
- **Store** in table `zoom_registrants` (server-only, RLS on, no grants): `user_id` uuid primary key, `registrant_id`, `join_url`, `display_name`, `created_at`. Add `DELETE FROM public.zoom_registrants WHERE user_id = OLD.id;` to `app_private.purge_user_data()`.
- **Schedule and recording:** `GET /v2/meetings/<id>` (its `occurrences`, skip `status: deleted`; else `start_time` + `duration`) and `GET /v2/meetings/<id>/recordings` (404 until one exists; use `share_url` + `password`). Cache 5 minutes per instance.
- **Access ends:** an hourly cron (`.github/workflows/reminders.yml`, `CRON_SECRET`, named in `PUBLIC_APIS`) deletes the registration of anyone with orders but no active `lessons` product: `DELETE /v2/meetings/<id>/registrants/<registrant_id>` (404 counts as done), then the row. A registrant with no orders at all is staff: kept. Account deletion does the same, best effort.
- **The card:** `locked` (plans link), `needs-name` (name form), `ready` (next lesson, join link from 10 minutes before to 30 after, `.ics` that links to `/app`, never to Zoom, latest recording with its passcode).

## Moving back, today

- The schedule now lives in our `lessons` table (staff `/lessons`). Keep it, and either create a Zoom meeting per lesson from it, or mirror the Zoom recurring meeting as above and hide `/lessons`. The first keeps one schedule screen; the second lets the teacher run it all in Zoom.
- Replace `server/daily.ts` and the join / recording routes; `/app/lesson` (embedded call) becomes a link out.
- Privacy and terms copy: name Zoom instead of Daily (`he.ts` privacy providers and "שיעורים עם מורה"), and the plans copy.
- CSP / `Permissions-Policy` for `*.daily.co` can go.

## Checks

| # | Do | Expect |
|---|---|---|
| 1 | Admin on `/app`, enter a name | Card shows the next lesson; Zoom lists one approved registrant under that name with an `@lessons.engup.co.il` email |
| 2 | Start the meeting; click join | Zoom opens; the student waits in the waiting room under the typed name |
| 3 | Register through the public meeting link with a made-up name | Stays pending; never reaches the waiting room |
| 4 | Account without the lessons plan | No join; plans link |
| 5 | Expire a test order, run the cleanup | `{"removed":1}`; the old link stops working; staff registrant stays |
| 6 | Cloud-record, end, wait for processing (cache up to 5 min) | Card shows the recording and passcode |
| 7 | Move one occurrence, delete another | Card follows within 5 minutes; the deleted week is skipped |
