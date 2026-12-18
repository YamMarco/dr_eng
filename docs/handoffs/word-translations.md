# Handoff: tap-to-translate words in lessons (waiting for the partner's list)

Exams (modules C, G) are built separately and already live: see docs/content.md. This plan is for lesson screens only; it can reuse the exam's tip box and matching (`quiz/wordHelp`, `WordTip.svelte`) instead of a new shared list, if the owner agrees.

The partner teacher ticks the word list (`lesson-words-to-translate.xlsx`, 365 harder words from the lesson screens of modules C-G, a כן/לא column, empty rows at the bottom for more words). The words marked "כן" are the first translated words. Hebrew only (no Arabic at release).

## Plan

- **Data:** one shared list for all lessons: English word, the forms that match it (abandon: abandoned, abandons), Hebrew translation (may be empty = waiting). Saved and versioned like lesson content (an editor save is a commit). Loads with the first lesson.
- **Student:** only words with a Hebrew translation get a light dotted underline. Phone: tap shows a small box above the word with the Hebrew and a pointer; a second tap, a tap elsewhere or a scroll closes it. Desktop: hover, keyboard focus, Esc closes it. Opens below the word when there's no room above. One translation per word everywhere (two meanings joined with ";").
- **Not tappable** (by screen type, no manual switch): answer options, word tiles, tap-the-word exercises, word cards, matching, spelling, definitions, exams.
- **Editor:** select a word in any English text on a screen, then "תרגום מילה". Existing word: edit (changes every lesson) or remove. New word: type the Hebrew, or leave it empty and save as "ממתינה לתרגום". The panel shows how many words are waiting.
- **Waiting words:** a project command has Claude Code (the owner's subscription) translate each one from its lesson sentence, write it into the list and commit to main; on a conflict with an editor save it pulls and retries. Manual command first; a scheduled cloud task later if words pile up.
- **Not building:** AI scan in the editor, per-screen toggle. A later option: the same Claude Code job suggests hard words in new lessons for the partner to tick.

## Open

- Translations written by the job: live right away (recommended, listed in the commit message), or wait for the partner's check.

## Steps when the list is back

1. Read the returned file: the "כן" rows plus the added words; complete the forms.
2. Draft the Hebrew for each word from its lesson sentence (short, student-level); the owner or partner checks.
3. Owner's go-ahead on the plan; settle the open point.
4. Build: the list (seeded from step 2), the tap/hover box with the exclusions, the editor panel, the Claude Code command.
5. a11y (keyboard, focus, Esc, screen reader), ui-review skill, Svelte autofixer, tests, `docs/lesson-structure.md` and `docs/content.md`, graphify update; commit to main; delete this handoff.
