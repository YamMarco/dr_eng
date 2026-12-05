// Submitting a COBE exam: the chosen recording of each set (already the set's cloud copy) is
// graded from the bucket, in parallel (server/speaking.ts). Each set is graded once per attempt
// and kept in exam_attempts (the 24h lock); a retry grades only the sets that failed. Once every
// set is graded, the recordings and the session are deleted. Sets under 20 seconds never come
// here: they score 0 on the client. Reply: { results: { [setId]: verdict | null } }.
import { z } from 'zod';
import { jsonBody, llmRoute } from '$lib/server/llmRoute';
import { openAttempt, saveAttempt } from '$lib/server/examLock';
import { cobeExam, dropSession, gradeSets, requireCobe, setsToGrade } from '$lib/server/cobe';
import { cobeSets } from '$lib/cobe/exam';
import type { PartVerdict, SpeakingVerdict } from '$lib/feedback/types';

const body = z.object({
	quizId: z.string().min(1).max(80),
	attempt: z.number().int().positive(),
	level: z.enum(['4', '5']),
	sets: z.array(z.string().min(1).max(20)).max(8)
});

export const POST = llmRoute({
	failure: 'cobe grading failed',
	parse: async ({ request, locals }) => {
		await requireCobe(locals);
		const req = await jsonBody(request, body);
		const known = new Set(cobeSets(cobeExam(req.quizId)).map((s) => s.id));
		const { row, ids } = await setsToGrade(
			locals,
			req.quizId,
			req.attempt,
			[...new Set(req.sets)].filter((id) => known.has(id))
		);
		const done = (await openAttempt(locals, req)) as Record<string, SpeakingVerdict>;
		return { ...req, row, ids, done };
	},
	activity: 'speak',
	calls: (req) => req.ids.filter((id) => !req.done[id]).length,
	run: async (req, { locals }) => {
		const graded = await gradeSets(
			req.row,
			req.ids.filter((id) => !req.done[id]),
			req.level
		);
		const fresh = Object.fromEntries(
			Object.entries(graded).filter((e): e is [string, SpeakingVerdict] => !!e[1])
		) as Record<string, PartVerdict>;
		const results = Object.fromEntries(
			req.ids.map((id) => [id, req.done[id] ?? graded[id] ?? null])
		);
		const complete = Object.values(results).every(Boolean);
		await saveAttempt(locals, req, fresh, complete);
		if (complete) await dropSession(req.row.userId, req.quizId);
		return { results };
	}
});
