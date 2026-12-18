# content

Read before adding or editing lesson/exam content.

- material structure: unit - module - section - lesson - screen

- Model, authoring, screen usage, round patterns, distractor rules, writing checks: docs/lesson-structure.md (read it instead of re-reading the source).
- Section (`content/<m>/<m>-N.ts`) and exam (`quiz/<m>/index.ts`) files stay plain literals: no top-level consts or helpers inside the array, or the editor can't save them (`tests/content-edit-files.test.ts`).
- The student shell (home, module page, lesson path) reads `content/meta.generated.ts` (lessons without screens, built from the section files by `scripts/lesson-meta.mjs`; git-ignored, rebuilt on build, on dev edits, and by `npm test` / `npm run check`). The screens load per file when a lesson opens (`content/load.ts`). A new section file goes in three lists: `content/index.ts`, `content/load.ts`, `scripts/lesson-meta.mjs` (`tests/lesson-meta.test.ts` fails if they differ).
- COBE exams (`/edit-exam?module=cobe`): "new COBE exam" starts a draft from the A/B/C template. A draft (`draft: true`) is hidden from students everywhere (lists, exam page, every /api) and may break the rules; publishing needs the official structure (`cobe/rules.ts`, checked on save by the server too): parts A (choose 1 of 2+ topics, 25) / B (25) / C (one clip with a transcript, sets worth 50), a duration. Each set keeps a fixed `setId` (recordings and grades follow it when sets move); the editor sets it and the A/B/C letter. Part C's clip is a YouTube id or an uploaded file (≤ 50 MB, private `cobe-clips` bucket, played through short-lived links); its `.vtt` captions are optional for now, uploaded or made from the clip's audio (Whisper). "▶ try" runs the COBE runner in memory (no session, upload or grading).
- Exam "answer N of these": `choose: N` on a part (editor: the part's menu). All its questions stay open, the first N answered count, fewer than N score 0 for the missing ones. Its questions must be worth equal points (schema check). The side passage only shows within its own part.
- New vocab words (word-card, spell-word, deck lists) play the browser voice until recorded: docs/platform.md "Voice".
- Tap-to-translate in reading exams (modules C, G only): word lists live outside the exam files, `quiz/wordHelp/pool<M>.ts`, keyed by exam id, `[English, Hebrew, paragraphs]` (`regular` = practice, `support` = added in extra support). Matching is by whole word or phrase in the listed paragraphs, longest phrase wins, no other word forms; a context exception is just a longer phrase. The start screen's switch (practice / extra support / exam simulation = none) is fixed per attempt. `tests/wordHelp.test.ts` checks every entry still matches its passage, so re-run it after editing a passage text.
- Tap-to-translate in lessons (ids `c-`, `g-` only): the list is `lib/words/lessonWords.ts` (`[word, other forms, Hebrew]`, one translation per word, other forms listed by hand). Only teaching and reading text is tappable (preface, steps, summary, question preview, passages and reading text, answer explanations); never options, tiles, word cards, matching, spelling or exams. Opt a text in with `<Md tips>` or `useWordTips()` around `mdBlock`.
- Vocab nodes are NOT limited to 4 question types; mix any scored screen type (mcq, spell-word, cloze-pick, mark-all, passage-mcq).

## material
- What exists per module, down to the lesson: docs/material.md. After adding, removing or renaming a lesson, section or exam, update it.
