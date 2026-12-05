// The COBE exam in progress (server/cobe.ts): GET reads it (any device continues it), POST starts
// it (or returns the one already running), PATCH moves it on (part, Part A topic).
import { error, json } from '@sveltejs/kit';
import { z } from 'zod';
import { jsonBody } from '$lib/server/llmRoute';
import { getSession, moveSession, requireCobe, startSession } from '$lib/server/cobe';
import type { RequestHandler } from './$types';

const quizId = z.string().min(1).max(80);
const attempt = z.number().int().positive();

export const GET: RequestHandler = async ({ url, locals }) => {
	await requireCobe(locals);
	const id = quizId.safeParse(url.searchParams.get('quizId'));
	if (!id.success) throw error(400, 'bad request');
	return json(await getSession(locals, id.data));
};

export const POST: RequestHandler = async ({ request, locals }) => {
	await requireCobe(locals);
	const req = await jsonBody(request, z.object({ quizId, attempt }));
	return json(await startSession(locals, req.quizId, req.attempt));
};

export const PATCH: RequestHandler = async ({ request, locals }) => {
	await requireCobe(locals);
	const req = await jsonBody(
		request,
		z.object({
			quizId,
			attempt,
			part: z.number().int().min(0).max(10),
			topic: z.string().max(20).optional()
		})
	);
	await moveSession(locals, req.quizId, req.attempt, { part: req.part, topic: req.topic });
	return json({ ok: true });
};
