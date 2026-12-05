// App-wide toggle for developer tooling (e.g. the floating debug tooltip).
// Lives outside the settings page since it has to be readable from the root
// layout, not just the settings screen — same pattern as i18n's language.

import { auth } from './auth.svelte';

/** One step a runner can jump to (a lesson screen, an exam question, a COBE part). */
export type DebugStep = { label: string; group?: string };

/**
 * What an open runner (lesson, exam, COBE) gives the one debug panel (DebugTooltip): its steps,
 * the current one, a jump with no checks or locks, an optional finish and runner-specific actions.
 * Getters, so the panel stays in step with the runner's state.
 */
export type DebugRunner = {
	readonly steps: DebugStep[];
	readonly current: number;
	go: (index: number) => void;
	finish?: { label: string; run: () => void };
	readonly extras?: { label: string; run: () => void; disabled?: boolean }[];
};

const ENABLED_KEY = 'debug-tools-enabled';
const UNLOCK_ALL_KEY = 'debug-unlock-all';

function loadBool(key: string, defaultValue: boolean): boolean {
	if (typeof localStorage === 'undefined') return defaultValue;
	const stored = localStorage.getItem(key);
	return stored === null ? defaultValue : stored === 'true';
}

class DebugStore {
	// Developer tooling is staff-only: students never see it, whatever is stored.
	// The stored switch defaults to on, so admins get the tools without opting in.
	private enabledFlag = $state(loadBool(ENABLED_KEY, true));
	private unlockAllFlag = $state(loadBool(UNLOCK_ALL_KEY, false));

	get enabled() {
		return this.enabledFlag && auth.isAdmin;
	}

	/** Bypasses the sequential lock on lesson sub-lessons, for QA. */
	get unlockAll() {
		return this.unlockAllFlag && auth.isAdmin;
	}

	/** The runner on screen, if any (one at a time: the newest wins). */
	runner = $state.raw<DebugRunner | null>(null);

	/** Registers a runner for the panel; returns the cleanup. Call it in a component's $effect. */
	attach(runner: DebugRunner): () => void {
		this.runner = runner;
		return () => {
			if (this.runner === runner) this.runner = null;
		};
	}

	setEnabled(value: boolean) {
		this.enabledFlag = value;
		if (typeof localStorage !== 'undefined') localStorage.setItem(ENABLED_KEY, String(value));
	}

	setUnlockAll(value: boolean) {
		this.unlockAllFlag = value;
		if (typeof localStorage !== 'undefined') localStorage.setItem(UNLOCK_ALL_KEY, String(value));
	}
}

export const debugStore = new DebugStore();
