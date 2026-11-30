// The weekly group lesson (home's card and the lessons screen). GET: the calendar's lessons
// and whether the latest one was recorded, for a plan with group lessons (staff pass).
// Joining: ./join; the recording's link: ./recording; the staff schedule: ./schedule.
import { json } from '@sveltejs/kit';
import { latestRecording } from '$lib/server/daily';
import { calendarLessons, lessonAccess } from '$lib/server/lessons';
import type { LessonsInfo } from '$lib/liveLesson';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals }) => {
	const { db, ok } = await lessonAccess(locals);
	if (!ok) return json({ status: 'locked' } satisfies LessonsInfo);
	// A Daily outage only hides the recording.
	const recording = await latestRecording().catch(() => null);
	return json({
		status: 'open',
		lessons: await calendarLessons(db),
		recording: recording && { start: recording.start }
	} satisfies LessonsInfo);
};
