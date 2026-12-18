import type { WordSpans } from './words';

/** Context key: the exam runner provides it, the passage reads it. */
export const WORD_HELP = Symbol('word-help');
export type WordHelpContext = WordSpans | undefined;
