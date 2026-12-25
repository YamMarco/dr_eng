---
name: ui-review
description: Build, change or review any student-facing UI (Svelte pages/components under front/src, app and site). Use whenever a frontend feature is built or changed, before committing UI changes, and when asked to audit/review UI. Holds the required motion and feedback rules, markup rules and the project checklist. Not for /edit, /edit-exam or /vocab-images authoring tools.
---

# UI: build and review

## Authority

1. The owner's product and visual decisions: `docs/design.md`.
2. This skill: how to build and check.
3. The ui-ux-pro-max skill: a generic reference (forms, navigation, touch, charts). Use it for
   what 1-2 don't cover; it never overrides them. Don't use its style/palette/font generator
   or GSAP: the visual system is fixed and has no animation libraries.

## Procedure

1. Read `docs/design.md`. Name the screen's job: who arrives, from where, the one primary
   action, what "done" looks like, and what comes next (no dead ends).
2. Build or check against every section below.
3. Look at it: screenshot mobile (390px, touch) and desktop (1280px), both themes when
   colors changed. Full-page captures at desktop width can render Hebrew mirrored in
   headless Chromium - use viewport captures there. Fix what looks off, then look again.
4. Review output: `file:line - issue -> fix`, grouped by file, most severe first, tagged
   with the section below (`[motion]`, `[markup]`, `[a11y]`, `[copy]`, `[code]`).

## Motion and feedback (required, not polish)

A screen with no motion or feedback fails. Check each:

1. **Press feedback:** every tappable thing reacts at once - `active:scale-[0.98]` (or
   `.puck-3d` for primary buttons) plus a hover state. No dead taps.
2. **State change:** a number, bar or status that changes animates (`transition-[width]`,
   tweens like the lesson score count-up), never snaps.
3. **Success and progress get a reward:** finishing a lesson/round/exam, a new best, a
   section done -> confetti, star pop-ins, the node "pop" (`Confetti.svelte`). An on-the-spot
   right/wrong answer also plays its short sound (on by default, one switch in settings). Failure gets a
   calm response (blue-grey, "כמעט"), never red, a flash or a shake.
4. **Waiting:** anything async (grading, OCR, fetch) shows motion ("בודקים…", spinner or
   skeleton), never a frozen screen.
5. **Entrance:** in the app, lists and cards arrive with `fly` + `staggerDelay(i)` from
   `$lib/motion`; route changes already cross-fade (`+layout.svelte`). On the marketing site,
   one orchestrated entrance per page, not a fade-up on every section; a section may run one
   small loop that shows its idea (3-7s), stopping on its end state under reduced motion.
6. **Reduced motion:** `staggerDelay` already returns 0; CSS animation goes through the
   guards in `layout.css`.
7. **Only `transform` and `opacity`** (plus width on progress bars, color fades). Never
   `transition: all`. Set `transform-origin`; motion is interruptible.
8. **Budget:** press under 120ms, entrances 200-300ms, celebrations longer but skipped by a
   tap. Motion never delays the next action or blocks reading.

## Markup

- Semantic element first: `button` for actions, `a` for navigation, `ul`/`ol` + `li` for
  lists, `dl` for label/value pairs (stats), `figure`/`blockquote` for examples and quotes,
  `aside` for notes and hints, `section` + heading for page parts, `h1`-`h6` in order.
- No wrapper whose only job is one class or one `{@attach}`: put it on the child (pass
  `class` to the component) or use `gap` on the parent. Every element needs a layout,
  meaning or accessibility job; flag the ones that don't.
- Reuse before building: Button, StatTile, AppBar, ChoiceList, Sheet, Segmented, Toggle,
  LessonProgressBar in `$lib/components`; dashboard cards in `$lib/dashboard`. A pattern
  used twice becomes a component.

## Accessibility (IS 5568 / WCAG 2.0 AA, fixed in the same change)

- Keyboard reachable, visible `focus-visible` ring; never `outline-none` without one.
  Sticky bars and sheets don't cover the focused element.
- Every input has a label; icon-only buttons an `aria-label`; meaningful images `alt`
  (a word card: the word), decorative ones `alt=""` / `aria-hidden="true"`.
- Right/wrong never by color alone: an icon or a word too.
- Dialogs and sheets: `role="dialog"`, `aria-modal`, focus moves in, Esc closes,
  `overscroll-behavior: contain`.
- Contrast 4.5:1 text, 3:1 large text and meaningful icons, in both themes.
- English text `lang="en"`; never block zoom.
- Status changes (grading done, saved) announced in an `aria-live="polite"` region.
- Listening/speaking tasks get a written alternative where the task allows.
- Fixed a known gap? Update "מה עוד לא נגיש" (`legal.accessibility` in
  `front/src/lib/i18n/locales/he.ts`).

## Copy

- Hebrew only, plural "you" (`לכם`, `סיימתם`), sentence case. Hyphen `-` only, never an
  em-dash or `--`. `…` not `...`; loading states end with `…`.
- Name things by what the student understands, not how the system is built. A button says
  what happens ("שמרו"), and the same action keeps its name through the flow.
- Errors say what happened and how to fix it; an empty state invites an action.
- English exam/passage titles stay English with `dir="auto"`.
- Avoid the AI tells: accenting one word of a headline, all-caps labels, an eyebrow label
  over every heading, numbered markers (01/02) on content that isn't a sequence, `A · B · C`
  meta strings, `→` appended to buttons, content chopped into identical cards.

## Code

- Svelte 5: `onclick`, `bind:value`; the app is client-rendered (no hydration concerns).
  Run the Svelte MCP autofixer on changed components.
- RTL: logical properties only (`ms-`/`me-`/`ps-`/`pe-`/`start`/`end`), never left/right.
- Tokens, never raw hex or stock Tailwind colors (lint fails on them). Columns via `app-col` / `app-wide`, never a raw `max-w-lg`;
  phone is the base, desktop adds `lg:` rules.
- Text containers handle long content (`truncate`, `line-clamp-*`, `break-words`); flex
  children that truncate need `min-w-0`. Handle empty data, no broken UI.
- Numbers that change or compare: `tabular-nums`. Headings `text-balance`, body `text-pretty`.
- `<img>` gets `width`/`height`; below the fold `loading="lazy"`.
- Dates d/m/y, 24h; numbers via `Intl.NumberFormat`.
- Pages keep their state in the URL (tabs, filters); transient UI (a popup) doesn't need to.
- Destructive actions need a confirmation or undo.
