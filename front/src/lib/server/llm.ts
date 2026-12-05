// LLM client (OpenAI-compatible HTTP). Callers pick a role, not a vendor; the
// role's models and their order are in llmModels.ts. Vercel AI Gateway first,
// OpenAI's own API as the safety net.
import { env } from '$env/dynamic/private';
import { error } from '@sveltejs/kit';
import type { z } from 'zod';
import { llmTargets, type LlmRole } from './llmModels';

export type { LlmRole };

export interface LlmResult {
	text: string;
	/** The model that actually answered (differs from the role's first choice after a fallback). */
	model: string;
	inputTokens: number;
	outputTokens: number;
}

const keys = () => ({ gateway: env.AI_GATEWAY_API_KEY, openai: env.OPENAI_API_KEY });

/** Kill switch: false turns every LLM endpoint off (503) and the UI falls back to local marks. */
export const LLM_ENABLED = true;

export function llmConfigured(): boolean {
	return LLM_ENABLED && Boolean(env.AI_GATEWAY_API_KEY || env.OPENAI_API_KEY);
}

type ChatOptions = {
	role: LlmRole;
	system: string;
	user: string;
	image?: string;
	/** A recording for listening roles: base64 data and its media type (e.g. audio/webm). */
	audio?: { data: string; mediaType: string };
	json?: boolean;
	maxTokens?: number;
};

const AUDIO_FORMATS: Record<string, string> = { 'audio/wav': 'wav', 'audio/mpeg': 'mp3' };

function audioPart(audio: { data: string; mediaType: string }, gateway: boolean) {
	return gateway
		? {
				type: 'file',
				file: { filename: 'answer', file_data: `data:${audio.mediaType};base64,${audio.data}` }
			}
		: {
				type: 'input_audio',
				input_audio: { data: audio.data, format: AUDIO_FORMATS[audio.mediaType] ?? 'wav' }
			};
}

/**
 * One system + user turn. `json` asks for a JSON object back (the caller parses and validates it).
 * `image` (a data: URL) is sent alongside `user` for vision roles, `audio` for listening roles
 * (the gateway takes it as a file part; OpenAI direct only as WAV or MP3).
 */
export async function chat(opts: ChatOptions): Promise<LlmResult> {
	const targets = llmTargets(opts.role, keys());
	// a role without a model (COBE today) is "unavailable", not a crash
	if (!targets.length) error(503, 'LLM is not configured');
	// OpenAI's own API takes max_completion_tokens; low reasoning: same grades, ~2x faster (tested)
	const body = (model: string, gateway: boolean) =>
		JSON.stringify({
			model,
			messages: [
				{ role: 'system', content: opts.system },
				{
					role: 'user',
					content: opts.image
						? [
								{ type: 'text', text: opts.user },
								{ type: 'image_url', image_url: { url: opts.image } }
							]
						: opts.audio
							? [{ type: 'text', text: opts.user }, audioPart(opts.audio, gateway)]
							: opts.user
				}
			],
			[gateway ? 'max_tokens' : 'max_completion_tokens']: opts.maxTokens ?? 1500,
			reasoning_effort: 'low',
			...(opts.json && { response_format: { type: 'json_object' } })
		});
	const calls = targets.flatMap((t) => t.models.map((model) => ({ ...t, model })));
	let res: Response | undefined;
	let failure = '';
	// Everything overloaded: one more round after a short wait (exam submits fire ~10 calls at once).
	for (const [i, call] of [...calls, ...calls].entries()) {
		if (i === calls.length) await new Promise((r) => setTimeout(r, 2000));
		try {
			res = await fetch(`${call.url}/chat/completions`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${call.key}` },
				body: body(call.model, call.gateway),
				signal: AbortSignal.timeout(60_000)
			});
		} catch (e) {
			failure = `${call.model}: ${e instanceof Error ? e.message : e}`;
			console.warn(`${opts.role}: ${failure}`);
			continue;
		}
		if (res.ok) break;
		failure = `${call.model} ${res.status}: ${(await res.text()).slice(0, 300)}`;
		// Any gateway failure moves on (next model, then OpenAI direct).
		// Direct, only overloaded or rate-limited does; anything else is final.
		if (call.gateway || res.status === 429 || res.status >= 500) {
			console.warn(`${opts.role}: ${failure}`);
			continue;
		}
		break;
	}
	if (!res?.ok) throw new Error(`LLM error ${failure}`);
	const data = await res.json();
	return {
		text: data.choices?.[0]?.message?.content ?? '',
		model: data.model ?? opts.role,
		inputTokens: data.usage?.prompt_tokens ?? 0,
		outputTokens: data.usage?.completion_tokens ?? 0
	};
}

/**
 * `chat` with a JSON reply validated against `schema` (LLM output is untrusted).
 * A cut-off, malformed or off-schema reply gets one more try; so does a valid first
 * reply that `retryIf` rejects (the second one is then accepted as is).
 */
export async function chatJson<S extends z.ZodType>(
	opts: Omit<ChatOptions, 'json'>,
	schema: S,
	retryIf?: (reply: z.output<S>) => boolean
): Promise<z.output<S>> {
	for (let attempt = 0; ; attempt++) {
		const result = await chat({ ...opts, json: true });
		console.info(
			`${opts.role}: ${result.model} in=${result.inputTokens} out=${result.outputTokens}`
		);
		try {
			const reply = schema.parse(JSON.parse(result.text));
			if (attempt === 0 && retryIf?.(reply)) continue;
			return reply;
		} catch (e) {
			if (attempt > 0) throw e;
		}
	}
}

/** Speech to text for a transcription role: the gateway's transcription endpoint, then OpenAI's
 *  own (`openai/` models) as the safety net. Returns the words as spoken. */
export async function transcribe(
	role: LlmRole,
	audio: { bytes: Uint8Array; mediaType: string }
): Promise<{ text: string; model: string }> {
	const targets = llmTargets(role, keys());
	if (!targets.length) error(503, 'LLM is not configured');
	let failure = '';
	for (const target of targets)
		for (const model of target.models) {
			try {
				const res = target.gateway
					? await fetch(`${new URL(target.url).origin}/v4/ai/transcription-model`, {
							method: 'POST',
							headers: {
								Authorization: `Bearer ${target.key}`,
								'ai-gateway-protocol-version': '0.0.1',
								'ai-transcription-model-specification-version': '4',
								'ai-model-id': model,
								'Content-Type': 'application/json'
							},
							body: JSON.stringify({
								audio: Buffer.from(audio.bytes).toString('base64'),
								mediaType: audio.mediaType
							}),
							signal: AbortSignal.timeout(60_000)
						})
					: await fetch(`${target.url}/audio/transcriptions`, {
							method: 'POST',
							headers: { Authorization: `Bearer ${target.key}` },
							body: transcriptionForm(model, audio),
							signal: AbortSignal.timeout(60_000)
						});
				if (res.ok) {
					const data = await res.json();
					if (typeof data.text === 'string') return { text: data.text, model };
					failure = `${model}: no text`;
				} else failure = `${model} ${res.status}: ${(await res.text()).slice(0, 300)}`;
			} catch (e) {
				failure = `${model}: ${e instanceof Error ? e.message : e}`;
			}
			console.warn(`${role}: ${failure}`);
		}
	throw new Error(`transcription error ${failure}`);
}

function transcriptionForm(model: string, audio: { bytes: Uint8Array; mediaType: string }) {
	const form = new FormData();
	form.append('model', model);
	form.append('language', 'en');
	const ext = audio.mediaType.split('/')[1] ?? 'webm';
	form.append(
		'file',
		new Blob([new Uint8Array(audio.bytes)], { type: audio.mediaType }),
		`answer.${ext}`
	);
	return form;
}
