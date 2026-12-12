// Splits a text into plain and marked pieces.
// - a mark covers the first occurrence of its text;
// - a spot covers every whole-word occurrence of each of its words.
// Marks win over spots; any other overlap keeps the earlier range.

/** Exam passages keep print-style line breaks and no-break spaces; the walkthrough lets text flow. */
export const flatText = (t: string) => t.replace(/\s*\n\s*/g, ' ').replace(/\u00a0/g, ' ');

export interface Piece<K> {
	text: string;
	kind: K | null;
}

export interface Spot<K> {
	kind: K;
	words: string[];
	/** Names and numbers keep their case; negations and limiters match any case. */
	caseSensitive?: boolean;
}

type Range<K> = { start: number; end: number; kind: K };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function spotRanges<K>(text: string, spot: Spot<K>): Range<K>[] {
	const words = spot.words.map(escape).join('|');
	if (!words) return [];
	const re = new RegExp(`(?<![\\w'-])(?:${words})(?![\\w-])`, spot.caseSensitive ? 'g' : 'gi');
	return [...text.matchAll(re)].map((m) => ({
		start: m.index,
		end: m.index + m[0].length,
		kind: spot.kind
	}));
}

/** How many times a spot appears in the texts. */
export function spotCount<K>(texts: string[], spot: Spot<K>): number {
	return texts.reduce((n, t) => n + spotRanges(t, spot).length, 0);
}

export function pieces<K>(
	text: string,
	marks: { text: string; kind: K }[],
	spots: Spot<K>[] = []
): Piece<K>[] {
	// Marks first; a spot that would cut into a mark gives way.
	const taken: Range<K>[] = marks
		.map((m) => ({ start: text.indexOf(m.text), end: 0, kind: m.kind, len: m.text.length }))
		.filter((r) => r.start >= 0 && r.len > 0)
		.map((r) => ({ start: r.start, end: r.start + r.len, kind: r.kind }));
	const free = (r: Range<K>) => taken.every((t) => r.end <= t.start || r.start >= t.end);
	const ranges = [...taken, ...spots.flatMap((s) => spotRanges(text, s)).filter(free)].sort(
		(a, b) => a.start - b.start
	);

	const out: Piece<K>[] = [];
	let pos = 0;
	for (const r of ranges) {
		if (r.start < pos) continue;
		if (r.start > pos) out.push({ text: text.slice(pos, r.start), kind: null });
		out.push({ text: text.slice(r.start, r.end), kind: r.kind });
		pos = r.end;
	}
	if (pos < text.length) out.push({ text: text.slice(pos), kind: null });
	return out;
}
