// Client side of /api/speak: a take's audio -> the AI's transcript, rubric
// bands and tips. Works from the mobile build too (apiFetch). The audio goes
// as the browser recorded it (compressed speech, see recorder.svelte.ts).
import { ApiError, apiFetch } from '$lib/api';
import { audioType } from '$lib/cobe/exam';
import type { CobeLevel, CobePart } from './speaking';
import type { SpeakingVerdict } from './types';

export async function blobBase64(blob: Blob): Promise<string> {
	const raw = new Uint8Array(await blob.arrayBuffer());
	// btoa takes a binary string; build it in chunks to stay under the argument limit.
	let binary = '';
	for (let i = 0; i < raw.length; i += 0x8000)
		binary += String.fromCharCode(...raw.subarray(i, i + 0x8000));
	return btoa(binary);
}

export async function requestSpeakingFeedback(input: {
	level: CobeLevel;
	part?: CobePart;
	question: string;
	seconds: number;
	audioUrl: string;
}): Promise<SpeakingVerdict> {
	const blob = await (await fetch(input.audioUrl)).blob();
	const mediaType = audioType(blob.type);
	if (!mediaType) throw new ApiError(415);
	const res = await apiFetch('/api/speak', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			level: input.level,
			part: input.part,
			question: input.question,
			seconds: input.seconds,
			mediaType,
			audio: await blobBase64(blob)
		})
	});
	if (!res.ok) throw new ApiError(res.status);
	return res.json();
}
