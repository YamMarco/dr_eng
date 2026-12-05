// A COBE set's recording, as the browser recorded it (raw body): stored as the set's cloud copy,
// replacing the previous one (server/cobe.ts). Query: quizId, attempt, setId, seconds.
import { error, json } from '@sveltejs/kit';
import { z } from 'zod';
import { MAX_AUDIO_BYTES, MAX_TAKE_SECONDS, audioType } from '$lib/cobe/exam';
import { requireCobe, saveRecording } from '$lib/server/cobe';
import type { RequestHandler } from './$types';

const query = z.object({
	quizId: z.string().min(1).max(80),
	attempt: z.coerce.number().int().positive(),
	setId: z.string().min(1).max(20),
	seconds: z.coerce
		.number()
		.min(0)
		.max(MAX_TAKE_SECONDS + 5)
});

export const PUT: RequestHandler = async ({ request, url, locals }) => {
	await requireCobe(locals);
	const req = query.safeParse(Object.fromEntries(url.searchParams));
	if (!req.success) throw error(400, 'bad request');
	const mediaType = audioType(request.headers.get('content-type'));
	if (!mediaType) throw error(415, 'expected browser audio');
	const length = Number(request.headers.get('content-length') ?? 0);
	if (length > MAX_AUDIO_BYTES) throw error(413, 'recording too big');
	const bytes = new Uint8Array(await request.arrayBuffer());
	if (bytes.length === 0 || bytes.length > MAX_AUDIO_BYTES)
		throw error(413, 'recording is empty or too big');
	await saveRecording(locals, req.data, { bytes, mediaType });
	return json({ ok: true });
};
