# Handoff: group lessons on Daily, testing

Design and setup: `docs/platform.md`, "Group lessons (Daily)". Live on `main`; basic joining checked with two accounts, hosts and closing not yet. Zoom instead: `zoom-setup.md`.

## Setup (done)

- Daily account, domain `engup.daily.co`, card on file (recording works). Free: 10,000 participant-minutes a month.
- `DAILY_API_KEY` in Vercel (Production, Preview).
- Before real students: delete the test lessons on `/lessons`, end the test order (below), mark the teacher (`scripts/set-teacher.mjs <email>`).

## Checks

| # | Do | Expect |
|---|---|---|
| 1 | Host on `/lessons`: add a lesson starting in 5 minutes, 30 min, 3 weeks | 3 dots on the calendar, same Israel time each week |
| 2 | Teacher-only account (not staff): "שיעורים" tab | "ניהול לוח השיעורים" opens `/lessons`; settings has no staff section |
| 3 | Student joins first | Name form says they'll wait; Daily's waiting screen; mic and camera off |
| 4 | Teacher joins | Straight in as "🎓 מורה · <name>"; sees the student knocking, lets them in |
| 5 | Teacher: mute the student, then "mute all" if offered; remove someone | Works from the people list |
| 6 | Student tries to share the screen | No share button; the teacher can share |
| 7 | Staff (not teacher) joins too | Straight in, plain name, same controls; both can share at once? note it |
| 8 | Host: record, stop | "צפייה בהקלטה" on the tab after processing (up to 5 min cache) |
| 9 | Host: "סיום השיעור לכולם" > ביטול, then again > כן | Cancel keeps the call; yes: everyone out, host sees "השיעור הסתיים", the student's screen follows within 15 s |
| 10 | Student clicks join again | "השיעור הסתיים. נתראה בשיעור הבא."; the card and tab show next week |
| 11 | Same on phones (Safari iOS, Chrome Android) | Works in the browser, no install |
| 12 | Account without the plan | Offer with the plans link; POST `/api/lessons/join` is 403 |

## Open

- `Permissions-Policy` uses `self` + `https://*.daily.co` (without `self` the frame gets no camera or screen share). If a browser ignores the wildcard, use the account's exact domain.
- The name is not unique or verified; only the teacher mark is. A host can remove anyone.
- Test order: `cheatchat14@gmail.com` has a free `group-month` order (id `59d1dcc4-034d-4992-86f0-2ee2e871685e`, until 30/12/2026). End it after testing: `update orders set access_until = now() where id = '59d1dcc4-034d-4992-86f0-2ee2e871685e';`
