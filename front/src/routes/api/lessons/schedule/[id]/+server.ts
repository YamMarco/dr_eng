// Staff lesson schedule: move, resize, cancel or restore one lesson (PATCH), or delete one
// added by mistake (DELETE). A cancelled lesson stays on record.
import { error, json } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { lessons } from '$lib/server/db/schema';
import { jsonBody } from '$lib/server/llmRoute';
import { lessonPatch, scheduleDb, scheduledColumns, toScheduled } from '$lib/server/lessons';
import { fromIsraelLocal } from '$lib/liveLesson';
import type { RequestHandler } from './$types';

function lessonId(raw: string): string {
	const parsed = z.uuid().safeParse(raw);
	if (!parsed.success) error(404, 'no such lesson');
	return parsed.data;
}

export const PATCH: RequestHandler = async ({ params, request, locals }) => {
	const db = scheduleDb(locals);
	const id = lessonId(params.id);
	const { start, ...rest } = await jsonBody(request, lessonPatch);
	const [row] = await db
		.update(lessons)
		.set({ ...rest, ...(start ? { startsAt: new Date(fromIsraelLocal(start)) } : {}) })
		.where(eq(lessons.id, id))
		.returning(scheduledColumns);
	if (!row) error(404, 'no such lesson');
	return json(toScheduled(row));
};

export const DELETE: RequestHandler = async ({ params, locals }) => {
	const db = scheduleDb(locals);
	await db.delete(lessons).where(eq(lessons.id, lessonId(params.id)));
	return new Response(null, { status: 204 });
};
