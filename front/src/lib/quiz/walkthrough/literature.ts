// A guided solution of one literature exam (Modules D, F). No passage: the work is read in
// class, so each question goes understand -> recall -> build -> check, the lessons' method
// (ANSWER, PROVE, EXPLAIN). The question and its model answer come from the exam itself;
// a script holds the coaching and how the model answer is built.

/** answer: says the answer outright. detail: a moment from the work. explain: what it shows. */
export type BuildRole = 'answer' | 'detail' | 'explain';

export interface LitQuestionScript {
	/** The question in plain Hebrew. */
	hebrew: string;
	/** What the answer must cover, one chip per part of the question (Hebrew). */
	parts: string[];
	/** Words that may block understanding, [English, Hebrew]. */
	words?: [string, string][];
	/** Moments of the work to recall, each with what it shows (Hebrew). */
	recall: { moment: string; shows: string }[];
	/** English sentence starters. */
	starters: string[];
	/** The exam's model answer cut into its roles; joined, the pieces are the model answer exactly. */
	build: { role: BuildRole; text: string }[];
	/** The common mistake on this question (Hebrew). */
	trap: string;
}

export interface LitWalkthrough {
	quizId: string;
	/** One per writing-task of the exam's part, in exam order. */
	questions: LitQuestionScript[];
}

/** The method in five lines (the closing card). Source: the D/F "answer" lessons. */
export const LIT_METHOD = [
	'מבינים: מתרגמים את השאלה ובודקים כמה חלקים יש בה.',
	'נזכרים: בוחרים שני רגעים שונים מהיצירה - אירוע, מעשה או דימוי.',
	'עונים: המשפט הראשון עונה ישר על השאלה.',
	'מוכיחים ומסבירים: כל פרט, ואחריו מה הוא מראה (This shows that...).',
	'בודקים: כל חלק נענה? שני פרטים? כל אחד מוסבר?'
];
