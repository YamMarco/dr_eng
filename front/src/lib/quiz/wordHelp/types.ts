/** [English word or phrase, Hebrew, paragraphs it applies to: "I" or "I,IV"]. */
export type WordEntry = readonly [en: string, he: string, paragraphs: string];

export type WordPool = { regular: readonly WordEntry[]; support: readonly WordEntry[] };

/** What a student sees while solving: practice (regular words), extra support
 *  (regular + support words) or an exam simulation (no translation at all). */
export type WordHelpLevel = 'practice' | 'support' | 'exam';

/** One tap target inside a paragraph's text. */
export type WordSpan = { start: number; end: number; en: string; he: string };
