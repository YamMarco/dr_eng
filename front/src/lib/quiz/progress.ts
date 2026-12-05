// localStorage persistence for quiz attempts. Attempts and results sync to the
// account ($lib/progressSync); the in-progress marker stays on the device.

import '$lib/legacyIds';
import { RETAKE_WAIT_MS } from './retake';
import { scorePercent, type QuizScore } from './scoring';
import type { ExamGrade } from '$lib/feedback/types';
import { activity } from '$lib/activity.svelte';
import { saveSynced } from '$lib/progressSync.svelte';
import { isRecord, storeItem } from '$lib/storedJson';

export interface QuizAttempt {
	quizId: string;
	startedAt: number;
	submittedAt: number;
	answers: Record<string, unknown>;
	score: QuizScore;
	/** LLM grades of the open answers, by screen id (absent while grading or before this existed). */
	grades?: Record<string, ExamGrade>;
}

/** Marker for an exam left unfinished (exams can't be resumed). */
export interface QuizInProgress {
	quizId: string;
	startedAt: number;
}

const attemptKey = (quizId: string) => `quiz:attempt:${quizId}`;
const progressKey = (quizId: string) => `quiz:progress:${quizId}`;
const resultsKey = (quizId: string) => `quiz:results:${quizId}`;

/**
 * One finished attempt's final percent - every attempt is kept, unlike the full attempt.
 * `unfinished`: its time ran out before a submit (COBE); it locks the exam but has no score.
 */
export type ExamResult = { at: number; percent: number; unfinished?: true };

function safeParse<T>(raw: string | null): T | null {
	if (!raw) return null;
	try {
		return JSON.parse(raw) as T;
	} catch {
		return null;
	}
}

function hasStorage() {
	return typeof localStorage !== 'undefined';
}

export function saveAttempt(attempt: QuizAttempt) {
	if (!hasStorage()) return;
	saveSynced(attemptKey(attempt.quizId), attempt);
	clearInProgress(attempt.quizId);
	const percent = scorePercent(attempt.score);
	if (percent !== undefined) {
		// Saved again after grading (and on a grading retry): replace, don't append.
		const results = getResults(attempt.quizId).filter((r) => r.at !== attempt.submittedAt);
		results.push({ at: attempt.submittedAt, percent });
		saveSynced(resultsKey(attempt.quizId), results);
	}
	// The streak counts, but its popup would cover the result the student just waited for.
	activity.recordToday({ celebrate: false });
}

/** Records an attempt whose time ran out before a submit (`at`: when the time ended). */
export function saveUnfinished(quizId: string, at: number) {
	if (!hasStorage()) return;
	const results = getResults(quizId).filter((r) => r.at !== at);
	results.push({ at, percent: 0, unfinished: true });
	saveSynced(resultsKey(quizId), results);
	clearInProgress(quizId);
}

export function getLastAttempt(quizId: string): QuizAttempt | null {
	if (!hasStorage()) return null;
	const attempt = safeParse<QuizAttempt>(localStorage.getItem(attemptKey(quizId)));
	return isRecord(attempt) &&
		isRecord(attempt.score) &&
		isRecord(attempt.score.auto) &&
		isRecord(attempt.answers) &&
		typeof attempt.submittedAt === 'number'
		? attempt
		: null;
}

/** Every finished attempt, oldest first. */
export function getResults(quizId: string): ExamResult[] {
	if (!hasStorage()) return [];
	const results = safeParse<ExamResult[]>(localStorage.getItem(resultsKey(quizId)));
	return Array.isArray(results)
		? results.filter(
				(r) => isRecord(r) && typeof r.at === 'number' && typeof r.percent === 'number'
			)
		: [];
}

/**
 * When the exam opens again, or null when it's open now. Like the server's lock, an attempt
 * counts as done only once every open answer was graded (a failed grading leaves it open).
 * An attempt dated in the future was taken while the device's clock ran ahead: open (the
 * server's lock, on its own clock, still applies).
 */
export function retakeLockedUntil(quizId: string, now = Date.now()): number | null {
	const last = Math.max(0, ...getResults(quizId).map((r) => r.at));
	const attempt = getLastAttempt(quizId);
	if (
		attempt?.submittedAt === last &&
		Object.values(attempt.grades ?? {}).some((g) => g.status === 'failed')
	)
		return null;
	const until = last + RETAKE_WAIT_MS;
	return until > now && last <= now ? until : null;
}

export function saveInProgress(state: QuizInProgress) {
	if (!hasStorage()) return;
	storeItem(progressKey(state.quizId), JSON.stringify(state));
}

export function getInProgress(quizId: string): QuizInProgress | null {
	if (!hasStorage()) return null;
	const marker = safeParse<QuizInProgress>(localStorage.getItem(progressKey(quizId)));
	return isRecord(marker) && typeof marker.startedAt === 'number' ? marker : null;
}

export function clearInProgress(quizId: string) {
	if (!hasStorage()) return;
	localStorage.removeItem(progressKey(quizId));
}
