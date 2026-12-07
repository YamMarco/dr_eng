// The in-memory working copy for the exam editor (/edit-exam), scoped to one
// module's exams - the exam-side sibling of editModel.svelte.ts. Holds
// QuizNode[] instead of LessonNode[]; a QuizPart plays the role a lesson node
// plays for editModel (one screen-bucket picker level up from a screen), so
// there's no preface/graph concept here, just a flat list of exams and each
// exam's parts. Unlike lessons, an exam's routing/list metadata (uuid, kind,
// year) lives directly on the QuizNode itself (see $lib/quiz/types.ts) - the
// $lib/quizzes registry is a derived view, not a second file to save.
//
// Detachable — part of src/lib/content-edit/. See README.md.

import { getQuizNodesByModule } from '$lib/quiz';
import { screensWithIds } from '$lib/quiz/screenIds';
import type { QuizNode, QuizOptions, QuizPart, QuizKind } from '$lib/quiz';
import type { LessonScreen } from '$lib/lesson-screens/types';
import { blankScreen } from './screenSkeletons';
import type { ScreenPath } from './screenPath';
import type { Bucket, EditModelLike } from './editModelTypes';
import { EditHistory } from './editHistory.svelte';
import { TitleEdits } from './titleEdits.svelte';

function clone<T>(v: T): T {
	return JSON.parse(JSON.stringify(v)) as T;
}

/** A COBE set without a fixed id keeps the id its position gives it today, so recordings and
 *  grades already stored under it stay with it once sets move. */
function freezeSetIds(quiz: QuizNode) {
	for (const part of quiz.parts)
		for (const { id, screen } of screensWithIds(part))
			if (screen.type === 'speak') screen.setId ??= id;
}

class ExamEditModel implements EditModelLike {
	moduleId = $state('');
	quizzes = $state<QuizNode[]>([]);
	#dirty = $state(false);
	selectedQuizId = $state<string | null>(null);
	selectedPath = $state<ScreenPath | null>(null);

	#baseline = '';

	/** Hebrew titles: `<examId>`, `<examId>.description`, `<examId>.<partId>`. */
	readonly titles = new TitleEdits();

	#history = new EditHistory(
		() => JSON.stringify({ quizzes: this.quizzes, titles: this.titles.map }),
		(snapshot) => this.#restore(snapshot)
	);

	/** Setting true records an undo step; every mutator ends with `dirty = true`. */
	get dirty() {
		return this.#dirty;
	}
	set dirty(v: boolean) {
		this.#dirty = v;
		if (v) this.#history.commit();
	}

	get canUndo() {
		return this.#history.canUndo;
	}
	get canRedo() {
		return this.#history.canRedo;
	}
	undo() {
		this.#history.undo();
	}
	redo() {
		this.#history.redo();
	}

	#restore(snapshot: string) {
		const parsed = JSON.parse(snapshot) as { quizzes: QuizNode[]; titles: Record<string, string> };
		this.quizzes = parsed.quizzes;
		this.titles.restore(parsed.titles);
		if (!this.node(this.selectedQuizId ?? '')) {
			this.selectedQuizId = this.quizzes[0]?.id ?? null;
			this.selectedPath = null;
		} else if (
			this.selectedQuizId &&
			this.selectedPath &&
			!this.screenAt(this.selectedQuizId, this.selectedPath)
		)
			this.selectedPath = null;
		this.#dirty = this.hasChanges;
	}

	load(moduleId: string) {
		this.moduleId = moduleId;
		this.quizzes = clone(getQuizNodesByModule(moduleId));
		if (moduleId === 'cobe') for (const q of this.quizzes) freezeSetIds(q);
		this.titles.load();
		this.#snapshotBaseline();
		this.dirty = false;
		this.selectedQuizId = this.quizzes[0]?.id ?? null;
		this.selectedPath = null;
		this.#history.reset();
	}

	#snapshotBaseline() {
		this.#baseline = JSON.stringify(this.quizzes);
	}

	/** Anything a save would write: exam changes or title changes. */
	get hasChanges(): boolean {
		return JSON.stringify(this.quizzes) !== this.#baseline || this.titles.changed;
	}

	markClean() {
		this.#snapshotBaseline();
		this.titles.markClean();
		this.dirty = false;
	}

	touch() {
		if (this.#history.commit()) this.#dirty = true;
	}

	/** Node-level diff against the last-loaded/saved baseline - same
	 *  "untouched entries pass through" merge contract editModel uses for
	 *  lesson sections. */
	changes(): { upserts: QuizNode[]; deletes: string[] } {
		const baseline: QuizNode[] = JSON.parse(this.#baseline || '[]');
		const baseById = new Map(baseline.map((q) => [q.id, q]));
		const upserts = this.quizzes
			.filter((q) => JSON.stringify(q) !== JSON.stringify(baseById.get(q.id)))
			.map((q) => clone(q));
		const currentIds = new Set(this.quizzes.map((q) => q.id));
		const deletes = baseline.map((q) => q.id).filter((id) => !currentIds.has(id));
		return { upserts, deletes };
	}

	node(id: string): QuizNode | undefined {
		return this.quizzes.find((q) => q.id === id);
	}

	get selectedQuiz(): QuizNode | undefined {
		return this.selectedQuizId ? this.node(this.selectedQuizId) : undefined;
	}

	select(quizId: string, path: ScreenPath | null = null) {
		this.selectedQuizId = quizId;
		this.selectedPath = path;
	}

	private shortId(): string {
		let id = `${this.moduleId}-exam-${crypto.randomUUID().slice(0, 6)}`;
		while (this.node(id)) id = `${this.moduleId}-exam-${crypto.randomUUID().slice(0, 6)}`;
		return id;
	}

	private shortPartId(quiz: QuizNode): string {
		let id = `part-${crypto.randomUUID().slice(0, 6)}`;
		while (quiz.parts.some((p) => p.id === id)) id = `part-${crypto.randomUUID().slice(0, 6)}`;
		return id;
	}

	/** COBE, before a save or a try: every set gets a fixed id (new ones random, a copied id
	 *  renewed) and its part's letter. Mutates the working copy, so the ids survive the next save. */
	prepareCobe() {
		if (this.moduleId !== 'cobe') return;
		for (const q of this.quizzes) {
			const seen: string[] = [];
			q.parts.forEach((part, i) => {
				for (const s of part.screens) {
					if (s.type !== 'speak') continue;
					while (!s.setId || seen.includes(s.setId))
						s.setId = `${part.id}-${crypto.randomUUID().slice(0, 6)}`.toLowerCase();
					seen.push(s.setId);
					s.part = (['A', 'B', 'C'] as const)[i] ?? 'C';
				}
			});
		}
	}

	setDraft(id: string, draft: boolean) {
		const q = this.node(id);
		if (!q) return;
		if (draft) q.draft = true;
		else delete q.draft;
		this.dirty = true;
	}

	// -------------------------------------------------------------- exams --
	/** A COBE exam from the official structure, as a draft: A (pick 1 of 2 topics), B, C (clip). */
	addCobeExam(): QuizNode {
		const id = this.shortId();
		const set = (part: 'A' | 'B' | 'C', setId: string, targetSeconds = 60) =>
			({ type: 'speak', part, setId, points: 25, targetSeconds, prompt: '' }) as const;
		const node: QuizNode = {
			id,
			module: 'cobe',
			uuid: `cobe-t-${crypto.randomUUID().slice(0, 4)}`,
			kind: 'assorted',
			draft: true,
			options: { passThreshold: 0.6, durationMinutes: 30, warnAtMinutes: 5 },
			parts: [
				{ id: 'a', points: 25, choose: 1, screens: [set('A', 'a-0'), set('A', 'a-1')] },
				{ id: 'b', points: 25, screens: [set('B', 'b-0', 90)] },
				{
					id: 'c',
					points: 50,
					screens: [{ type: 'video' }, set('C', 'c-1'), set('C', 'c-2')]
				}
			]
		};
		this.quizzes.push(node);
		this.titles.set(id, 'COBE Practice Test');
		this.titles.set(`${id}.a`, 'חלק א׳ - תגובה אישית');
		this.titles.set(`${id}.b`, 'חלק ב׳ - הפרויקט');
		this.titles.set(`${id}.c`, 'חלק ג׳ - הקליפ');
		this.dirty = true;
		this.selectedQuizId = id;
		this.selectedPath = null;
		return node;
	}

	addExam(): QuizNode {
		const id = this.shortId();
		const node: QuizNode = {
			id,
			module: this.moduleId,
			uuid: `${this.moduleId}-t-${crypto.randomUUID().slice(0, 4)}`,
			kind: 'assorted',
			options: {},
			parts: [{ id: 'part-1', screens: [] }]
		};
		this.quizzes.push(node);
		this.titles.set(id, 'מבחן חדש');
		this.titles.set(`${id}.part-1`, 'חלק 1');
		this.dirty = true;
		this.selectedQuizId = id;
		this.selectedPath = null;
		return node;
	}

	deleteExam(id: string) {
		this.quizzes = this.quizzes.filter((q) => q.id !== id);
		this.titles.remove(id);
		if (this.selectedQuizId === id) {
			this.selectedQuizId = this.quizzes[0]?.id ?? null;
			this.selectedPath = null;
		}
		this.dirty = true;
	}

	setTitle(id: string, title: string) {
		this.titles.set(id, title);
		this.dirty = true;
	}

	setDescription(id: string, description: string) {
		this.titles.set(`${id}.description`, description);
		this.dirty = true;
	}

	setExamMeta(id: string, patch: Partial<Pick<QuizNode, 'titleEn'>>) {
		const q = this.node(id);
		if (!q) return;
		Object.assign(q, patch);
		this.dirty = true;
	}

	setExamOptions(id: string, patch: Partial<QuizOptions>) {
		const q = this.node(id);
		if (!q) return;
		Object.assign(q.options, patch);
		this.dirty = true;
	}

	setExamKind(id: string, kind: QuizKind, year?: number) {
		const q = this.node(id);
		if (!q) return;
		q.kind = kind;
		q.year = kind === 'ministry' ? (year ?? q.year ?? new Date().getFullYear()) : undefined;
		this.dirty = true;
	}

	// --------------------------------------------------- EditModelLike (generic) --
	readonly addBucketLabel = '➕ הוספת חלק';

	bucketsOf(quizId: string): Bucket[] {
		const q = this.node(quizId);
		if (!q) return [];
		return q.parts.map((p, i) => ({
			key: p.id,
			label: this.titles.get(`${quizId}.${p.id}`) || `חלק ${i + 1}`,
			note: p.points != null ? `${p.points} נק'` : undefined,
			screens: p.screens
		}));
	}

	private part(quizId: string, bucket: ScreenPath['bucket']): QuizPart | undefined {
		return this.node(quizId)?.parts.find((p) => p.id === bucket);
	}

	screenAt(quizId: string, path: ScreenPath): LessonScreen | undefined {
		return this.part(quizId, path.bucket)?.screens[path.index];
	}

	addScreen(
		quizId: string,
		bucket: ScreenPath['bucket'],
		at = -1,
		type: LessonScreen['type'] = 'mcq'
	) {
		const part = this.part(quizId, bucket);
		if (!part) return;
		const idx = at < 0 ? part.screens.length : at;
		part.screens.splice(idx, 0, blankScreen(type));
		this.dirty = true;
		this.selectedPath = { bucket, index: idx };
	}

	deleteScreen(quizId: string, path: ScreenPath) {
		const part = this.part(quizId, path.bucket);
		if (!part) return;
		part.screens.splice(path.index, 1);
		this.dirty = true;
		if (
			this.selectedPath &&
			this.selectedPath.bucket === path.bucket &&
			this.selectedPath.index === path.index
		)
			this.selectedPath = null;
	}

	applyScreen(quizId: string, path: ScreenPath, screen: LessonScreen) {
		const part = this.part(quizId, path.bucket);
		if (!part) return;
		part.screens[path.index] = screen;
		this.dirty = true;
	}

	/** Swap a screen's type, carrying over any prose fields both shapes share
	 *  - same rule editModel uses for lesson screens. */
	setScreenType(quizId: string, path: ScreenPath, type: LessonScreen['type']) {
		const part = this.part(quizId, path.bucket);
		if (!part) return;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const old = part.screens[path.index] as any;
		if (old?.type === type) return;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const next = blankScreen(type) as any;
		for (const k of ['text', 'prompt', 'instruction', 'title', 'label', 'modelAnswer', 'dir']) {
			if (typeof old?.[k] === 'string' && k in next) next[k] = old[k];
		}
		part.screens[path.index] = next;
		this.dirty = true;
	}

	/** Move a screen within an exam, across parts. */
	moveScreen(quizId: string, from: ScreenPath, to: ScreenPath) {
		const src = this.part(quizId, from.bucket);
		if (!src) return;
		const [screen] = src.screens.splice(from.index, 1);
		if (!screen) return;
		const dst = this.part(quizId, to.bucket);
		if (!dst) return;
		let idx = to.index;
		if (from.bucket === to.bucket && from.index < to.index) idx -= 1;
		idx = Math.max(0, Math.min(idx, dst.screens.length));
		dst.screens.splice(idx, 0, screen);
		this.dirty = true;
		this.selectedPath = { bucket: to.bucket, index: idx };
	}

	// -------------------------------------------------------------- parts --
	addBucket(quizId: string, at = -1) {
		const q = this.node(quizId);
		if (!q) return;
		const idx = at < 0 ? q.parts.length : at;
		const partId = this.shortPartId(q);
		q.parts.splice(idx, 0, { id: partId, screens: [] });
		this.titles.set(`${quizId}.${partId}`, `חלק ${idx + 1}`);
		this.dirty = true;
	}

	duplicateBucket(quizId: string, bucketIndex: number) {
		const q = this.node(quizId);
		if (!q) return;
		const src = q.parts[bucketIndex];
		if (!src) return;
		const partId = this.shortPartId(q);
		q.parts.splice(bucketIndex + 1, 0, { ...clone(src), id: partId });
		this.titles.copy(`${quizId}.${src.id}`, `${quizId}.${partId}`);
		this.dirty = true;
	}

	deleteBucket(quizId: string, bucketIndex: number) {
		const q = this.node(quizId);
		if (!q || q.parts.length <= 1) return;
		const [removed] = q.parts.splice(bucketIndex, 1);
		this.titles.remove(`${quizId}.${removed.id}`);
		this.dirty = true;
	}

	moveBucket(quizId: string, from: number, to: number) {
		const q = this.node(quizId);
		if (!q || from === to) return;
		const [p] = q.parts.splice(from, 1);
		q.parts.splice(to, 0, p);
		this.dirty = true;
	}

	setPartMeta(
		quizId: string,
		partId: string,
		patch: Partial<Pick<QuizPart, 'instructionsHe' | 'points'>>
	) {
		const part = this.part(quizId, partId);
		if (!part) return;
		Object.assign(part, patch);
		this.dirty = true;
	}

	bucketChoose(quizId: string, bucketIndex: number) {
		return this.node(quizId)?.parts[bucketIndex]?.choose;
	}

	setBucketChoose(quizId: string, bucketIndex: number, choose: number | undefined) {
		const part = this.node(quizId)?.parts[bucketIndex];
		if (!part) return;
		if (choose === undefined) delete part.choose;
		else part.choose = choose;
		this.dirty = true;
	}

	setBucketLabel(quizId: string, bucketIndex: number, label: string) {
		const part = this.node(quizId)?.parts[bucketIndex];
		if (!part) return;
		this.titles.set(`${quizId}.${part.id}`, label);
		this.dirty = true;
	}
}

/** One shared instance; `load(moduleId)` seeds it with that module's exams. */
export const examEditModel = new ExamEditModel();
