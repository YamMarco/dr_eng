# Design guide

The visual system for EngUp: calm, premium, warm. The tokens live in `front/src/routes/layout.css`
and apply app-wide; screens move to the rest of this guide (type, shape, motion) one page at a
time. Product and UX rules: `docs/ux-principles.md`.

## Color (tokens, never raw hex in components)

| Token | Light | Dark | Use |
|---|---|---|---|
| `brand` | `#3f6b57` | `#4a8f70` | primary buttons, selected/correct state, key marks |
| `brand-dark` | `#2f5444` | `#a8d6bf` | brand-colored text, icons on soft fills |
| `brand-hover` | `#2f5444` | `#3b7a5f` | hover/press fill of a brand button (never `brand-dark`, which is light text in dark) |
| `brand-soft` | `#e7f0eb` | `#23382d` | chips, soft panels, correct-answer panel |
| `brand-deep` | `#2f5444` | same | a filled card with white text (app home's continue card) |
| `canvas` / `surface` | `#f9f7f4` / `#fff` | `#121815` / `#1a221e` | page / cards |
| `ink` / `muted` / `line` | as in layout.css | as in layout.css | text / secondary text / borders |
| `miss` / `miss-soft` | as in layout.css | as in layout.css | wrong answers ("כמעט"): calm blue-grey, never red |
| `accent-soft` | as in layout.css | as in layout.css | warm note panels (hints, answer keys) and "בקרוב" badges |

- **Sage scheme (landing `/` and app home `/app`):** sage is the 60%: a mid-sage page, `sage-pale` and `sage-deep` section grounds, a deep-sage nav, header and footer. White cards are the 30%, and gold plus the chapter hues are the 10%. A page opts in with `.sage-scheme`; on deep sage (`.sage-deep` / `.on-deep`), gold is the mark and the primary button (dark text). Tokens: the sage-scheme block at the end of layout.css. Other pages keep the canvas/surface scheme.
- Dark neutrals are sage-tinted (never blue-grey), like the light scheme. Progress bars fill with the gold `accent` for contrast against sage. Cards use `shadow-card` (sage-tinted; black in dark).
- One accent (sage). Lesson-path chapters are the exception: each gets its own calm hue (sage, sky, plum, clay, iris; tokens in layout.css), repeating after five. White text on `brand` (6:1 light; large-text 4:1 dark). Text contrast 4.5:1, large 3:1.
- Right / wrong never by color alone: an icon or a word too.
- Dark mode redefines the same tokens; photos dim (`brightness(.7)`), a phone screen inside a photo stays lit.

## Type

- Heebo (variable) for Hebrew and English. Headings 900, tight tracking, `text-balance`.
- Scale: hero 40/60/72px, section titles 30/48px, card titles 24px, body 18px (min 16px), labels 14px bold.
- Body text max ~36em wide, `text-pretty`. English inside Hebrew gets `lang="en" dir="ltr"`.

## Shape and layout

- Radius: cards 24px (`rounded-3xl`), buttons 16px, chips full pill. Cards: surface + `ring-1 ring-line` + soft shadow.
- Sections alternate canvas / surface, `py-20 lg:py-28`, content `max-w-6xl`, side gutter 16px (24px from `sm`).
- RTL: text on the start (right) side, visuals on the end; timelines and charts run right to left.
- Phone layout is the base; `lg` (1024px) adds the two-column layouts.

## Motion

- Every section moves a little: a scroll-in reveal (`$lib/site/reveal`), then one small loop that shows
  the idea (a word fading and returning, a clock ticking, bars growing). One idea per loop, 3-7s.
- Only `transform` and `opacity` (and color fades). No animation libraries.
- Interactions answer at once: press scale 0.97, correct = sage + pop, wrong = blue-grey + calm text.
- `prefers-reduced-motion`: loops stop on their end state; interactions keep working.

## Imagery

- Photos: Israeli students (18, friends, diverse looks), golden-hour Tel Aviv / Jerusalem settings,
  looking at the camera, a phone as the only study tool. No books, logos, signs or text in the image.
- A phone screen in a photo is generated blank and filled in code with real app UI, never AI-drawn UI.
- Keep a calm, low-detail side of the frame for the headline; WebP, explicit width/height.

## Copy

- Hebrew, plural "you", warm and brief (`docs/brand.md`). Hyphen `-` only, never long dashes.
- Not-yet-open features show a "בקרוב" badge, never a dead link.
