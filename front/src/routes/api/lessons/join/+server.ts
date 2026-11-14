// POST { name }: a token to join the lesson that is open now, under that name (the one the
// teacher sees). Checked on every join, so a plan that ended simply gets no token.
// Staff join as the room's owner (they can record and remove people).
// The user comes from the verified token (hooks.server.ts), never the body.
import { error, json } from '@sveltejs/kit';
import { z } from 'zod';
import { ensureRoom, joinToken } from '$lib/server/daily';
import { lessonAccess, upcoming } from '$lib/server/lessons';
import { jsonBody } from '$lib/server/llmRoute';
import {
	joinOpen,
	joinWindow,
	NAME_MAX,
	NAME_MIN,
	NAME_PATTERN,
	type LessonJoin
} from '$lib/liveLesson';
import type { RequestHandler } from './$types';

const nameBody = z.object({
	name: z.string().trim().min(NAME_MIN).max(NAME_MAX).regex(NAME_PATTERN)
});

export const POST: RequestHandler = async ({ request, locals }) => {
	const { db, userId, staff, ok } = await lessonAccess(locals);
	if (!ok) error(403, 'no group lessons in this plan');
	const { name } = await jsonBody(request, nameBody);

	const now = Date.now();
	const lesson = (await upcoming(db)).find((slot) => joinOpen(slot, now));
	if (!lesson) error(409, 'no lesson is open now');

	const { opens, closes } = joinWindow(lesson);
	try {
		const url = await ensureRoom(lesson.id, opens, closes);
		const token = await joinToken({ lessonId: lesson.id, userId, name, owner: staff, closes });
		return json({ url, token } satisfies LessonJoin);
	} catch {
		error(502, 'video unavailable');
	}
};
