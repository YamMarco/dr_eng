// A COBE exam in progress, shared by the client and the server (no Svelte imports).

/** Where the student is; stored per user and exam (cobe_sessions) so another device continues. */
export type CobeState = {
	/** The part the student is on; earlier parts are locked. */
	part: number;
	/** Part A: the chosen topic (its set id). */
	topic?: string;
	/** The latest recording of each set in the cloud. */
	sets: Record<string, { seconds: number; type: string }>;
};

/** What GET /api/cobe/session answers: the session, with each cloud recording playable. */
export type CobeSessionView = {
	attempt: number;
	/** Time passed since the server started the clock. */
	elapsedMs: number;
	state: CobeState;
	/** Short-lived links to the cloud recordings, by set id. */
	urls: Record<string, string>;
	/** Short-lived links to the exam's stored clip files (cobe/clips), by content path. */
	clips?: Record<string, string>;
};

/** GET /api/cobe/session when the time ran out before a submit: the attempt is locked, unfinished. */
export type CobeExpired = {
	/** When the exam's time ended (ms). */
	expired: number;
};

/** One set in a COBE exam: a recording answering its two questions. */
export type CobeSet = {
	/** The speak screen's id (quiz/screenIds). */
	id: string;
	part: 'A' | 'B' | 'C';
	partIndex: number;
	prompt: string;
	points: number;
	/** Part C: what is said and shown in the part's clip, for the grader. */
	clip?: string;
};
