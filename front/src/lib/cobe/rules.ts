// The COBE exam structure (content/rubrics/cobe.json): what the editor checks before an exam is
// published, on the client (issue list, save button) and the server (save). Drafts may break them.
import type { QuizNode } from '../quiz/types.ts';

export type CobeProblem = { message: string; part?: string; index?: number };

const PARTS = [
	{ label: 'A', points: 25 },
	{ label: 'B', points: 25 },
	{ label: 'C', points: 50 }
] as const;

export function cobeProblems(quiz: QuizNode): CobeProblem[] {
	const out: CobeProblem[] = [];
	if (quiz.parts.length !== 3)
		out.push({ message: `מבחן COBE צריך 3 חלקים (A, B, C), יש ${quiz.parts.length}` });

	const setIds = new Set<string>();
	quiz.parts.slice(0, 3).forEach((part, i) => {
		const rule = PARTS[i];
		const at = `חלק ${rule.label}`;
		const sets = part.screens.flatMap((s, index) => (s.type === 'speak' ? [{ s, index }] : []));
		if (!sets.length) out.push({ message: `${at}: אין סטים של שאלות`, part: part.id });

		for (const { s, index } of sets) {
			if (!s.prompt.trim()) out.push({ message: `${at}: סט בלי שאלות`, part: part.id, index });
			if (!s.points) out.push({ message: `${at}: סט בלי ניקוד`, part: part.id, index });
			if (s.setId && setIds.has(s.setId))
				out.push({ message: `${at}: מזהה סט כפול (${s.setId})`, part: part.id, index });
			if (s.setId) setIds.add(s.setId);
		}

		// Part A: choose 1 of its topics, so one topic's points are the part's.
		const counted =
			part.choose !== undefined
				? (sets[0]?.s.points ?? 0) * part.choose
				: sets.reduce((sum, { s }) => sum + (s.points ?? 0), 0);
		if (sets.length && counted !== rule.points)
			out.push({
				message: `${at}: הסטים שווים ${counted} נק׳, צריך ${rule.points}`,
				part: part.id
			});
		if (i === 0 && (part.choose !== 1 || sets.length < 2))
			out.push({ message: `${at}: צריך לפחות שני נושאים ו"בחרו 1"`, part: part.id });
		if (i > 0 && part.choose !== undefined)
			out.push({ message: `${at}: "בחרו N" רק בחלק A`, part: part.id });

		const videos = part.screens.flatMap((s, index) => (s.type === 'video' ? [{ s, index }] : []));
		if (i === 2) {
			const clip = videos[0];
			if (videos.length !== 1) out.push({ message: `${at}: צריך קליפ אחד בדיוק`, part: part.id });
			else if (!clip.s.youtube && !clip.s.src)
				out.push({ message: `${at}: הקליפ בלי קישור או קובץ`, part: part.id, index: clip.index });
			if (clip && !clip.s.transcript?.trim())
				out.push({
					message: `${at}: חסר תיאור הקליפ לבודק (מה נאמר ומה רואים)`,
					part: part.id,
					index: clip.index
				});
		} else if (videos.length)
			out.push({ message: `${at}: קליפ רק בחלק C`, part: part.id, index: videos[0].index });
	});

	if (!quiz.options.durationMinutes)
		out.push({ message: 'חסר זמן למבחן (30 דקות בבחינה האמיתית)' });
	return out;
}
