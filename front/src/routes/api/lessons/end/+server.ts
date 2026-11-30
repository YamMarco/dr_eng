// POST: a host closes the lesson that is open now, for everyone. It's marked ended first, so
// nobody gets a pass to it again even if Daily is slow, then everyone is removed from the call.
// The user comes from the verified token (hooks.server.ts), never the body.
import { error, json } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { lessons } from '$lib/server/db/schema';
import { endCall } from '$lib/server/daily';
import { lessonAccess, lessonNow } from '$lib/server/lessons';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ locals }) => {
	const { db, host } = await lessonAccess(locals);
	if (!host) error(403, 'hosts only');

	const lesson = await lessonNow(db);
	if (!lesson || lesson.ended) error(409, 'no lesson is open now');

	await db.update(lessons).set({ ended: true }).where(eq(lessons.id, lesson.id));
	try {
		await endCall(lesson.id);
	} catch {
		// Marked ended: the students' screens leave the call on their next check anyway.
		error(502, 'video unavailable');
	}
	return json({ ended: true });
};
