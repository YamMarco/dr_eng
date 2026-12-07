// The decorative icon on each path node (see routes/.../lessons/+page.svelte).
// Hand-picked per lesson to match what it teaches; the repeating lesson steps of
// the literature and reading units share one icon per step. Any lesson id not
// listed falls back to a stable pick from FALLBACK, so a new lesson still gets one.
const BY_ID: Record<string, string> = {
	// Module C: exam method
	'c-l00': '🧠',
	'c-l01': '🗺️',
	'c-l02': '🚦',
	'c-l03': '🧭',
	'c-l04': '🔢',
	'c-l06': '🚫',
	'c-l07': '🔑',
	'c-l08': '⚖️',
	'c-l09': '✅',
	'c-l10': '✏️',
	'c-l11': '🧩',
	'c-l12': '✌️',
	'c-b46b7e2b': '⚖️',
	// Module C: summaries, intros and practice sets
	'c-numbers-names-q': '🎯',
	'c-not-q': '🎯',
	'c-limiters-q': '🎯',
	'c-649ed18f': '📊',
	'c-7c5330b8': '🏅',
	'c-221188d1': '📊',
	'c-5cd02dfa': '🚪',
	'c-a45c17de': '✏️',
	// COBE: speaking exam (A: about me, B: my project, C: the picture task)
	'cobe-a-meet-exam': '🎤',
	'cobe-a-answer-tools': '🧰',
	'cobe-a-positive-rescue': '🩹',
	'cobe-a-talk-about-me': '🙋',
	'cobe-a-stories': '🌠',
	'cobe-b-basics': '🧱',
	'cobe-b-topic': '🔎',
	'cobe-b-sources-team': '🤝',
	'cobe-b-full-minute': '⏱️',
	'cobe-b-practice': '🎯',
	'cobe-c-how-it-works': '🎬',
	'cobe-c-describe': '👀',
	'cobe-c-outcome-feelings': '😊',
	'cobe-c-interpret': '🤔',
	'cobe-c-practice': '🏆',
	// Module C: vocabulary
	'c-q-words-1': '❓',
	'c-q-words-2': '💬',
	'c-nav-words-1': '🧭',
	'c-nav-words-2': '📌',
	'c-content-1a': '👥',
	'c-content-1b': '🔬',
	'c-content-1c': '🌱',
	'c-content-2a': '🌳',
	'c-content-2b': '💎',
	'c-content-2c': '🤝',
	'c-vocab-test': '📝',
	// Module C: writing
	'c-yes-no': '👍',
	'c-because': '🔗',
	'c-in-addition': '➕',
	'c-for-example': '💡',
	'c-in-conclusion': '🏁',
	'c-subject-verb': '🧱',
	'c-word-count': '📏',
	'c-topic-volunteer': '🙌',
	'c-topic-vacation': '🏖️',
	'c-topic-school': '🏫',
	'c-topic-cellphone': '📱',
	// Module E
	'e-bridge': '🌉',
	'e-method': '🛠️',
	'e-topic': '📌',
	'e-topic-q': '🎯',
	'e-complete': '🧩',
	'e-question-kinds': '🔍',
	'e-glossary-time': '⏱️',
	'e-final': '🏆',
	// Fifth-unit comparison lesson
	'f-compare': '⚖️',
	// Module G: reading
	'g-reading-intro': '📖',
	'g-scan': '👀',
	'g-traffic-light': '🚦',
	'g-numbers': '🔢',
	'g-names': '🏷️',
	'g-question-words': '❓',
	'g-mc-eliminate': '✂️',
	'g-two-correct': '✌️',
	'g-difference': '⚖️',
	'g-complete-answer': '🧩',
	'g-by-to': '🔀',
	'g-by-ing': '🔁',
	'g-open-answer': '✍️',
	'g-paraphrase': '🔄',
	'g-two-opinions': '💬',
	'g-line-refs': '📍',
	'g-why-mention': '🤔',
	'g-whole-text': '🖼️',
	'g-time': '⏱️',
	'g-final': '🏆',
	// Module G: writing
	'g-w-essay-map': '🗺️',
	'g-w-present-perfect': '⏳',
	'g-w-conditional': '🔮',
	'g-w-inversion': '🙃',
	'g-w-templates': '📋',
	'g-w-body': '🧱',
	'g-w-ai-essay': '🤖',
	'g-w-timed-essay': '⏱️'
};

// Literature (d-) and story (f-) units repeat the same steps per text.
const BY_STEP: Record<string, string> = {
	before: '🧭',
	read: '📖',
	meaning: '💭',
	think: '🧠',
	answer: '✍️',
	challenge: '🏆',
	mastery: '🎓',
	samples: '📋',
	review: '🔁',
	words: '🔤',
	'understand-1': '📖',
	'understand-2': '🔍'
};

const FALLBACK = ['📘', '🎯', '⭐', '🚀', '🧩', '🔍', '💡', '📚'];

function hashString(value: string): number {
	let hash = 0;
	for (let i = 0; i < value.length; i++) {
		hash = (hash * 31 + value.charCodeAt(i)) | 0;
	}
	return Math.abs(hash);
}

export function lessonIcon(lessonId: string): string {
	const exact = BY_ID[lessonId];
	if (exact) return exact;
	const parts = lessonId.split('-');
	// "understand-1" has its own dash, so try the last two segments before the last one.
	const step = BY_STEP[parts.slice(-2).join('-')] ?? BY_STEP[parts.at(-1)!];
	return step ?? FALLBACK[hashString(lessonId) % FALLBACK.length];
}
