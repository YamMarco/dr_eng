// Server side of the group lessons: who gets in and who hosts, the schedule reads, and the
// staff schedule's input schemas. Video: server/daily.ts.
import { dev } from '$app/environment';
import { error } from '@sveltejs/kit';
import { and, asc, eq, gte, lte } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '$lib/server/db';
import { lessons } from '$lib/server/db/schema';
import { access } from '$lib/server/billing';
import { dailyEnabled } from '$lib/server/daily';
import { accountsEnabled } from '$lib/server/supabase';
import {
	joinOpen,
	MINUTES_MAX,
	MINUTES_MIN,
	SERIES_MAX,
	type CalendarLesson,
	type LessonSlot,
	type ScheduledLesson
} from '$lib/liveLesson';

/** Hosts run the lessons: staff and teachers. All hosts have the same powers in the call. */
const hosts = (locals: App.Locals) => locals.isAdmin === true || locals.isTeacher === true;

/** Off (503) without Daily, the DB or a signed-in user. Fails closed: a failed access check
 *  throws, it never opens the lesson. Hosts pass. */
export async function lessonAccess(locals: App.Locals) {
	if (!dailyEnabled || !db || !locals.userId) error(503, 'lessons are not configured');
	const host = hosts(locals);
	const ok = host || !!(await access(locals.userId)).lessons;
	return { db, userId: locals.userId, host, teacher: locals.isTeacher === true, ok };
}

/** Hosts only (second check after hooks.server.ts; dev is open), and the schedule needs the
 *  database. */
export function scheduleDb(locals: App.Locals) {
	if (!dev && !(accountsEnabled && hosts(locals))) error(403, 'hosts only');
	if (!db) error(503, 'database is not configured');
	return db;
}

/** A lesson still ahead or still joinable ends at most this long ago (longest lesson + the
 *  30 minutes after it). The exact window is liveLesson's `nextSlot` / `joinOpen`. */
const RECENT_MS = (MINUTES_MAX + 30) * 60_000;

/** The lessons that are not cancelled and may still be ahead or joinable, earliest first. */
export async function upcoming(database: NonNullable<typeof db>, limit = 5) {
	const rows = await database
		.select({
			id: lessons.id,
			startsAt: lessons.startsAt,
			minutes: lessons.minutes,
			ended: lessons.ended
		})
		.from(lessons)
		.where(
			and(eq(lessons.cancelled, false), gte(lessons.startsAt, new Date(Date.now() - RECENT_MS)))
		)
		.orderBy(asc(lessons.startsAt))
		.limit(limit);
	return rows.map((row) => ({
		id: row.id,
		start: row.startsAt.toISOString(),
		minutes: row.minutes,
		ended: row.ended
	})) satisfies (LessonSlot & { id: string })[];
}

/** The lesson whose join window is now, if any, even if a host closed it (`ended`). */
export async function lessonNow(database: NonNullable<typeof db>) {
	const now = Date.now();
	return (await upcoming(database)).find((slot) => joinOpen({ ...slot, ended: false }, now));
}

const DAY_MS = 86_400_000;

/** The students' calendar: about a month back to half a year ahead, cancelled ones too. */
export async function calendarLessons(database: NonNullable<typeof db>): Promise<CalendarLesson[]> {
	const now = Date.now();
	const rows = await database
		.select({
			startsAt: lessons.startsAt,
			minutes: lessons.minutes,
			cancelled: lessons.cancelled,
			ended: lessons.ended
		})
		.from(lessons)
		.where(
			and(
				gte(lessons.startsAt, new Date(now - 40 * DAY_MS)),
				lte(lessons.startsAt, new Date(now + 190 * DAY_MS))
			)
		)
		.orderBy(asc(lessons.startsAt));
	return rows.map((row) => ({
		start: row.startsAt.toISOString(),
		minutes: row.minutes,
		cancelled: row.cancelled,
		ended: row.ended
	}));
}

/** The columns the staff page gets, as a ScheduledLesson. */
export const scheduledColumns = {
	id: lessons.id,
	startsAt: lessons.startsAt,
	minutes: lessons.minutes,
	cancelled: lessons.cancelled,
	ended: lessons.ended
};

export function toScheduled(row: {
	id: string;
	startsAt: Date;
	minutes: number;
	cancelled: boolean;
	ended: boolean;
}): ScheduledLesson {
	return {
		id: row.id,
		start: row.startsAt.toISOString(),
		minutes: row.minutes,
		cancelled: row.cancelled,
		ended: row.ended
	};
}

/** Israel wall-clock time from a datetime-local input: 2026-11-12T18:00. */
const local = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
const minutes = z.number().int().min(MINUTES_MIN).max(MINUTES_MAX);

/** A new weekly series: the first lesson's Israel time, its length and how many weeks. */
export const seriesFields = z.object({
	start: local,
	minutes,
	weeks: z.number().int().min(1).max(SERIES_MAX)
});

/** One lesson moved, resized, cancelled or restored. */
export const lessonPatch = z
	.object({ start: local, minutes, cancelled: z.boolean() })
	.partial()
	.refine((patch) => Object.keys(patch).length > 0);
