// COBE recording -> verdict, against the official rubric for the student's level. Three steps:
// transcribe the audio, grade the transcript (content, vocabulary, language, and delivery as far
// as the text shows it), and hear the audio for delivery (pronunciation, fluency). Hearing is a
// bonus: when it fails, the transcript's delivery band stands. Only the audio, the question set
// and the level are sent; no user info. Points are computed by feedback/speaking.ts from the bands.
import { z } from 'zod';
import GRADE from './prompts/grade-speaking.md?raw';
import HEAR from './prompts/hear-speaking.md?raw';
import { cobeRubric } from '$lib/content/rubrics';
import type { SpeakingVerdict } from '$lib/feedback/types';
import { chatJson, transcribe } from './llm';

export type Recording = { bytes: Uint8Array; mediaType: string };

export type SpeakingRequest = {
	level: '4' | '5';
	part?: 'A' | 'B' | 'C';
	question: string;
	/** Part C: what is said and shown in the clip the student watched. */
	clip?: string;
	seconds: number;
	audio: Recording;
};

const band = z.enum(['high', 'mid', 'low', 'none']);
const gradeSchema = z.object({
	answeredAll: z.boolean(),
	bands: z.object({ topic: band, delivery: band, vocabulary: band, language: band }),
	strengths: z.array(z.string().max(300)).max(3),
	tips: z.array(z.string().max(300)).max(4)
});
const hearSchema = z.object({ delivery: band, tip: z.string().max(300) });

/** Fewer spoken words than this: nothing to grade (the rubric's "empty file"). */
const MIN_WORDS = 3;

const block = (label: string, text: string) => `${label}:\n"""\n${text}\n"""`;

function rubricText(level: '4' | '5', only?: string): string {
	return cobeRubric.levels[level]
		.filter((c) => !only || c.id === only)
		.map(
			(c) =>
				`${c.name} (${c.weight}%):\n` +
				(['high', 'mid', 'low', 'none'] as const)
					.map((b) => `- ${b}: ${c.descriptors[b].join('; ')}`)
					.join('\n')
		)
		.join('\n\n');
}

export function speakingPrompt(req: Omit<SpeakingRequest, 'audio'>, transcript: string): string {
	const part = cobeRubric.parts.find((p) => p.id === req.part);
	return [
		`LEVEL: ${req.level}-point COBE`,
		part ? `PART: ${part.id} - ${part.name}. ${part.description}` : 'PART: practice question',
		`RECORDING LENGTH: ${Math.round(req.seconds)} seconds`,
		block('QUESTION SET', req.question),
		...(req.clip ? [block('CLIP (what the student watched)', req.clip)] : []),
		block('RUBRIC', rubricText(req.level)),
		block('TRANSCRIPT', transcript)
	].join('\n\n');
}

/** The listener's delivery band and tip, or null when hearing failed. */
async function hear(req: SpeakingRequest) {
	try {
		return await chatJson(
			{
				role: 'hear-speaking',
				system: HEAR,
				user: [
					`LEVEL: ${req.level}-point COBE`,
					block('QUESTION SET', req.question),
					block('RUBRIC', rubricText(req.level, 'delivery'))
				].join('\n\n'),
				audio: {
					data: Buffer.from(req.audio.bytes).toString('base64'),
					mediaType: req.audio.mediaType
				},
				maxTokens: 400
			},
			hearSchema
		);
	} catch (e) {
		console.warn('hear-speaking failed, delivery from the transcript:', e);
		return null;
	}
}

export async function gradeRecording(req: SpeakingRequest): Promise<SpeakingVerdict> {
	const { text } = await transcribe('transcribe-speaking', req.audio);
	const transcript = text.trim();
	if (transcript.split(/\s+/).filter(Boolean).length < MIN_WORDS)
		return {
			transcript,
			judgement: {
				bands: { topic: 'none', delivery: 'none', vocabulary: 'none', language: 'none' },
				answeredAll: false
			},
			strengths: [],
			tips: []
		};
	const [graded, heard] = await Promise.all([
		chatJson(
			{
				role: 'grade-speaking',
				system: GRADE,
				user: speakingPrompt(req, transcript),
				maxTokens: 2000
			},
			gradeSchema
		),
		hear(req)
	]);
	return {
		transcript,
		judgement: {
			bands: { ...graded.bands, ...(heard && { delivery: heard.delivery }) },
			answeredAll: graded.answeredAll
		},
		strengths: graded.strengths,
		tips: heard?.tip ? [...graded.tips.slice(0, 3), heard.tip] : graded.tips,
		deliveryHeard: !!heard
	};
}
