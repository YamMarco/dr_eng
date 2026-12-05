// Which models each LLM role uses, in fallback order: swapping or reordering a
// model is an edit here. Prompts live next to it in prompts/<role>.md.
// Names are Vercel AI Gateway ids (`<vendor>/<model>`); `openai/` ones also run on
// OpenAI's own API, the safety net when the gateway fails.
// The privacy policy names OpenAI as the only AI provider: another vendor needs a policy update first.
//
// PRICES (Dec 2026, per 1M tokens in / out): gpt-6-luna 0.10 / 0.50, gpt-6.1-terra 1.00 / 5.00;
// gpt-transcribe $0.0045/min; gpt-realtime-mini audio in $10 (~$0.006/min), text 0.60 / 2.40.
// COBE recordings: transcribed, the transcript graded by Terra, the audio heard for delivery only
// (server/speaking.ts). The AI chat (chat-speaking) has no model yet.

export type LlmRole =
	| 'grade-short'
	| 'grade-reading'
	| 'grade-essay'
	| 'transcribe-speaking'
	| 'grade-speaking'
	| 'hear-speaking'
	| 'chat-speaking'
	| 'ocr';

export const LLM_MODELS: Record<LlmRole, string[]> = {
	'grade-short': ['openai/gpt-6-luna'],
	'grade-reading': ['openai/gpt-6-luna'],
	'grade-essay': ['openai/gpt-6.1-terra'],
	'transcribe-speaking': ['openai/gpt-transcribe'],
	'grade-speaking': ['openai/gpt-6.1-terra'],
	'hear-speaking': ['openai/gpt-realtime-mini'],
	'chat-speaking': [],
	ocr: ['openai/gpt-6.1-terra']
};

export const GATEWAY_URL = 'https://ai-gateway.vercel.sh/v1';
export const OPENAI_URL = 'https://api.openai.com/v1';

export type LlmTarget = { url: string; key: string; models: string[]; gateway: boolean };

/** Where to send a role's call, in order: the gateway, then OpenAI direct (its `openai/` models). */
export function llmTargets(
	role: LlmRole,
	keys: { gateway?: string; openai?: string }
): LlmTarget[] {
	const models = LLM_MODELS[role];
	const openai = models
		.filter((m) => m.startsWith('openai/'))
		.map((m) => m.slice('openai/'.length));
	return [
		...(keys.gateway && models.length
			? [{ url: GATEWAY_URL, key: keys.gateway, models, gateway: true }]
			: []),
		...(keys.openai && openai.length
			? [{ url: OPENAI_URL, key: keys.openai, models: openai, gateway: false }]
			: [])
	];
}
