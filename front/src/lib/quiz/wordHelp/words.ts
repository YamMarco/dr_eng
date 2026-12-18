import { entriesFor, matchParagraph } from './match';
import { poolC } from './poolC';
import { poolG } from './poolG';
import type { WordHelpLevel, WordSpan } from './types';

export type { WordHelpLevel, WordSpan } from './types';

const pools = { ...poolC, ...poolG };

/** Tap-to-translate exists for the reading exams of modules C and G only. */
export function hasWordHelp(examId: string): boolean {
	return examId in pools;
}

/** The tap targets of one paragraph (roman numeral I, II...), or none when the level shows no help. */
export type WordSpans = (roman: string, text: string) => WordSpan[];

export function wordSpansFor(examId: string, level: WordHelpLevel): WordSpans | undefined {
	const entries = entriesFor(pools[examId], level);
	if (!entries.length) return undefined;
	return (roman, text) => matchParagraph(text, roman, entries);
}
