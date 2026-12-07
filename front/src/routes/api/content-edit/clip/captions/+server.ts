// Captions (.vtt) for an uploaded clip (staff): the editor extracts the clip's audio, uploads it
// as a temp file (clip/+server.ts) and posts its path. OpenAI Whisper writes timed English
// captions (about a cent a clip); they're stored next to the clip and the audio is deleted.
import { env } from '$env/dynamic/private';
import { error, json } from '@sveltejs/kit';
import { z } from 'zod';
import { checkAuth } from '$lib/content-edit/auth';
import { jsonBody } from '$lib/server/llmRoute';
import { CLIP_PREFIX, clipObject, isStoredClip } from '$lib/cobe/clips';
import { clipStorage } from '$lib/server/cobeClips';
import type { RequestHandler } from './$types';

/** Whisper's own upload limit. */
const MAX_AUDIO_BYTES = 25 * 1024 * 1024;

export const POST: RequestHandler = async ({ request, locals }) => {
	if (!checkAuth(locals)) throw error(403, 'staff only');
	const { audio } = await jsonBody(request, z.object({ audio: z.string().max(80) }));
	if (!isStoredClip(audio) || !audio.startsWith(`${CLIP_PREFIX}tmp-`) || !audio.endsWith('.wav'))
		throw error(400, 'bad audio path');
	if (!env.OPENAI_API_KEY) throw error(503, 'captions need OPENAI_API_KEY');

	const storage = clipStorage();
	const object = clipObject(audio);
	try {
		const { data, error: e } = await storage.download(object);
		if (e || !data) throw error(404, 'audio not found');
		if (data.size > MAX_AUDIO_BYTES) throw error(413, 'the clip is too long for captions');

		const form = new FormData();
		form.append('model', 'whisper-1');
		form.append('language', 'en');
		form.append('response_format', 'vtt');
		form.append('file', data, 'clip.wav');
		const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
			method: 'POST',
			headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}` },
			body: form,
			signal: AbortSignal.timeout(120_000)
		});
		if (!res.ok) throw error(502, `captions failed: ${res.status}`);
		const vtt = await res.text();
		if (!vtt.startsWith('WEBVTT')) throw error(502, 'captions failed: not a vtt');

		const name = `clip-${crypto.randomUUID()}.vtt`;
		const { error: up } = await storage.upload(name, vtt, { contentType: 'text/vtt' });
		if (up) throw error(502, `captions upload failed: ${up.message}`);
		return json({ path: `${CLIP_PREFIX}${name}` });
	} finally {
		await storage.remove([object]);
	}
};
