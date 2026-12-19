# Submit → feedback framework

One loop for every free-text submit (lesson writing tasks, exam open answers and the exam essay):

```
photo? ─► OCR ─► student reviews text ─┐
                                       ▼
typed text ───────────────────────► Layer 1 (local, free, instant)
                                       │ gate fails ─► outright "wrong", no API call
                                       │ passes     ─► keeps its marks (typos…)
                                       ▼
                     typo-corrected copy ─► Layer 2 (LLM, /api/grade)
                                       ▼
                        L1 marks + L2 marks ─► Feedback ─► FeedbackView
```

## Rules (Layer 1 settings)

`RuleSet`: `llmGrade`, `llmFix`, `maxTypos`, `capitalIsError`, `autoCheck`, `tries` (choice screens, below). Levels **module → section → lesson → screen**; the nearest level that sets a field wins (resolved when read, never copied down).

- Module / section / lesson values: `front/src/lib/content/rules.json`. Screen values: the `writing-task` fields themselves.
- Editor: `/edit` → **⚙️ כללי בדיקה** (pick module / section / lesson), and on each writing-task screen the **כללי בדיקה** group. Unset rows show the inherited value.
- **⬇ החלה על כל מה שמתחת** clears the fields this level sets from every level and screen below, except those with `rulesLock` (🔒). Saved by the one save button.

## Tries (choice screens)

`tries` (default 1) = picks before the verdict on single-answer `mcq` and `cloze-pick`, lessons only (tick-N and exams: one). A miss with tries left locks that option and shows its feedback, the hint and the tries left (`TryAgain.svelte`); the student picks again. One answer is recorded, at the verdict: right if found within the tries. Set it on a level in the rules panel or per screen ("ניסיונות עד הכרעה"); never written into content unless it differs.

## Gates (no API call, outright wrong)

Empty, not English, valid words under `minWords` (paragraph tasks), an unresolved OCR `[?]`, sure mechanics slips over `maxTypos`, word-bank minimum missed. `acceptedAnswers` tasks never reach the LLM (exact-match check, as before).

## One attempt

A lesson task is answered once, like every other question. Wrong → the student moves on and the runner replays the screen at the end of the lesson. LLM unavailable ("partial") → local marks only, nothing recorded, so it is replayed too.

## Layer 2

- Client sends `{ kind, question, text (typo-corrected), notes?, mechanics? }`, for reading `{ kind, passage, items: [{ id, question, paragraph?, points, text, notes? }] }`, or for an exam `{ kind: 'exam', quizId, attempt, parts: [{ id, ...reading, essay or literature }] }` (each part graded with its own prompt, in parallel; reply `{ results: { [id]: verdict | null } }`). The LLM gets only the submitted text or recording, never who sent it. The route needs a signed-in user and is capped per user (`llmGuard`, `docs/platform.md` "LLM spend guard").
- Kinds and roles: `lesson` → `grade-short` (pass/fail), `reading` → `grade-reading` (exam open question, 0..points; sent alone = a lesson `passage-quiz`: lesson quota, no exam lock, 2 points per answer, full = correct), `essay` → `grade-essay` (official rubric; exams only), `literature` → `grade-literature` (D, F exams only; runs on the `grade-essay` model role), COBE recordings (`/api/speak` for a lesson take, `/api/cobe/grade` for an exam's sets) → `transcribe-speaking` (speech to text, the gateway's transcription endpoint), then `grade-speaking` grades the transcript (all four criteria) while `hear-speaking` listens for delivery only and overrides that band when it answers (`server/speaking.ts`); COBE chat turns → `chat-speaking` (`/api/chat-speak`). Models per role, in fallback order, in `server/llmModels.ts`: Vercel AI Gateway (`AI_GATEWAY_API_KEY`) first, then OpenAI direct (`OPENAI_API_KEY`, its `openai/` models) as the safety net; every call asks for low reasoning; a role with no model (the COBE chat today) answers 503; a gateway failure moves on, a direct one only on 429/5xx; every model overloaded → one more round after 2 s. Workers call `chatJson` (`llm.ts`): the reply is zod-validated, and a cut-off, malformed or off-schema reply gets one retry. Every LLM endpoint is wrapped in `llmRoute` (`server/llmRoute.ts`): configured check, `guardLlm`, body validation (`jsonBody`), unexpected errors → logged 502.
- The LLM returns only tags + quoted spans, no prose: `{"pass": bool, "marks": [{"span", "tag", "nth", "fix"}]}`. `fix` only on `wrong-word` / `word-choice` (the word meant: span shown struck through with the fix above it) and `missing-word` (span = word after the gap; the fix is ghosted in before it); it becomes the mark's `suggestions`. The `llmFix` rule (default on) turns it off per level: the request sends `fixes: false`, the user message adds `FIXES: off`, and the server drops any `fix` anyway (lessons only; exams always on). Whole-answer tags (`off-topic`, `incomplete`) have an empty span and show as a general line. A fatal tag forces fail. Spans are mapped back onto the student's original text.
- Tags: `feedback/tags.ts` (ids), the prompt files (English descriptions), `i18n` `feedback.tag` (Hebrew). `tests/feedback.test.ts` fails if they drift apart.

## Exams

Graded on final submit, one call per grading part, in parallel: every open reading answer of a passage together (the passage sent once, paragraphs labelled [I], [II]...), the essay alone, or (D, F) every literature answer of a part together. Stored with the attempt (`QuizAttempt.grades`) so the report never re-grades.

**Per module.** The server takes the module from the exam (`quizId`), never from the client. Each module's rules live in `content/rubrics/modules.ts` (open-answer grammar/spelling deductions, essay rubric id, length table; sources in `/rubrics`). Its prompts are the kind's base file with `{{MODULE}}` replaced by `grade-<kind>-<module>.md` (reading: c, e, g; essay: c, g; literature: d, f). A new module = one entry + its prompt sections.

- **Open reading questions** (`writing-task` without `minWords`): each answer carries its `paragraphRef`, `points` and answer key (`gradingNotes`, Ministry notation: `[given opening]`, `(optional)`, `a / b`, `OR`). The LLM scores content only (0..points) and judges `grammar` none / minor / major; code takes off the module's points (C: 5-7 pts -1, 8-10 -1..-2; E and G: -1..-2 / -2..-3; G also -1 for any spelling mistake, from Layer 1). The report shows the deduction. A full score drops contradicting content tags. A lesson's reading answers use the same base prompt without a module and no deductions.
- **Essay** (`writing-task` with `minWords`): the exam module's official rubric (`writingRubrics`): Module C (`module-c-writing.json`; content /10, vocabulary /8, language /8, mechanics /4, 70-90 words) or Module G (`module-g-writing.json`; /8, /10, /16, /6, 120-140 words). Mechanics come from the software's spelling / punctuation / run-on counts. Code then applies the module's length table, starting with Content (rubric rule 5). Under the zero line (C 25, G 50 valid words), empty or not English = 0 with no call.
- **Literature** (Modules D, F; every `writing-task` of the exam, `minWords`/`maxWords` are only the shown target): the part's answers go in one `literature` call (no passage, the work is read in class), each scored per criterion of the module's rubric (`module-d-literature.json` 4/4/4/5/2/1, `module-f-literature.json` 3/3/4/5/3/2: clarity, understanding, evidence, vocabulary, grammar, mechanics = 20). `gradingNotes` hold the expected ideas, pitfalls and the sample answer. Mechanics from the software's counts; no length deduction; empty or not English = 0 with no call.
- **Score**: `applyGrades` adds them to the auto score; the pass threshold runs on the whole exam (/100). A failed call counts 0, and the report offers **בדיקה חוזרת**.
- **Report**: total, per part, and every open answer with its score, the answer highlighted in place, and the essay's criteria + length deduction.

## Tuning prompts in the OpenAI Playground

1. Lessons: paste `front/src/lib/server/prompts/grade-short.md` **as-is** into the system message. Exams: open `GET /api/grade?kind=reading|essay|literature&module=c|d|e|f|g` on the dev server and paste the assembled prompt (base + module section), exactly what the app sends.
2. Set the model to the role's (see `server/llmModels.ts`), reasoning low, output format JSON.
3. User message, same shape the app sends (reading: `PASSAGE` once, then an `ANSWER q1` block per answer with `QUESTION`, `PARAGRAPH`, `POINTS`, `STUDENT ANSWER`; essay adds `MECHANICS COUNT: spelling 2, punctuation/capitalization 1, run-on sentences 0`; the same GET prints a full sample):

```
QUESTION:
"""
Should students wear school uniforms? Give your opinion and one reason.
"""

EDITOR NOTES:
"""
(optional - the screen's gradingNotes)
"""

STUDENT ANSWER:
"""
I think students should wear uniforms because it make everyone equal.
"""
```

4. When a change works, paste it back into the `.md` file (exam rules: the module's section file). Adding or renaming a tag also means `tags.ts` and `he.ts` (the test tells you).

## Where things are

| piece                              | file                                                                                                                  |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| types, tags, cascade, merge (pure) | `front/src/lib/feedback/`                                                                                             |
| Layer 1 + client loop              | `feedback/layer1.ts`, `feedback/grade.ts`                                                                             |
| Result UI                          | `feedback/FeedbackView.svelte`; Hebrew in `i18n` `feedback.*`                                                         |
| Layer 2 server                     | `server/grade.ts`, `routes/api/grade/+server.ts`                                                                      |
| Prompts                            | `server/prompts/grade-short.md`, `grade-reading.md` + `grade-reading-{c,e,g}.md`, `grade-essay.md` + `grade-essay-{c,g}.md`, `grade-literature.md` + `grade-literature-{d,f}.md`, `grade-speaking.md`, `hear-speaking.md`, `chat-speaking.md` |
| Module rules, rubrics              | `content/rubrics/modules.ts` (per-module deductions, length tables), `module-c-writing.json`, `module-g-writing.json`, `module-{d,f}-literature.json` (+ `index.ts`); official sources in `/rubrics` |
| Exam grading                       | `feedback/gradeExam.ts`, `feedback/exam.ts` (pure), `quiz/scoring.ts` `applyGrades`, `quiz/ExamAnswerReview.svelte`   |
| Rule levels above the screen       | `content/rules.json`, `content/rules.ts`                                                                              |
| Rules editor                       | `content-edit/RulesPanel.svelte`, `fields/RuleFields.svelte`, `rulesStore.svelte.ts`, `routes/api/content-edit/rules` |
| Per-screen fields                  | `llmGrade`, `llmFix`, `maxTypos`, `capitalIsError`, `autoCheck`, `rulesLock`, `gradingNotes` on `writing-task`        |

Debug showcase of every layer-2 output (all tags, verdict lines, exam report; static samples through the real components): the flask button on the lessons page (`writing-lab/WritingLab.svelte`). Add a sample there when adding a tag.

## Next

Calibration on real answers (OpenAI Playground), especially essay scores against teacher marks.
