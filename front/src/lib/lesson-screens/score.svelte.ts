// Tracks how many of the questions the student answered correctly out of the
// part's total question count — shared via context so any question-type
// screen (mcq, mark-all, passage-mcq, ...) can record onto it.
//
// `total` is fixed upfront by the runner (see countQuestions in types.ts), so
// the badge reads e.g. 1/3, 1/3, 2/3 as questions are answered — never a
// growing denominator like 1/1, 1/2, 2/3.
//
// getContext/setContext only work during a component's synchronous init, not
// from inside a later event handler — so every consumer must call
// getLessonScore() once at the top of its script (like getLessonSession())
// and hang onto the returned object, then mutate it directly (or via
// recordAnswer) whenever an answer is checked.

import { getContext, setContext } from 'svelte';
import { sounds } from '$lib/sounds.svelte';

const KEY = Symbol('lesson-score');

/** `log` holds every answer in order (right / wrong), so a caller can read
 *  per-question results, not only the total (the word deck grades each word).
 *  `verdict` is the latest check (all of its answers right?), null until one;
 *  the runner clears it on each press and shows it as the feedback bar. */
export type LessonScore = {
	correct: number;
	total: number;
	log: boolean[];
	verdict: boolean | null;
};

export function createLessonScore(total: number): LessonScore {
	const score = $state<LessonScore>({ correct: 0, total, log: [], verdict: null });
	setContext(KEY, score);
	return score;
}

export function getLessonScore(): LessonScore {
	const score = getContext<LessonScore>(KEY);
	if (!score) throw new Error('getLessonScore() called outside a LessonRunner');
	return score;
}

/** `sound: false` for answers graded afterwards (writing), where a right/wrong beep would mislead. */
export function recordAnswer(score: LessonScore, correct: boolean, sound = true) {
	if (sound) sounds.answer(correct);
	score.log.push(correct);
	if (correct) score.correct += 1;
	score.verdict = (score.verdict ?? true) && correct;
}
