# UX principles

The product decisions every student-facing screen follows. Authoritative over generic
guidelines (see `.claude/skills/ui-review`). Each rule is either **[decided]** (agreed with
the product owner) or **[evidence]** (backed by the research in the last section).

## 1. Who and what for

- Israeli high-school students preparing for the English Bagrut, 4 or 5 units. The goal is
  to be their main study source, not a supplement. **[decided]**
- What the student should feel: *I know where I stand, I know what to do next, and I can see
  myself getting better.* Calm control, not hype. **[decided]**
- Teenagers: never childish, never condescending. **[decided]**

## 2. Tone

- A calm, warm coach - with real fun on top, not instead. **[decided]**
- Wholesome doesn't mean soft. The app trains students to **handle pressure**, in the UI and
  in the content: real exam conditions, framed as training, never avoided. **[decided]**
- Pressure framing: stress is presented as the body getting ready, which helps performance -
  not as something to calm down or ignore. **[evidence: stress reappraisal]**
- Celebrate real progress; never shame, never add fake urgency. **[decided]**
- Address the student in plural (`לכם`, `סיימתם`, `מתחילים`). **[decided]**

## Motion and feedback

- **Every interaction answers back, and every screen moves.** Entrances, press states,
  animated numbers and bars, a reward on every success, visible waiting states. This is a
  requirement on every screen, not polish - the full checklist is in the `ui-review`
  skill. **[decided]**
- Rewards celebrate; failures stay calm (blue-grey, "almost", never red or shaking).
  **[decided + evidence: informational feedback beats pay-offs, see section 5]**
- Motion never delays the next action and respects reduced-motion. **[decided]**
- Right / wrong answers on the spot also play a short sound, on by default, one switch in
  settings. **[decided]**

## 3. The core loop

learn (lesson) -> practice (words) -> **prove (exam)** -> see where you stand -> work on what's weak.

- **Exams are first-class**: always visible (the best score sits on every module tile) and
  always one tap away, in real conditions (timer, grade, no feedback until submit).
  **[decided]**
- **One exam mode**: start, submit, get feedback; after a successful submit it's locked
  for 24h (review stays open). No separate practice run. **[decided]**
  Reading exams of modules C and G add one choice on the start screen: tap-to-translate help
  (practice, extra support, or exam simulation with none), kept on the device and fixed for the
  attempt. **[decided]**
- **But they're only *suggested* when the student is ready:** an exam left open, or at least
  75% of the module's lessons done (`EXAM_READY` in `dashboard/data.ts`). A student far
  from finishing the lessons is never pushed to an exam; the opening exam is an optional
  row, not a recommendation. **[decided]**
- Retrieval and spacing beat rereading: prefer a question over another reading screen;
  return to material in spaced intervals. **[evidence: Dunlosky]**
- Every screen has **one obvious next step**, and no screen is a dead end - finishing
  something always offers what comes next. **[decided]**

## 4. Devices

- Both desktop and mobile, by design. **[decided]**
- Desktop = `lg` (1024px+): the bottom nav becomes a slim top bar (`NavBar`), page columns
  widen via the `app-col` / `app-wide` utilities in `layout.css` (never a raw `max-w-lg`),
  and passage screens go two-pane (passage beside its questions). Phone layout is the
  base; desktop only adds `lg:` rules. **[decided]**
- Exam passages on desktop: each passage opens in **reading mode** (the passage alone, larger,
  with a "next" button to its first question); the book icon in the question row toggles it,
  and any other navigator item leaves it. Side by side, a handle on the seam between question
  and passage tucks the passage away; that choice is kept for the whole sitting. **[decided]**
- **Writing** (essays, long answers) is steered to the desktop. **Short tasks** (words,
  reading questions, reviews) fit the phone. A phone user who reaches a writing step gets
  the note plus a phone-sized alternative, never a block. **[decided]**

## 5. Motivation and gamification

- **Feedback that informs beats rewards that pay.** Points or rewards for simply doing a task
  undermine intrinsic motivation; feedback about competence doesn't. **[evidence: SDT]**
- **No XP.** Without social comparison (ruled out) it's a meaningless number. **[decided +
  evidence: badges/points show little learning effect]**
- **No leaderboards or comparison** between students - it feeds anxiety. **[decided]**
- **Progression is the lever:** levels, mastery (gold lessons), visible paths. **[evidence:
  the learning gain in gamified courses came from levels]**
- **Consistency:** a weekly goal (4 of 7 days, Sunday to Saturday), not a fragile daily
  streak. Shown on home; rewards and badges for it are planned.
- **Badges:** a few, for meaningful milestones - first full timed exam, a section mastered,
  finishing an exam without leaving early, coming back after a break. *(planned)*

## 6. Monetization

- **No ads.** The app needs an active plan, bought or given with a promo code. **[decided]**

## 7. Home and the module page

Two levels, so no screen has to hold everything: **home is concise and entices; the module
page holds the detail and the actions.** Each fact lives in exactly one place. **[decided]**

**Home** (one screen on a phone, no scrolling - checked down to 360x640):

- **Continue card** on top: one tap back into the latest thing done in any module (an exam
  left mid-way, words still due, else that module's next lesson). The screen's one bold
  element - a deep sage card with a white play button, ringed by the lesson's rounds done -
  so it reads as "the way back in". A new student gets the same card as "מתחילים" into the
  first lesson. On desktop a "המשיכו" button sits at its end. **[decided]**
- **One row per Bagrut module** (each module is an exam): the **exam nugget** (best score
  with a tier icon - trophy 85+, check 60+, target below, a calm blue-grey and never red -
  plus a dot per exam, filled once taken; dashed "טרם" before the first exam, "בקרוב" with
  no exams yet), a bar for lesson progress with a notch where exams become worth taking,
  and **one hook line**: the reason to open the module. **[decided]**
- **Hooks**, in priority: an exam left open > an exam worth taking now > words due today
  > "N lessons until you're ready for the exam" (the goal-gradient) > a plain invitation.
- Rows on phone and tablet (a hook needs width); on desktop (`lg`) the rows become equal-height
  vertical tiles, three across, so the hook wraps instead of truncating. **[decided]**

**Module page** (`/app/unit/<level>/module/<id>`), **the same order for every module**:

1. **One big card**: the next step - an exam when it's advised (see section 3), else the
   module's next lesson.
2. **Exams** row (muted "coming soon" when the module has none yet) with the nugget.
3. **Vocabulary**, **Reading**, **Writing** rows with progress, in that order; a skill the
   module doesn't train is simply absent. Vocabulary is module E's word engine, or for C its
   vocabulary section; sections are tagged with `skill` in `sectionMeta`. On a phone the
   writing row notes it's better on a computer.
   COBE instead: a lessons card with a row per exam part (חלק א׳ / ב׳ / ג׳), then its own
   speaking card (AI chat, recording practice); each card has a small muted heading. From
   `md` it is two columns: lessons | exams and speaking.
4. A link to the full lesson path.

Keep the page to one phone screen where possible (checked at 360x640).

## 8. Accessibility

- **Built as we go, not in a later pass:** every screen we build or change meets
  IS 5568 / WCAG 2.0 AA for what it touches. **[decided]**
- What a touched screen needs:
  - Reachable by keyboard, with a visible focus ring (`focus-visible`).
  - Every input has a label; every meaningful image an `alt` (a word card: the word).
  - Right / wrong never by color alone: an icon or a word too.
  - Dialogs and overlays: `role="dialog"`, `aria-modal`, focus moves in, Esc closes.
  - Text contrast at least 4.5:1 (3:1 for large text), in both themes.
  - English text gets `lang="en"` (screen readers switch voice); never block zoom.
  - Status changes (grading done, saved) announced in a live region.
- Listening and speaking tasks get a written alternative where the task allows.
- Fixed a known gap? Update "מה עוד לא נגיש" in i18n `legal.accessibility` (`front/src/lib/i18n/locales/he.ts`, live at `/accessibility`).

## Evidence

| Finding | Source | Strength |
|---|---|---|
| Practice testing and distributed practice are the two highest-utility study techniques; rereading and highlighting are low. | Dunlosky et al. (2013), *Psychological Science in the Public Interest* 14(1) | Strong: large review, many contexts |
| Task-contingent rewards undermine intrinsic motivation (d ≈ -0.28 to -0.40); informational positive feedback doesn't. | Deci, Koestner & Ryan (1999), *Psychological Bulletin*, 128 experiments | Strong |
| Gamification has a small-to-medium effect on learning (g ≈ 0.46). | Huang et al. (2020) meta-analysis, 30 studies | Moderate |
| In gamified programming courses, the gain (d ≈ 0.4) came mainly from levels; badges, points, avatars and leaderboards showed no significant effect. | Multi-level meta-analysis, ISCTE repository (hdl.handle.net/10071/29213) | Moderate, one domain |
| Framing stress as helpful before an exam lowered anxiety and raised scores. | Jamieson et al., University of Rochester (2021-2022) | Promising: small samples |
