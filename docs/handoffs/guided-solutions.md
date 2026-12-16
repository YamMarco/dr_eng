# Handoff: guided exam solutions (C, G, D, F and E)

On a Module C or G reading exam page, "צפייה בפתרונות" opens a step-by-step guided solution that follows the method the app teaches. The button always shows (not on COBE). It stays disabled, with the line "הפתרון נפתח אחרי שתגישו את המבחן פעם אחת.", until the student has submitted the exam once (synced results). Exams without a script show it disabled with "בקרוב". Live on engup.co.il since commit 8b5dad6f.

## The method (decided by the owner)

- **Skim first:** read the title and the first paragraph, then mark across the whole text: numbers, names (including named terms like FOMO), negations, limiters (only the c-l07 list: the most / the only / the main) and contrast words (c-l08: however, but, although, yet, instead, while...).
- **Four steps per question:** understand (Hebrew paraphrase; the traffic light is the student rating how well they understand the question, and nothing more), key word (magnets, then the paragraph), prove (evidence marked in the text), answer (by question type).
- When there are alternative model answers, each one is shown as a separate card with "או" between them.
- The full method and the rules for writing a script are in the skill `.claude/skills/solve-reading-exam/SKILL.md`. Use it for any new script.

## Module E

Same dialog as C/G (`Walkthrough.svelte`, `method: 'e'` in the script), with E's own method from the E lessons (`content/e/e-1.ts`), not C's:
- **Opening (3 screens):** title, the glossary ("peek and continue"), the time plan 50 / 15 / 10. No skim marking and no traffic light: E starts from the question.
- **Four steps per question:** question type (Hebrew paraphrase + type + words that may stop you), where to look (topic -> the whole paragraph, named in 3-4 words; lines -> only those lines; refers -> the sentence before; search -> question word + content word, synonyms allowed), prove, answer (topic -> the 3 traps; completion -> opening + answer = one sentence, shown together; Give ONE -> every correct answer as a card with "או").
- **Part II vocabulary (5 sets, 4 screens each):** the six words with their Hebrew, then one screen per definition: its core words boxed, the Hebrew, the word, and the trap when there is one. This method is not taught in any lesson (vocabulary is taught only by the word decks); it was agreed with the owner for the walkthrough.
- Scripts: `walkthrough/e-exam-1..4.ts`; shared opening `eOpening` in `method.ts`; set data `vocab` (types `VocabSetScript`). The test also checks every set, in order, and that each clue is inside its definition.

Found while solving E and still open: 14 of the 16 MCQs have the right answer first in the authored order (harmless now: the exam runner shuffles MCQ options once per sitting); in the real 2026 key (`rubrics/E-answer-key.md`, answers only, no question paper) all 4 MCQ answers read like topic options, and 2 of the 5 open answers (Q2, Q9) have no given opening; our exams have one topic MCQ each and openings everywhere (the e-question-kinds lesson also says "usually only 1-2"); e-exam-4 vocabulary set 4: "in every case; always" is close to "automatically".

## Literature (D, F)

No passage (the works are read in class), so a separate dialog (`LitWalkthrough.svelte`, one column) with four steps per question: understand (Hebrew question, its parts, key words), recall (2-3 moments from the work, each with what it shows), build (English sentence starters, then the exam's model answer coloured by role: answer / detail from the work / what it shows), check (the common mistake + checklist). Scripts: `walkthrough/<exam-id>.ts` for D/F-only works, `walkthrough/lit-<work>.ts` for works in both modules (one script, two exam ids); type and closing method in `literature.ts`, registry `litWalkthroughs`. The test checks that every D/F exam has a script and that each question's coloured pieces join to the model answer exactly.

Open: the Split Cherry Tree Q5 model answer mentions Pa objecting to killing a snake; not verified against the story.

## Where things are

- Scripts: `front/src/lib/quiz/walkthrough/<exam-id>.ts`, one per exam (c-exam-2..4, g-exam-1..5), registered in `walkthroughs.ts`. Don't name the registry `index.ts`, because a test treats every `quiz/<folder>/index.ts` as a module's exam list.
- UI: `Walkthrough.svelte` (the dialog: coach and steps) and `SolvePassage.svelte` (the text with its marks). Phone shows one column with the focused paragraph; desktop shows two columns. The header (`SolveProgress.svelte`, shared with literature) names the current section; tapping it opens a sheet to jump to any question.
- `front/tests/walkthroughs.test.ts` checks every script against its exam: the screens match, the marked text exists, magnets are in the question, and every question has evidence and an answer.
- The old answer-key screen (`QuizSolution.svelte`) and the `/solve-demo` prototype are gone. Their i18n keys (`solutionTitle` and others) are now unused and can be removed.

## Found while solving (exam content was not changed)

- g-exam-3, paragraph III: typo "six- thirty".
- C exams have no model answers for open questions and no feedback for MCQ options; the scripts supply both.
- Six G model answers use " / " inside one answer; the scripts supply clean alternatives. A later option is to store alternatives as a list in the exam data.

## Next

1. E exams vs the real 2026 paper (see "Found while solving E"): more topic MCQs and an open question without an opening, if the owner wants them.
2. Keeping solutions in step with exam edits: `docs/handoffs/content-sync.md` (agreed, not built).
3. Optional: fix the g-exam-3 typo through the prod /edit editor; remove the unused i18n keys.
3. For each new script: run the test and svelte-check, compare it with the answer key, and visually check it on phone and desktop.
