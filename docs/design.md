# Design

The product and visual decisions every student-facing screen follows. How to build and check
a screen against them: the `ui-review` skill. Each product rule is either **[decided]** (agreed
with the product owner) or **[evidence]** (backed by the research in the last section).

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

## 3. Motion and feedback

- **Every interaction answers back, and every screen moves.** Press states, animated numbers
  and bars, a reward on every success, visible waiting states, entrances in the app. A
  requirement, not polish; the checklist is in the `ui-review` skill. **[decided]**
- Rewards celebrate; failures stay calm (blue-grey, "almost", never red or shaking).
  **[decided + evidence: informational feedback beats pay-offs, see section 6]**
- Right / wrong answers on the spot also play a short sound, on by default, one switch in
  settings. **[decided]**
- The marketing site gets one orchestrated entrance per page, not a fade-up on every
  section; a section may run one small loop that shows its idea (a word fading and returning,
  a clock ticking, bars growing). **[decided]**
- Motion never delays the next action and respects reduced motion. No animation libraries.
  **[decided]**

## 4. The core loop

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

## 5. Devices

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

## 6. Motivation and gamification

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

## 7. Monetization

- **No ads.** The app needs an active plan, bought or given with a promo code. **[decided]**

## 8. Home and the module page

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

1. **One big card**: the next step - an exam when it's advised (see section 4), else the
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

## 9. Accessibility

- **Built as we go, not in a later pass:** every screen we build or change meets
  IS 5568 / WCAG 2.0 AA for what it touches (checklist in `ui-review`). Known gaps are listed
  on `/accessibility`. **[decided]**

## 10. Visual system

Calm, premium, warm. The tokens live in `front/src/routes/layout.css` and apply app-wide.

### Color (tokens, never raw hex in components)

| Token | Light | Dark | Use |
|---|---|---|---|
| `brand` | `#3f6b57` | `#4a8f70` | primary buttons, selected/correct state, key marks |
| `brand-dark` | `#2f5444` | `#a8d6bf` | brand-colored text, icons on soft fills |
| `brand-hover` | `#2f5444` | `#3b7a5f` | hover/press fill of a brand button (never `brand-dark`, which is light text in dark) |
| `brand-soft` | `#e7f0eb` | `#23382d` | chips, soft panels, correct-answer panel |
| `brand-deep` / `brand-deep-hover` | `#2f5444` / 9% lighter | same | a filled card with white text (app home's continue card) / its hover |
| `canvas` / `surface` | `#f9f7f4` / `#fff` | `#121815` / `#1a221e` | page / cards |
| `ink` / `muted` / `line` | as in layout.css | as in layout.css | text / secondary text / borders |
| `miss` / `miss-soft` | as in layout.css | as in layout.css | wrong answers ("כמעט"): calm blue-grey, never red |
| `streak` | `#f97316` | same | the practice streak: big number, practiced days |
| `star` / `star-ink` | `#f59e0b` / `#92400e` | same / `#fcd34d` | saved phrase and round stars / the same meaning as small text, also on `accent-soft` |
| `accent-soft` | as in layout.css | as in layout.css | warm note panels (hints, answer keys) and "בקרוב" badges |

- Dark neutrals are sage-tinted (never blue-grey), like the light scheme. Progress bars fill
  with the gold `accent` for contrast against sage. Cards use `shadow-card` (sage-tinted; black
  in dark).
- Lint enforces this (`front/eslint.config.js`): a stock Tailwind color or a hex class fails. Need a new
  meaning? Add a token to layout.css and a row here. The staff editors are exempt.
- One accent (sage). Lesson-path chapters are the exception: each gets its own calm hue (sage,
  sky, plum, clay, iris; tokens in layout.css), repeating after five. White text on `brand`
  (6:1 light; large-text 4:1 dark).
- Dark mode redefines the same tokens; photos dim (`brightness(.7)`), a phone screen inside a
  photo stays lit.

### Type

- Heebo (variable) for Hebrew and English. Headings 900, tight tracking, `text-balance`.
- Scale: hero 40/60/72px, section titles 30/48px, card titles 24px, body 18px (min 16px),
  labels 14px bold.
- Body text max ~36em wide, `text-pretty`. English inside Hebrew gets `lang="en" dir="ltr"`.

### Shape and layout

- Radius: cards 24px (`rounded-3xl`), buttons 16px, chips full pill. Cards: surface +
  `ring-1 ring-line` + soft shadow.
- Site sections alternate canvas / surface, `py-20 lg:py-28`, content `max-w-6xl`, side
  gutter 16px (24px from `sm`).
- RTL: text on the start (right) side, visuals on the end; timelines and charts run right to
  left.
- Interactions: press scale 0.97, correct = sage + pop, wrong = blue-grey + calm text.

### Imagery

- Photos: Israeli students (18, friends, diverse looks), golden-hour Tel Aviv / Jerusalem
  settings, looking at the camera, a phone as the only study tool. No books, logos, signs or
  text in the image.
- A phone screen in a photo is generated blank and filled in code with real app UI, never
  AI-drawn UI.
- Keep a calm, low-detail side of the frame for the headline; WebP, explicit width/height.

### Copy

- Hebrew, plural "you", warm and brief (`docs/brand.md`). Hyphen `-` only, never long dashes.
- Not-yet-open features show a "בקרוב" badge, never a dead link.

## Evidence

| Finding | Source | Strength |
|---|---|---|
| Practice testing and distributed practice are the two highest-utility study techniques; rereading and highlighting are low. | Dunlosky et al. (2013), *Psychological Science in the Public Interest* 14(1) | Strong: large review, many contexts |
| Task-contingent rewards undermine intrinsic motivation (d ≈ -0.28 to -0.40); informational positive feedback doesn't. | Deci, Koestner & Ryan (1999), *Psychological Bulletin*, 128 experiments | Strong |
| Gamification has a small-to-medium effect on learning (g ≈ 0.46). | Huang et al. (2020) meta-analysis, 30 studies | Moderate |
| In gamified programming courses, the gain (d ≈ 0.4) came mainly from levels; badges, points, avatars and leaderboards showed no significant effect. | Multi-level meta-analysis, ISCTE repository (hdl.handle.net/10071/29213) | Moderate, one domain |
| Framing stress as helpful before an exam lowered anxiety and raised scores. | Jamieson et al., University of Rochester (2021-2022) | Promising: small samples |
