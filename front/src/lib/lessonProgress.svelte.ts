// Persisted record of how many rounds of each lesson the student has
// completed, keyed by progress scope (a module id, or a shared scope like
// 'reading' - see progressScope in lib/content) then lesson id (globally unique within a
// module — see lib/content/types.ts, LessonNode.id). Lives outside the
// lessons page so the debug tooltip (in the root layout) can reset it, and
// so cross-section prerequisite checks (lessons path page) can look up any
// lesson's status directly.
//
// A lesson unlocks the rest of the path once its first `requiredRounds`
// rounds (default 1) are done — later rounds are optional further practice
// and don't affect anything downstream.

import { activity } from './activity.svelte';
import { onSyncedChange, saveSynced } from './progressSync.svelte';

const STORAGE_KEY = 'lesson-progress';

type ProgressMap = Record<string, Record<string, number>>;

function load(): ProgressMap {
	if (typeof localStorage === 'undefined') return {};
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : {};
	} catch {
		return {};
	}
}

function persist(map: ProgressMap, replace = false) {
	saveSynced(STORAGE_KEY, map, { replace });
}

class LessonProgressStore {
	private map = $state<ProgressMap>(load());

	constructor() {
		onSyncedChange(STORAGE_KEY, () => (this.map = load()));
	}

	/** How many rounds of this lesson have been completed (0 = never started). */
	completedRounds(scope: string, lessonId: string): number {
		return this.map[scope]?.[lessonId] ?? 0;
	}

	/** Marks `roundIndex` (0-based) done; only ever moves the count forward. */
	markRoundCompleted(scope: string, lessonId: string, roundIndex: number) {
		activity.recordToday();
		const current = this.completedRounds(scope, lessonId);
		const next = Math.max(current, roundIndex + 1);
		if (next === current) return;
		this.map = { ...this.map, [scope]: { ...this.map[scope], [lessonId]: next } };
		persist(this.map);
	}

	resetAll() {
		this.map = {};
		persist(this.map, true);
	}
}

export const lessonProgress = new LessonProgressStore();
