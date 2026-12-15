import type { SpeakingJudgement } from './speaking';
import type { Grammar, WritingRubricId } from '$lib/content/rubrics';

/** One flagged spot in the student's text - from the local checks (l1) or the LLM (l2). */
export type Mark = {
	/** Layer-1 rule id or Layer-2 tag; the UI looks the Hebrew text up by it. */
	tag: string;
	source: 'l1' | 'l2';
	/** Offsets into the student's own text. */
	start: number;
	end: number;
	text: string;
	suggestions?: string[];
	/** `maybe` = worded as a question, not a mistake. */
	maybe?: boolean;
};

/** Why Layer 1 refused to send the submit on: the student gets an outright "wrong". */
export type GateReason =
	'empty' | 'not-english' | 'too-short' | 'unreadable' | 'typos' | 'accepted-miss' | 'word-bank';

export type Feedback = {
	/** Where the verdict came from. `partial` = the LLM was unavailable: marks only, no verdict. */
	stage: 'l1-gate' | 'l1-accepted' | 'llm' | 'partial';
	pass: boolean;
	/** `partial` because today's AI quota is used up. */
	limit?: boolean;
	gate?: GateReason;
	/** Layer 1 + Layer 2 together, sorted by position. */
	marks: Mark[];
	/** LLM tags about the whole answer (off-topic, incomplete): no position in the text. */
	general?: string[];
};

/** What the LLM sends back. Spans are quoted text, never offsets. */
export type LlmMark = {
	span: string;
	tag: string;
	nth?: number;
	/** wrong-word: the word meant. missing-word: the word(s) to insert before `span`. */
	fix?: string;
};
/** Longest answer /api/grade takes (characters): answer boxes cap at it, so a long paste
 *  can't come back "not graded" on every retry. */
export const MAX_TEXT = 4000;

export type LessonVerdict = { pass: boolean; marks: LlmMark[] };
/** Every open reading answer of one passage, graded in one call: points out of each POINTS. */
export type ReadingVerdict = {
	answers: { id: string; score: number; grammar?: Grammar; marks: LlmMark[] }[];
};
/** The exam essay: one score per rubric criterion (content, vocabulary, language, mechanics). */
export type EssayVerdict = { scores: Record<string, number>; marks: LlmMark[] };

/** Literature answers (D, F), one call per part: each scored per rubric criterion (out of 20). */
export type LiteratureVerdict = {
	answers: { id: string; scores: Record<string, number>; marks: LlmMark[] }[];
};

/** Software mechanics counts handed to the essay grader (it sees spelling-corrected text). */
export type MechanicsCount = { spelling: number; punctuation: number; runOn: number };

/** One answer: lesson = pass/fail, essay = the module's rubric (C 30 points, G 40). */
export type SingleRequest = {
	kind: 'lesson' | 'essay';
	/** The task's question, as the student saw it. */
	question: string;
	/** The student's text with Layer-1 typos already corrected. */
	text: string;
	/** Editor's best answers / pitfalls (`gradingNotes`). */
	notes?: string;
	/** lesson only: false = the LLM leaves out `fix` (default true). */
	fixes?: boolean;
	/** essay only */
	mechanics?: MechanicsCount;
};

/** One open reading question inside a batch. */
export type ReadingItem = {
	id: string;
	question: string;
	/** Roman paragraph label the question refers to ("III"), if any. */
	paragraph?: string;
	points: number;
	/** Typo-corrected. */
	text: string;
	notes?: string;
};

/** Every open reading answer of an exam passage at once; the passage is sent a single time. */
export type ReadingRequest = {
	kind: 'reading';
	/** The passage with its paragraphs labelled "[I] ...", "[II] ...". */
	passage: string;
	items: ReadingItem[];
};

/** One literature answer inside a batch: the work is read in class, so no passage. */
export type LiteratureItem = {
	id: string;
	question: string;
	/** Typo-corrected. */
	text: string;
	notes?: string;
	mechanics?: MechanicsCount;
};

/** Every answer of a literature exam part, each scored by the module's rubric (exams only). */
export type LiteratureRequest = { kind: 'literature'; items: LiteratureItem[] };

export type GradeRequest = SingleRequest | ReadingRequest | LiteratureRequest;

/** Which exam attempt, for the server's 24h retake lock (server/examLock). */
export type ExamRef = {
	quizId: string;
	/** The attempt's submit time (ms), its id. */
	attempt: number;
};

/** One grading part of an exam; `id` from quiz/examParts. */
export type ExamPart = { id: string } & (
	ReadingRequest | LiteratureRequest | (SingleRequest & { kind: 'essay' })
);

/** Every open answer of an exam attempt in one request: each part graded with its own prompt. */
export type ExamRequest = ExamRef & { kind: 'exam'; parts: ExamPart[] };

export type PartVerdict = ReadingVerdict | EssayVerdict | LiteratureVerdict | SpeakingVerdict;
/** Per part id: its verdict, or null when it failed (a retry grades only those). */
export type ExamVerdicts = { results: Record<string, PartVerdict | null> };

/** One graded open exam answer, stored with the attempt so a report never re-grades. */
export type ExamGrade = {
	kind: 'reading' | 'essay' | 'literature' | 'speaking';
	/** failed = the LLM was unavailable; counts 0 until re-graded. */
	status: 'graded' | 'failed';
	/** Failed because today's AI quota is used up. */
	limit?: boolean;
	earned: number;
	max: number;
	/** The answer as submitted (marks point into it). */
	text: string;
	marks: Mark[];
	general?: string[];
	/** Scored 0 by rule, no LLM call (empty, not English, under 25 words). */
	gate?: GateReason;
	/** essay / literature: points per rubric criterion (essay: after the length deduction). */
	criteria?: Record<string, number>;
	/** essay / literature: the rubric the criteria belong to; default 'c'. */
	rubric?: WritingRubricId;
	lengthDeduction?: number;
	validWords?: number;
	/** reading: the module's official points off for grammar / spelling (content/rubrics/modules.ts). */
	deductions?: { grammar: number; spelling: number };
	/** speaking: percent off every criterion for the recording's length. */
	lengthPercentOff?: number;
	/** speaking: the recording's length. */
	seconds?: number;
	/** speaking: the bands the criteria were judged in (see feedback/speaking.ts). */
	judgement?: SpeakingJudgement;
	/** speaking: what the AI heard and its tips, when it judged the recording. */
	ai?: Omit<SpeakingVerdict, 'judgement'>;
};

/** The LLM's reply on one COBE recording (/api/speak). Points come from gradeSpeaking. */
export type SpeakingVerdict = {
	transcript: string;
	judgement: SpeakingJudgement;
	/** Hebrew, 1-2 items. */
	strengths: string[];
	/** Hebrew, 2-3 items, most important first. */
	tips: string[];
	/** Delivery was judged by listening (else from the transcript only). */
	deliveryHeard?: boolean;
};
