// Staff lesson schedule (/lessons): list the coming and recent lessons (GET) or add a weekly
// series (POST, Israel wall-clock time, so DST doesn't shift it).
import { json } from '@sveltejs/kit';
import { asc, gte } from 'drizzle-orm';
import { lessons } from '$lib/server/db/schema';
import { jsonBody } from '$lib/server/llmRoute';
import { scheduleDb, scheduledColumns, seriesFields, toScheduled } from '$lib/server/lessons';
import { fromIsraelLocal, weeksLater } from '$lib/liveLesson';
import type { RequestHandler } from './$types';

/** Past lessons stay on the page this long. */
const PAST_MS = 14 * 86_400_000;

export const GET: RequestHandler = async ({ locals }) => {
	const db = scheduleDb(locals);
	const rows = await db
		.select(scheduledColumns)
		.from(lessons)
		.where(gte(lessons.startsAt, new Date(Date.now() - PAST_MS)))
		.orderBy(asc(lessons.startsAt));
	return json(rows.map(toScheduled));
};

export const POST: RequestHandler = async ({ request, locals }) => {
	const db = scheduleDb(locals);
	const { start, minutes, weeks } = await jsonBody(request, seriesFields);
	const rows = await db
		.insert(lessons)
		.values(
			Array.from({ length: weeks }, (_, week) => ({
				startsAt: new Date(fromIsraelLocal(weeksLater(start, week))),
				minutes
			}))
		)
		.returning(scheduledColumns);
	return json(rows.map(toScheduled), { status: 201 });
};
