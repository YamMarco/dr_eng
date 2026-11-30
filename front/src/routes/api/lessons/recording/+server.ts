// GET: a link to watch the latest lesson recording, valid for an hour. Asked on each click,
// so a recording never outlives the plan as a shareable link for long.
import { error, json } from '@sveltejs/kit';
import { latestRecording, recordingLink } from '$lib/server/daily';
import { lessonAccess } from '$lib/server/lessons';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ locals }) => {
	const { ok } = await lessonAccess(locals);
	if (!ok) error(403, 'no group lessons in this plan');
	const recording = await latestRecording().catch(() => error(502, 'video unavailable'));
	if (!recording) error(404, 'no recording');
	const url = await recordingLink(recording.id).catch(() => error(502, 'video unavailable'));
	return json({ url });
};
