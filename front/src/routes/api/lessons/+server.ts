// The weekly group lesson (home's lesson card). GET: the next lesson and whether the latest
// one was recorded, for a plan with group lessons (staff pass). Joining: ./join; the
// recording's link: ./recording; the staff schedule: ./schedule.
import { json } from '@sveltejs/kit';
import { latestRecording } from '$lib/server/daily';
import { lessonAccess, upcoming } from '$lib/server/lessons';
import { nextSlot, type LessonsInfo } from '$lib/liveLesson';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals }) => {
	const { db, ok } = await lessonAccess(locals);
	if (!ok) return json({ status: 'locked' } satisfies LessonsInfo);
	const next = nextSlot(await upcoming(db), Date.now());
	// A Daily outage only hides the recording.
	const recording = await latestRecording().catch(() => null);
	return json({
		status: 'open',
		next: next && { start: next.start, minutes: next.minutes },
		recording: recording && { start: recording.start }
	} satisfies LessonsInfo);
};
