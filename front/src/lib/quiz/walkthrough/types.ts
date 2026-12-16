// A guided solution of one exam's reading part: the skim, then four steps per question
// (understand, key word, prove, answer). Method: .claude/skills/solve-reading-exam.
// Passage text, options and model answers come from the exam itself; a script holds only
// the coaching lines and which words to mark.

import type { Spot } from './marks';

/** magnet: the word that leads to the place (boxed). evidence: the answer (highlighter). scan: read while skimming. */
export type MarkKind = 'magnet' | 'evidence' | 'scan';

/** What the skim marks across the whole text, every occurrence. */
export type SpotKind = 'number' | 'name' | 'negation' | 'limiter' | 'contrast';

export type SkimSpot = Spot<SpotKind> & { label: string };

export interface PassageMark {
	/** Paragraph id in the exam's passage screen (p1, p2...). */
	para: string;
	/** Exact text inside that paragraph (first occurrence is marked). */
	text: string;
	kind: MarkKind;
}

export interface ScanStep {
	title: string;
	body: string;
	/** 'title', a paragraph id, or 'all' (the whole text). */
	focus: string;
	marks: PassageMark[];
	/** The category this step marks across the text (kept on in later steps). */
	spot?: SkimSpot;
	/** Show the passage's glossary in the coach (Module E opening). */
	glossary?: boolean;
}

export interface QuestionScript {
	/** Index of the question in the reading part's screens (also its number on the exam). */
	screen: number;
	/** 1 understand: the question said in plain Hebrew (how many answers, any limit). */
	hebrew: string;
	/** The answer type in 1-2 words: סיבה, פרט, השוואה, תוצאה, מטרה, הפניה... */
	asks: string;
	/** Words that could turn the traffic light yellow, [English, Hebrew]. */
	blockers?: [string, string][];
	/** 2 key word: words of the question to box, and where they lead. */
	magnets: string[];
	magnetNote: string;
	/** Paragraph id the key word leads to. */
	para: string;
	/** 3 prove: the key word in the text (magnet) and the sentence that answers (evidence). */
	marks: PassageMark[];
	findNote: string;
	/** 4 answer: the question-type tool applied. */
	answerNote: string;
	/** Accepted answers when the exam has no model answer (or to replace it); one card each. */
	answer?: string[];
	/** Per-option reason, by index, when the exam's MCQ options carry no feedback. */
	options?: string[];
}

/** One definition of a vocabulary set (Module E Part II), in the exam's order. */
export interface VocabDefScript {
	/** The definition's core words (exact text in it), boxed. */
	clue: string;
	/** The definition said in Hebrew. */
	he: string;
	/** The word it is easy to confuse with, and why not. */
	trap?: string;
}

/** A vocabulary set: six words, three definitions. Words and answers come from the exam. */
export interface VocabSetScript {
	/** Index of the set in the vocabulary part's screens. */
	screen: number;
	/** What the six words have in common and what to notice. */
	note: string;
	defs: VocabDefScript[];
}

export interface Walkthrough {
	quizId: string;
	/** 'e': Module E's method (question type first, no skim marking; source: content/e/e-1.ts). */
	method?: 'e';
	scan: ScanStep[];
	questions: QuestionScript[];
	/** Module E Part II, one entry per set. */
	vocab?: VocabSetScript[];
}
