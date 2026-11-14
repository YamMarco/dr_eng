# Handoff: group lessons on Daily, testing

Design and setup: `docs/platform.md`, "Group lessons (Daily)". Branch `worktree-daily-lessons`; not tested against Daily yet.

## Setup

1. Daily account (free: 10,000 participant-minutes a month), domain `engup.daily.co`. Recording needs a card on file: without one, rooms and calls work, the record button doesn't.
2. `DAILY_API_KEY` in `.env.local` (and Vercel when merging).
3. `npm run db:migrate`: 0016-0017 are applied (`lessons` exists). An empty `zoom_registrants` was recreated by hand so main's Zoom code keeps working; 0018 drops it. Run migrate again only after this branch is deployed.

## Checks

| # | Do | Expect |
|---|---|---|
| 1 | Admin: settings > לוח שיעורים, pick today on the calendar, add a lesson starting in 5 minutes, 30 min, 3 weeks | 3 dots on the calendar, same Israel time each week |
| 2 | Move one, cancel one, delete one | Calendar and list follow; the cancelled day is struck through |
| 3 | Student: home card, then the "שיעורים" tab | Card: when + "לוח השיעורים". Screen: next lesson, calendar, day's lessons, "ליומן" |
| 4 | From 10 min before: "הצטרפות לשיעור" > name > כניסה | Call opens inside the app; camera / mic prompt; name shown in the call |
| 5 | Same on a phone (Safari iOS, Chrome Android) | Works in the browser, no app install |
| 6 | Admin joins | Owner controls (record, remove) |
| 7 | Second account without the lessons plan | Card and the "שיעורים" tab show the offer with the plans link; POST `/api/lessons/join` is 403 |
| 8 | Join after the window | 409 "השיעור עוד לא פתוח" |
| 9 | Record, leave, wait for processing (up to 5 min cache), reload the "שיעורים" tab | "צפייה בהקלטה" opens the video in a new tab |
| 10 | Built site (`npm run build && npm run preview`) | No CSP / permissions errors in the console with the call open |

## Open

- Prebuilt's UI language: English by default; check whether Hebrew is offered (room/token `lang`).
- `Permissions-Policy` uses `https://*.daily.co`. If a browser ignores the wildcard (no camera inside the frame), use the account's exact domain.
- The name is not unique or verified: the teacher can remove someone from the call.
- Plans still call the teacher's share `zoom` (`plans.ts`, orders); rename separately if wanted.
- Test order: `cheatchat14@gmail.com` has a free `group-month` order (id `59d1dcc4-034d-4992-86f0-2ee2e871685e`, until 21/11/2026). Delete it after testing.
