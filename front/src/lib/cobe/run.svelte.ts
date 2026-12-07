// A COBE exam being taken, on the client: the part, Part A's topic, every recording on this
// device (cobe/takes) and each set's cloud copy (the latest, uploaded on stop, so another
// device can continue). The server's session (/api/cobe/session) holds the clock and the part.
import { ApiError, apiFetch } from '$lib/api';
import type { QuizNode } from '$lib/quiz/types';
import type { SpeakingVerdict } from '$lib/feedback/types';
import { cobeSets, examMs } from './exam';
import { deleteTakes, listTakes, saveTake } from './takes';
import type { CobeExpired, CobeSessionView, CobeSet } from './types';

/** One recording of a set: on this device (`local`) or only the cloud copy (another device). */
export type RunTake = { id: number; seconds: number; url: string; local: boolean };

async function call(path: string, init: RequestInit = {}): Promise<Response> {
	const res = await apiFetch(path, init);
	if (!res.ok) throw new ApiError(res.status);
	return res;
}

const jsonInit = (method: string, body: unknown): RequestInit => ({
	method,
	headers: { 'Content-Type': 'application/json' },
	body: JSON.stringify(body)
});

export async function fetchSession(quizId: string): Promise<CobeSessionView | CobeExpired | null> {
	return (await call(`/api/cobe/session?quizId=${encodeURIComponent(quizId)}`)).json();
}

export async function startSession(quizId: string): Promise<CobeSessionView> {
	await deleteTakes(quizId); // an earlier attempt's leftovers on this device
	return (
		await call('/api/cobe/session', jsonInit('POST', { quizId, attempt: Date.now() }))
	).json();
}

/** The cloud copy's id: it has no take id, so it sorts after nothing local. */
const CLOUD_ID = 0;

export class CobeRun {
	readonly quiz: QuizNode;
	/** The editor's try: nothing leaves memory (no session, device storage, upload or grading). */
	readonly preview: boolean;
	readonly attempt: number;
	readonly sets: CobeSet[];
	/** Date.now() when the 30 minutes end, on this device's clock. */
	readonly endsAt: number;
	part = $state(0);
	topic = $state<string | undefined>();
	/** Each set's recordings, oldest first. */
	takes = $state<Record<string, RunTake[]>>({});
	/** Which take is each set's cloud copy (CLOUD_ID: one recorded on another device). */
	cloud = $state<Record<string, number>>({});
	/** Uploads still running, by set (the cloud copy is behind). */
	uploading = $state<Record<string, number>>({});
	/** Each local take's audio, by take id (not reactive: never shown). */
	#blobs: Record<number, Blob> = {};

	constructor(quiz: QuizNode, session: CobeSessionView, preview = false) {
		this.quiz = quiz;
		this.preview = preview;
		this.attempt = session.attempt;
		this.sets = cobeSets(quiz);
		this.endsAt = Date.now() + examMs(quiz) - session.elapsedMs;
		this.part = session.state.part;
		this.topic = session.state.topic;
		for (const [id, set] of Object.entries(session.state.sets)) {
			this.takes[id] = [
				{ id: CLOUD_ID, seconds: set.seconds, url: session.urls[id] ?? '', local: false }
			];
			this.cloud[id] = CLOUD_ID;
		}
	}

	/** Loads this device's recordings: they replace the cloud-only entry of a set they cover. */
	async load(): Promise<void> {
		if (this.preview) return;
		for (const take of await listTakes(this.quiz.id, this.attempt)) {
			this.#blobs[take.id] = take.blob;
			const list = (this.takes[take.setId] ?? []).filter((t) => t.local);
			list.push({
				id: take.id,
				seconds: take.seconds,
				url: URL.createObjectURL(take.blob),
				local: true
			});
			this.takes[take.setId] = list;
			// The newest local take is the cloud copy (uploaded on stop) unless that upload failed;
			// the submit uploads the chosen one again anyway.
			this.cloud[take.setId] = take.id;
		}
	}

	setsOf(partIndex: number): CobeSet[] {
		return this.sets.filter((s) => s.partIndex === partIndex);
	}

	/** A new recording: kept on this device, then uploaded as the set's cloud copy. */
	async addTake(setId: string, blob: Blob, seconds: number): Promise<void> {
		const id = Date.now();
		this.#blobs[id] = blob;
		this.takes[setId] = [
			...(this.takes[setId] ?? []).filter((t) => t.local),
			{ id, seconds, url: URL.createObjectURL(blob), local: true }
		];
		if (this.preview) return;
		await saveTake({ id, quizId: this.quiz.id, attempt: this.attempt, setId, seconds, blob }).catch(
			() => {} // storage blocked: the take lives in memory until the page closes
		);
		void this.#upload(setId, id).catch(() => {});
	}

	async #upload(setId: string, takeId: number): Promise<void> {
		const blob = this.#blobs[takeId];
		const take = this.takes[setId]?.find((t) => t.id === takeId);
		if (!blob || !take) return;
		this.uploading[setId] = (this.uploading[setId] ?? 0) + 1;
		try {
			const q = [
				`quizId=${encodeURIComponent(this.quiz.id)}`,
				`attempt=${this.attempt}`,
				`setId=${encodeURIComponent(setId)}`,
				`seconds=${Math.round(take.seconds)}`
			].join('&');
			await call(`/api/cobe/audio?${q}`, {
				method: 'PUT',
				headers: { 'Content-Type': blob.type.split(';')[0] },
				body: blob
			});
			this.cloud[setId] = takeId;
		} finally {
			this.uploading[setId] -= 1;
		}
	}

	async #move(): Promise<void> {
		if (this.preview) return;
		await call(
			'/api/cobe/session',
			jsonInit('PATCH', {
				quizId: this.quiz.id,
				attempt: this.attempt,
				part: this.part,
				topic: this.topic
			})
		);
	}

	/** Part A: picks a topic; the other topic's recordings are deleted (here and in the cloud). */
	async pickTopic(setId: string): Promise<void> {
		const others = this.setsOf(0)
			.map((s) => s.id)
			.filter((id) => id !== setId);
		for (const id of others) {
			delete this.takes[id];
			delete this.cloud[id];
		}
		if (!this.preview) await deleteTakes(this.quiz.id, others);
		this.topic = setId;
		await this.#move();
	}

	/** The next part; the current one is locked from now on. */
	async nextPart(): Promise<void> {
		this.part = Math.min(this.part + 1, this.quiz.parts.length - 1);
		await this.#move();
	}

	/** The sets that count: Part A's chosen topic, every other set. */
	get answerSets(): CobeSet[] {
		return this.sets.filter((s) => s.partIndex !== 0 || s.id === (this.topic ?? this.sets[0]?.id));
	}

	/** The newest take of a set, the default choice (and the one a time-out submits). */
	latest(setId: string): RunTake | undefined {
		return this.takes[setId]?.at(-1);
	}

	/**
	 * Before grading: each chosen take of 20 seconds or more becomes its set's cloud copy (uploaded
	 * again if it isn't). Then this device's recordings are deleted. Returns the sets to grade.
	 */
	async prepare(chosen: Record<string, number>, minSeconds: number): Promise<string[]> {
		const graded: string[] = [];
		for (const set of this.answerSets) {
			const take = this.takes[set.id]?.find((t) => t.id === chosen[set.id]);
			if (!take || take.seconds < minSeconds) continue;
			if (this.cloud[set.id] !== take.id) await this.#upload(set.id, take.id);
			graded.push(set.id);
		}
		await deleteTakes(this.quiz.id);
		return graded;
	}

	/** Grades sets from their cloud copies (a retry sends only the failed ones). */
	async grade(setIds: string[], level: '4' | '5'): Promise<Record<string, SpeakingVerdict | null>> {
		const res = await call(
			'/api/cobe/grade',
			jsonInit('POST', { quizId: this.quiz.id, attempt: this.attempt, level, sets: setIds })
		);
		return (await res.json()).results;
	}

	/** Frees the in-memory audio links. */
	destroy(): void {
		for (const list of Object.values(this.takes))
			for (const t of list) if (t.local) URL.revokeObjectURL(t.url);
	}
}
