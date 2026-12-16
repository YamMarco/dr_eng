---
name: solve-reading-exam
description: Solve a Module C, G or E reading exam the way the app teaches it (C/G - skim, then understand / key word / prove / answer; E - question type first, plus its vocabulary part) and write its guided-solution script. Use when writing or checking a walkthrough under front/src/lib/quiz/walkthrough/, when asked to "solve" a C, G or E exam, or when explaining the reading method. Not for COBE, literature or the writing parts.
---

# Solving a C / G reading exam

Solve the exam **for real** first, as a strong student using only the method, then write the
script from what you actually did. Never write a step you didn't need, never skip one you did.

## Sources of truth

- The method comes from the C reading lessons (`front/src/lib/content/c/c-1.ts`): c-l00 mindset,
  c-l01 road map, c-l02 traffic light, c-l03 key words, c-l04 numbers and names, c-l06 NOT,
  c-l07 limiters, c-l08 / c-b46b7e2b contrast, c-l09 MCQ, c-l10 short answer, c-l11 complete
  the sentence, c-l12 two answers. G adds its question-type lessons (`g/g-1.ts`): g-mc-eliminate,
  g-two-correct, g-difference, g-complete-answer, g-by-to, g-open-answer, g-paraphrase,
  g-two-opinions, g-line-refs, g-why-mention, g-whole-text.
- Decided by the product owner and overriding the G lessons:
  - **The traffic light is the student's own rating of how well they understand the question**
    (🟢 I can say it in Hebrew, 🟡 one word blocks me - check only that word, 🔴 I can't - take the
    question apart). It appears once, in "understand". It is not a sequence of steps.
  - **The skim** is title, first paragraph, then marking. Not G's first-sentence-of-every-paragraph scan.
- The exam itself (`front/src/lib/quiz/<c|g>/index.ts`) is read-only here. If its key looks wrong, report it.

## Part 1 - the skim (once, before any question)

1. **Title**: what is the text about? One Hebrew line.
2. **First paragraph**: who and what, and the term or problem the text is about. Mark the 1-2
   phrases that carry it (`scan` marks).
3. **Mark across the whole text, one category per step**, every occurrence (word lists are picked
   by hand per exam, then matched as whole words):
   - **Numbers**: digits and number words that measure something (eleven o'clock, 2000s, 45%,
     dozens). Not "one of the", not "a" used as one.
   - **Names**: people, places, organisations, and named terms (FOMO, JOMO, a project's name).
     Case-sensitive. Not a sentence's first word or a weekday.
   - **Negations**: not, no, never, without, nobody, nothing, n't forms present in the text.
   - **Limiters (c-l07 only)**: the most, the only, the main. "most" without "the" means most of,
     so it is NOT a limiter - say so in the step if the text has it. A zero count is fine, say it.
   - **Contrast (c-l08)**: however, but, although, yet, instead, while, nevertheless, still -
     **only real contrast uses**. Time-sense "while" / "still" stay unmarked; if a word appears in
     both senses, leave it out of the list (whole-word matching would mark both).
4. **Ready**: one line on what was done; the rest of the text is read only where a question sends you.

## Part 2 - each question, in exam order, four steps

1. **Understand** (`hebrew`, `asks`, `blockers`): say the question in plain Hebrew, including how
   many answers and any limit (ONE, TWO, the most, NOT). Name the answer type in 1-2 words
   (סיבה, פרט, השוואה, תוצאה, מטרה, הפניה, דעה, משמעות). List 0-3 **blockers**: words a 4/5-point
   student may not know, each with its Hebrew meaning - this is where the traffic light note goes.
   No blockers for a fully clear question.
2. **Key word** (`magnets`, `magnetNote`, `para`): the words of the question to look for in the
   text - names, numbers, exact phrases, the paragraph the question names. Question words (why,
   how, what) are never key words: they tell the answer type. Say where the key word leads,
   preferably by a skim mark ("Maya - מסומנת בפסקה V").
3. **Prove** (`marks`, `findNote`): the key word in the paragraph (`magnet`) and the exact
   sentence(s) that answer (`evidence`). Explain in one or two lines how the evidence answers the
   question, especially across a paraphrase, a contrast word, or a negation.
4. **Answer** (`answerNote`, plus `options` / `answer` when the exam lacks them): apply the
   question-type tool, then the answer.

### Question-type tools

| Type | Tool (lesson wording) |
|---|---|
| MCQ (c-l09, g-mc-eliminate) | Read all options. Cross out: contradicts the text / true but answers another question or comes from another paragraph / sounds logical but isn't written / too extreme (always, all, only). Prove the one left. |
| TWO answers (c-l12, g-two-correct) | V or X on every option; three V means one is not really supported. Exactly two. Open TWO: find one, keep looking (in addition, also, and). |
| Complete the sentence (c-l11, g-complete-answer, g-by-to) | Continue the stem, don't start a new sentence. because = look back for the cause; in order to / to = base verb; by = verb+ing. Don't repeat the stem's words. |
| Open answer (c-l10, g-open-answer) | English, from the text, one idea per point asked, don't repeat the question, never blank. Why -> because..., How -> by..., When/Where -> the time/place. |
| Reference "what does X refer to" | Find X, read the sentence(s) before it. Answer with what X replaces, not a label. |
| Paraphrase (g-paraphrase) | Meaning before words: the text and the options use different words for the same idea. |
| Why mention / purpose (g-why-mention, g-whole-text) | What role: example, proof, criticism. Whole-text questions last. |
| Two opinions (g-two-opinions) | One line per person, then the shared idea. |

## Part 3 - write the script

One file per exam: `front/src/lib/quiz/walkthrough/<exam-id>.ts`, typed `Walkthrough` from
`./types`, registered in `walkthroughs.ts` (not `index.ts`: every `quiz/<folder>/index.ts` is read as a module's exam list). Fields per question are in `types.ts`.

- `answer`: required when the exam's question has no model answer (C open questions). Several
  acceptable answers = several strings (shown as separate cards with "או").
- `options`: per-option reason (Hebrew) when the exam's MCQ options carry no feedback (C exams).
  Wrong: why it's crossed out (name the distractor kind). Right: the proof in a few words.
- Copy: Hebrew, plural "you" (`docs/brand.md`), short lines, hyphen `-` only, never long dashes.
  Open a Hebrew line in Hebrew, not with an English word (bidi breaks it on phones).
- Marks use the passage text exactly (line breaks become spaces). Keep evidence to the words
  that answer - not the whole paragraph.

## Part 4 - check

1. Run the walkthrough test (every mark, magnet and spot word exists where it should).
2. Compare your solved answers with the exam's key. List every mismatch, ambiguous question, or
   key whose proof isn't in the text - report them, don't edit the exam.
3. `npx svelte-check`, then screenshot one phone and one desktop step of the new exam.

## Module E (different method - read `front/src/lib/content/e/e-1.ts` first)

E is not C/G relabelled. Script: `method: 'e'`, `scan: eOpening('<title in one Hebrew line>')`, nine questions, and `vocab` for Part II.
- **No skim marking, no traffic light.** E starts from the question. `blockers` are only words that may stop the student.
- **Step 1 = question type** (`asks`): שאלת נושא, מסקנה משורות, הפניה, משותף, מה לומדים על X, סיבה / דרך / פעולה, plus `· Give ONE` when asked.
- **Step 2 = where to look** (`magnetNote`): topic -> no key word, read the whole paragraph; lines -> only those lines, said as a place ("סוף פסקה III"); refers -> the sentence before; search -> question word says what to find, a content word from the question finds it (the text may use a synonym: say which).
- **Step 3**: for a topic question, give the paragraph a 3-4 word name in `findNote`; evidence = the sentences that carry it.
- **Step 4**: topic -> the 3 traps (true detail, another paragraph's topic, wrong question word). Completion -> the verb form after the opening (By + ing; to / must / can / might + base verb; may be + past participle); the dialog shows opening + answer together. Give ONE / several correct answers -> list them all in `answer`.
- **Vocabulary** (`vocab`, one entry per set, `defs` in the exam's definition order): `note` = what the six words share (word class) and what to notice; per definition `clue` (its core words, exact text), `he` (the definition in Hebrew = the word's meaning), `trap` only for a real near-miss (look-alike or close meaning).
