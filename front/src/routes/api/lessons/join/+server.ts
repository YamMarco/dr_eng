// POST { name }: a pass to join the lesson that is open now, under that name (the one others
// see). Checked on every join, so a plan that ended, or a lesson a host closed, gets no pass.
// Hosts (staff, teachers) join as the room's owners; a teacher's name gets the teacher mark.
// The user comes from the verified token (hooks.server.ts), never the body.
import { error, json } from '@sveltejs/kit';
import { z } from 'zod';
import { ensureRoom, joinToken } from '$lib/server/daily';
import { lessonAccess, lessonNow } from '$lib/server/lessons';
import { jsonBody } from '$lib/server/llmRoute';
import { joinWindow, NAME_MAX, NAME_MIN, NAME_PATTERN, type LessonJoin } from '$lib/liveLesson';
import type { RequestHandler } from './$types';

const nameBody = z.object({
	name: z.string().trim().min(NAME_MIN).max(NAME_MAX).regex(NAME_PATTERN)
});

export const POST: RequestHandler = async ({ request, locals }) => {
	const { db, userId, host, teacher, ok } = await lessonAccess(locals);
	if (!ok) error(403, 'no group lessons in this plan');
	const { name } = await jsonBody(request, nameBody);

	const lesson = await lessonNow(db);
	if (!lesson) error(409, 'no lesson is open now');
	if (lesson.ended) error(410, 'the lesson was closed');

	const { opens, closes } = joinWindow(lesson);
	try {
		const url = await ensureRoom(lesson.id, opens, closes);
		const token = await joinToken({ lessonId: lesson.id, userId, name, host, teacher, closes });
		return json({ url, token, start: lesson.start, host } satisfies LessonJoin);
	} catch {
		error(502, 'video unavailable');
	}
};
