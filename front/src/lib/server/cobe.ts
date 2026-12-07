// A COBE exam in progress, on the server: one session row per user and exam (cobe_sessions) and
// the latest recording of each set in the private `cobe-audio` bucket, at <user>/<quiz>/<set>.
// Any device continues the session on the server's clock. Submitting grades the chosen
// recordings (server/speaking.ts) into exam_attempts (the 24h lock, server/examLock.ts); once
// every set is graded the audio and the session are deleted. Only the server touches the bucket
// (secret key); students get short-lived links to their own files.
import { error } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { getQuizNode } from '$lib/quiz';
import type { QuizNode } from '$lib/quiz/types';
import { examLocked } from '$lib/quiz/retake';
import { SESSION_GRACE_MS, cobeSets, examMs, isCobe } from '$lib/cobe/exam';
import type { CobeExpired, CobeSessionView, CobeState } from '$lib/cobe/types';
import type { SpeakingVerdict } from '$lib/feedback/types';
import { db } from './db';
import { cobeSessions as t, examAttempts } from './db/schema';
import { adminClient } from './supabase';
import { access, billingEnabled } from './billing';
import { cobeVisible } from '$lib/flags';
import { gradeRecording } from './speaking';
import { signedClipUrls } from './cobeClips';
import { storedClipPaths } from '$lib/cobe/clips';

const BUCKET = 'cobe-audio';
const LINK_SECONDS = 15 * 60;

type Row = typeof t.$inferSelect;

export function cobeExam(quizId: string): QuizNode {
	const quiz = getQuizNode(quizId);
	if (!quiz || !isCobe(quiz)) throw error(400, 'unknown exam');
	return quiz;
}

function need(locals: App.Locals): string {
	if (!db || !locals.userId) throw error(503, 'accounts are not configured');
	return locals.userId;
}

/** Signed in, COBE open to them, and (billing on) a plan with COBE; else 401/403/402. */
export async function requireCobe(locals: App.Locals): Promise<void> {
	if (!locals.userId) throw error(401, 'sign in required');
	if (!cobeVisible(locals.isAdmin)) throw error(403, 'not open yet');
	if (!locals.isAdmin && billingEnabled && !(await access(locals.userId)).cobe)
		throw error(402, 'no active plan');
}

function storage() {
	const client = adminClient();
	if (!client) throw error(503, 'storage is not configured');
	return client.storage.from(BUCKET);
}

const folder = (userId: string, quizId: string) => `${userId}/${quizId}`;

async function getRow(userId: string, quizId: string): Promise<Row | undefined> {
	const [row] = await db!
		.select()
		.from(t)
		.where(and(eq(t.userId, userId), eq(t.quizId, quizId)));
	return row;
}

const endOf = (row: Row, quiz: QuizNode) => row.startedAt.getTime() + examMs(quiz);
const isTimeUp = (row: Row, quiz: QuizNode) => Date.now() >= endOf(row, quiz);
/** Past the time and the grace a submit in flight gets. */
const isOver = (row: Row, quiz: QuizNode) => Date.now() > endOf(row, quiz) + SESSION_GRACE_MS;

/** Whether this session's attempt was submitted (it has a row in exam_attempts). */
async function wasSubmitted(row: Row): Promise<boolean> {
	const [done] = await db!
		.select({ attempt: examAttempts.attempt })
		.from(examAttempts)
		.where(and(eq(examAttempts.userId, row.userId), eq(examAttempts.quizId, row.quizId)));
	return done?.attempt === row.attempt;
}

/**
 * The time ran out with the exam open and not submitted (the student left): the attempt is
 * recorded unfinished, with no grades, and locks the exam like a submit (24h from the end of its
 * time). The recordings and the session are deleted. Returns when the time ended.
 */
async function expire(row: Row, quiz: QuizNode): Promise<number> {
	const end = endOf(row, quiz);
	const values = {
		attempt: row.attempt,
		grades: {},
		startedAt: row.startedAt,
		doneAt: new Date(end)
	};
	await db!
		.insert(examAttempts)
		.values({ userId: row.userId, quizId: row.quizId, ...values })
		.onConflictDoUpdate({ target: [examAttempts.userId, examAttempts.quizId], set: values });
	await dropSession(row.userId, row.quizId);
	return end;
}

async function view(row: Row, quiz: QuizNode): Promise<CobeSessionView> {
	const urls: Record<string, string> = {};
	const ids = Object.keys(row.state.sets);
	if (ids.length) {
		const { data } = await storage().createSignedUrls(
			ids.map((id) => `${folder(row.userId, row.quizId)}/${id}`),
			LINK_SECONDS
		);
		data?.forEach((d, i) => d.signedUrl && (urls[ids[i]] = d.signedUrl));
	}
	return {
		attempt: row.attempt,
		elapsedMs: Date.now() - row.startedAt.getTime(),
		state: row.state,
		urls,
		clips: await signedClipUrls(storedClipPaths(quiz.parts.flatMap((p) => p.screens)))
	};
}

/** Deletes the session's recordings and row. */
export async function dropSession(userId: string, quizId: string): Promise<void> {
	const { data } = await storage().list(folder(userId, quizId));
	if (data?.length) await storage().remove(data.map((f) => `${folder(userId, quizId)}/${f.name}`));
	await db!.delete(t).where(and(eq(t.userId, userId), eq(t.quizId, quizId)));
}

/** Every COBE session and recording of a user (account deletion). */
export async function dropAllSessions(userId: string): Promise<void> {
	const rows = await db!.select({ quizId: t.quizId }).from(t).where(eq(t.userId, userId));
	for (const { quizId } of rows) await dropSession(userId, quizId);
}

/**
 * The exam in progress, or null (none, or graded long ago: then it's dropped). Its time ran out
 * before a submit: expired (locked, recorded unfinished). A submitted attempt whose grading failed
 * stays open for a retry.
 */
export async function getSession(
	locals: App.Locals,
	quizId: string
): Promise<CobeSessionView | CobeExpired | null> {
	const userId = need(locals);
	const quiz = cobeExam(quizId);
	const row = await getRow(userId, quizId);
	if (!row) return null;
	if (isTimeUp(row, quiz) && !(await wasSubmitted(row)))
		return { expired: await expire(row, quiz) };
	if (isOver(row, quiz) && !Object.keys(row.state.sets).length) {
		await dropSession(userId, quizId);
		return null;
	}
	return view(row, quiz);
}

/** Starts the exam, or returns the one already running (another device started it). */
export async function startSession(
	locals: App.Locals,
	quizId: string,
	attempt: number
): Promise<CobeSessionView> {
	const userId = need(locals);
	const quiz = cobeExam(quizId);
	let row = await getRow(userId, quizId);
	if (row && !isTimeUp(row, quiz)) return view(row, quiz);
	// Its time ran out unsubmitted: it counts (and locks) before a new one may start.
	if (row && !(await wasSubmitted(row))) {
		await expire(row, quiz);
		row = undefined;
	}
	if (!locals.isAdmin) {
		const [done] = await db!
			.select()
			.from(examAttempts)
			.where(and(eq(examAttempts.userId, userId), eq(examAttempts.quizId, quizId)));
		if (examLocked(done, attempt, Date.now())) throw error(429, 'exam locked');
	}
	if (row) await dropSession(userId, quizId);
	const [fresh] = await db!
		.insert(t)
		.values({ userId, quizId, attempt, state: { part: 0, sets: {} } })
		.returning();
	return view(fresh, quiz);
}

/** Moves the session on: the part (never back) and Part A's topic. */
export async function moveSession(
	locals: App.Locals,
	quizId: string,
	attempt: number,
	next: Pick<CobeState, 'part' | 'topic'>
): Promise<void> {
	const userId = need(locals);
	const quiz = cobeExam(quizId);
	const row = await getRow(userId, quizId);
	if (!row || row.attempt !== attempt) throw error(409, 'no such session');
	const topics = cobeSets(quiz).filter((s) => s.partIndex === 0);
	if (next.topic !== undefined && !topics.some((s) => s.id === next.topic))
		throw error(400, 'bad topic');
	const part = Math.min(Math.max(row.state.part, next.part), quiz.parts.length - 1);
	// A new topic drops the other topic's recording.
	const sets = { ...row.state.sets };
	const dropped = topics.filter((s) => s.id !== next.topic && sets[s.id]).map((s) => s.id);
	if (next.topic && dropped.length) {
		await storage().remove(dropped.map((id) => `${folder(userId, quizId)}/${id}`));
		for (const id of dropped) delete sets[id];
	}
	await db!
		.update(t)
		.set({ state: { part, topic: next.topic ?? row.state.topic, sets } })
		.where(and(eq(t.userId, userId), eq(t.quizId, quizId)));
}

/** Stores a set's recording as its cloud copy (replaces the previous one). */
export async function saveRecording(
	locals: App.Locals,
	req: { quizId: string; attempt: number; setId: string; seconds: number },
	audio: { bytes: Uint8Array; mediaType: string }
): Promise<void> {
	const userId = need(locals);
	const quiz = cobeExam(req.quizId);
	const set = cobeSets(quiz).find((s) => s.id === req.setId);
	if (!set) throw error(400, 'bad set');
	const row = await getRow(userId, req.quizId);
	if (!row || row.attempt !== req.attempt) throw error(409, 'no such session');
	if (set.partIndex < row.state.part) throw error(409, 'part is locked');
	if (isOver(row, quiz)) throw error(409, 'time is over');
	const { error: uploadError } = await storage().upload(
		`${folder(userId, req.quizId)}/${req.setId}`,
		audio.bytes,
		{ contentType: audio.mediaType, upsert: true }
	);
	if (uploadError) throw new Error(`cobe upload failed: ${uploadError.message}`);
	// Read again: another set may have been saved meanwhile (jsonb_set would be atomic; this is
	// one student on one exam, so last write wins per set at worst).
	const fresh = (await getRow(userId, req.quizId)) ?? row;
	await db!
		.update(t)
		.set({
			state: {
				...fresh.state,
				sets: { ...fresh.state.sets, [req.setId]: { seconds: req.seconds, type: audio.mediaType } }
			}
		})
		.where(and(eq(t.userId, userId), eq(t.quizId, req.quizId)));
}

/** The sets of a submit that the server will grade: in the session, in the cloud, 20s or more. */
export async function setsToGrade(
	locals: App.Locals,
	quizId: string,
	attempt: number,
	setIds: string[]
): Promise<{ row: Row; ids: string[] }> {
	const userId = need(locals);
	const row = await getRow(userId, quizId);
	if (!row || row.attempt !== attempt) throw error(409, 'no such session');
	return { row, ids: setIds.filter((id) => row.state.sets[id]) };
}

/** Grades each set from its cloud recording, in parallel; a failed set is null (a retry). */
export async function gradeSets(
	row: Row,
	ids: string[],
	level: '4' | '5'
): Promise<Record<string, SpeakingVerdict | null>> {
	const quiz = cobeExam(row.quizId);
	const sets = new Map(cobeSets(quiz).map((s) => [s.id, s]));
	const out: Record<string, SpeakingVerdict | null> = {};
	await Promise.all(
		ids.map(async (id) => {
			const set = sets.get(id)!;
			try {
				const { data, error: e } = await storage().download(
					`${folder(row.userId, row.quizId)}/${id}`
				);
				if (e || !data) throw new Error(`cobe download failed: ${e?.message}`);
				out[id] = await gradeRecording({
					level,
					part: set.part,
					question: set.prompt,
					clip: set.clip,
					seconds: row.state.sets[id].seconds,
					audio: {
						bytes: new Uint8Array(await data.arrayBuffer()),
						mediaType: row.state.sets[id].type
					}
				});
			} catch (e) {
				console.error(`cobe set ${id} failed:`, e);
				out[id] = null;
			}
		})
	);
	return out;
}
