// Client side of /api/speak: a take's audio -> the AI's transcript, rubric
// bands and tips. Works from the mobile build too (apiFetch). The audio goes
// as the browser recorded it (compressed speech, see recorder.svelte.ts).
import { bytesBase64 } from '$lib/audioWav';
import { ApiError, apiOk, jsonInit } from '$lib/api';
import { audioType } from '$lib/cobe/exam';
import type { CobeLevel, CobePart } from './speaking';
import type { SpeakingVerdict } from './types';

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
	const res = await apiOk(
		'/api/speak',
		jsonInit({
			level: input.level,
			part: input.part,
			question: input.question,
			seconds: input.seconds,
			mediaType,
			audio: bytesBase64(new Uint8Array(await blob.arrayBuffer()))
		})
	);
	return res.json();
}
