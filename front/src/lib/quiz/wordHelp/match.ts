import type { WordEntry, WordHelpLevel, WordPool, WordSpan } from './types';

const WORD_CHAR = "[\\p{L}\\p{N}'’-]";

function normalize(text: string): string {
	return text.replace(/’/g, "'");
}

function phrasePattern(en: string): RegExp {
	const body = normalize(en)
		.trim()
		.split(/\s+/)
		.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
		.join('\\s+');
	return new RegExp(`(?<!${WORD_CHAR})${body}(?!${WORD_CHAR})`, 'giu');
}

/** The entries a level shows. */
export function entriesFor(pool: WordPool | undefined, level: WordHelpLevel): WordEntry[] {
	if (!pool || level === 'exam') return [];
	return level === 'support' ? [...pool.regular, ...pool.support] : [...pool.regular];
}

/**
 * Tap targets in one paragraph: whole words or phrases, any letter case, a line
 * break counting as a space. Where entries overlap the longest phrase wins; an
 * entry that is further down the list wins a tie (the exceptions are listed last).
 * Other forms of a word (abandon / abandoned) are not matched.
 */
export function matchParagraph(
	text: string,
	roman: string,
	entries: readonly WordEntry[]
): WordSpan[] {
	const flat = normalize(text);
	const found: (WordSpan & { rank: number })[] = [];
	entries.forEach(([en, he, paragraphs], rank) => {
		if (!paragraphs.split(',').includes(roman)) return;
		for (const m of flat.matchAll(phrasePattern(en))) {
			found.push({ start: m.index, end: m.index + m[0].length, en, he, rank });
		}
	});
	found.sort((a, b) => b.end - b.start - (a.end - a.start) || b.rank - a.rank || a.start - b.start);
	const taken: WordSpan[] = [];
	for (const span of found) {
		if (taken.every((t) => span.end <= t.start || span.start >= t.end)) taken.push(span);
	}
	return taken.sort((a, b) => a.start - b.start);
}
