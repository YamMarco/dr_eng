// COBE voice feedback on a lesson take: the recording (base64, as the browser recorded it) and
// its question set in, a transcript + rubric bands + Hebrew tips out. No user info reaches the LLM.
import { z } from 'zod';
import { jsonBody, llmRoute } from '$lib/server/llmRoute';
import { gradeRecording } from '$lib/server/speaking';
import { AUDIO_TYPES, MAX_AUDIO_BYTES } from '$lib/cobe/exam';

const body = z.object({
	level: z.enum(['4', '5']),
	part: z.enum(['A', 'B', 'C']).optional(),
	question: z.string().min(1).max(2000),
	seconds: z.number().min(0).max(600),
	mediaType: z.enum(AUDIO_TYPES as [string, ...string[]]),
	audio: z
		.string()
		.min(100)
		.max(Math.ceil((MAX_AUDIO_BYTES * 4) / 3))
});

export const POST = llmRoute({
	failure: 'grading failed',
	parse: ({ request }) => jsonBody(request, body),
	activity: 'speak',
	run: ({ audio, mediaType, ...req }) =>
		gradeRecording({ ...req, audio: { bytes: Buffer.from(audio, 'base64'), mediaType } })
});
