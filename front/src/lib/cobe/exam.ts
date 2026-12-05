// A COBE exam's sets and limits, read from its content the same way on the client and the server.
import { screensWithIds } from '../quiz/screenIds.ts';
import type { QuizNode } from '../quiz/types.ts';
import type { CobeSet } from './types.ts';

/** Auto-stop: a set's recording runs at most this long. */
export const MAX_TAKE_SECONDS = 210;
/** Compressed speech (~32 kbps) for MAX_TAKE_SECONDS is ~0.85 MB; room for browsers that ignore the bitrate. */
export const MAX_AUDIO_BYTES = 3 * 1024 * 1024;
/** The audio types browsers record (MediaRecorder): webm/ogg Opus, mp4/AAC on Safari. */
export const AUDIO_TYPES = ['audio/webm', 'audio/ogg', 'audio/mp4'];
/** After the exam's time: how long a submit in flight (its last uploads) is still accepted. */
export const SESSION_GRACE_MS = 5 * 60_000;

export const isCobe = (quiz: QuizNode) => quiz.module === 'cobe';

/** The exam's length (ms). */
export const examMs = (quiz: QuizNode) => (quiz.options.durationMinutes ?? 30) * 60_000;

/** Every set of the exam, in order. Part A's sets are its topics (choose 1). */
export function cobeSets(quiz: QuizNode): CobeSet[] {
	return quiz.parts.flatMap((part, partIndex) => {
		const video = part.screens.find((s) => s.type === 'video');
		const clip = video?.type === 'video' ? video.transcript : undefined;
		return screensWithIds(part).flatMap(({ id, screen }) =>
			screen.type === 'speak'
				? [
						{
							id,
							part: screen.part ?? 'A',
							partIndex,
							prompt: screen.prompt,
							points: screen.points ?? 0,
							...(clip && { clip })
						}
					]
				: []
		);
	});
}

/** The audio type without codec parameters ("audio/webm;codecs=opus" -> "audio/webm"), if allowed. */
export function audioType(type: string | null | undefined): string | undefined {
	const base = type?.split(';')[0].trim().toLowerCase();
	return base && AUDIO_TYPES.includes(base) ? base : undefined;
}
