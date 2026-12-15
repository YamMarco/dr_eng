// Layer 2: builds the grading prompt, asks the LLM, validates what comes back.
// The model only picks tags from a closed list (the Hebrew text is in i18n), so replies stay tiny.
import { z } from 'zod';
import { chatJson, type LlmRole } from './llm';
import LESSON_PROMPT from './prompts/grade-short.md?raw';
import READING_PROMPT from './prompts/grade-reading.md?raw';
import READING_C from './prompts/grade-reading-c.md?raw';
import READING_E from './prompts/grade-reading-e.md?raw';
import READING_G from './prompts/grade-reading-g.md?raw';
import ESSAY_PROMPT from './prompts/grade-essay.md?raw';
import ESSAY_C from './prompts/grade-essay-c.md?raw';
import ESSAY_G from './prompts/grade-essay-g.md?raw';
import LITERATURE_PROMPT from './prompts/grade-literature.md?raw';
import LITERATURE_D from './prompts/grade-literature-d.md?raw';
import LITERATURE_F from './prompts/grade-literature-f.md?raw';
import { CONTENT_TAGS, FATAL_TAGS, TAG_IDS } from '$lib/feedback/tags';
import { MODULE_RULES, writingRubrics, type ModuleId } from '$lib/content/rubrics';
import type {
	EssayVerdict,
	GradeRequest,
	LessonVerdict,
	LiteratureRequest,
	LiteratureVerdict,
	LlmMark,
	MechanicsCount,
	ReadingRequest,
	ReadingVerdict,
	SingleRequest
} from '$lib/feedback/types';

export { MAX_TEXT } from '$lib/feedback/types';
/** A reading batch holds at most this many answers (an exam passage has ~6 open questions). */
export const MAX_READING_ITEMS = 15;

const KINDS: Record<
	GradeRequest['kind'],
	{ prompt: string; role: LlmRole; maxTokens: number; maxMarks: number }
> = {
	lesson: { prompt: LESSON_PROMPT, role: 'grade-short', maxTokens: 1000, maxMarks: 6 },
	// per batch; ask() adds room for every answer in it
	reading: { prompt: READING_PROMPT, role: 'grade-reading', maxTokens: 1000, maxMarks: 4 },
	essay: { prompt: ESSAY_PROMPT, role: 'grade-essay', maxTokens: 3000, maxMarks: 8 },
	// per batch, like reading; marks per answer
	literature: { prompt: LITERATURE_PROMPT, role: 'grade-essay', maxTokens: 1500, maxMarks: 5 }
};

/** Each module's own section of the exam prompts (the module's rules: content/rubrics/modules.ts). */
const MODULE_PROMPTS: Record<
	'reading' | 'essay' | 'literature',
	Partial<Record<ModuleId, string>>
> = {
	reading: { c: READING_C, e: READING_E, g: READING_G },
	essay: { c: ESSAY_C, g: ESSAY_G },
	literature: { d: LITERATURE_D, f: LITERATURE_F }
};

/** The system prompt exactly as the model gets it: the kind's .md file with the module's section
 *  in place of {{MODULE}} (none for a lesson). `GET /api/grade` prints it to paste into AI Studio. */
export function systemPrompt(kind: GradeRequest['kind'], module?: ModuleId): string {
	if (kind === 'lesson') return KINDS.lesson.prompt;
	const section = module ? (MODULE_PROMPTS[kind][module] ?? '') : '';
	return KINDS[kind].prompt.replace(section ? '{{MODULE}}' : '{{MODULE}}\n\n', section.trim());
}

// Fences are stripped from the text, so a student can't close the block and write outside it.
const block = (label: string, text: string) =>
	`${label}:\n"""\n${text.replaceAll('"""', '"')}\n"""`;

const mechanicsLine = (m: MechanicsCount) =>
	`MECHANICS COUNT: spelling ${m.spelling}, punctuation/capitalization ${m.punctuation}, run-on sentences ${m.runOn}`;

export function userPrompt(req: GradeRequest): string {
	if (req.kind === 'literature')
		return req.items
			.map((it) =>
				[
					`ANSWER ${it.id}`,
					`QUESTION: ${it.question}`,
					it.notes ? block('EDITOR NOTES', it.notes) : '',
					it.mechanics ? mechanicsLine(it.mechanics) : '',
					block('STUDENT ANSWER', it.text)
				]
					.filter(Boolean)
					.join('\n')
			)
			.join('\n\n');
	if (req.kind === 'reading')
		return [
			block('PASSAGE', req.passage),
			...req.items.map((it) =>
				[
					`ANSWER ${it.id}`,
					`QUESTION: ${it.question}`,
					it.paragraph ? `PARAGRAPH: ${it.paragraph}` : '',
					`POINTS: ${it.points}`,
					it.notes ? block('EDITOR NOTES', it.notes) : '',
					block('STUDENT ANSWER', it.text)
				]
					.filter(Boolean)
					.join('\n')
			)
		].join('\n\n');
	const m = req.mechanics;
	return [
		block('QUESTION', req.question),
		req.notes ? block('EDITOR NOTES', req.notes) : '',
		req.fixes === false ? 'FIXES: off' : '',
		m ? mechanicsLine(m) : '',
		block('STUDENT ANSWER', req.text)
	]
		.filter(Boolean)
		.join('\n\n');
}

const markSchema = z.object({
	span: z.string().max(200),
	tag: z.string(),
	nth: z.number().int().min(1).max(20).optional(),
	fix: z.string().max(60).optional()
});
const marksSchema = z.array(markSchema).default([]);

/** Unknown tags and the overflow are dropped, not errors: a slightly off reply is still useful. */
function cleanMarks(marks: z.infer<typeof markSchema>[], kind: GradeRequest['kind']): LlmMark[] {
	return marks.filter((m) => TAG_IDS.has(m.tag)).slice(0, KINDS[kind].maxMarks);
}

// maxTokens also covers the model's hidden reasoning (reasoning tokens): too low cuts the JSON off.
function ask<S extends z.ZodType>(
	req: GradeRequest,
	schema: S,
	module?: ModuleId
): Promise<z.output<S>> {
	const { role } = KINDS[req.kind];
	const maxTokens =
		KINDS[req.kind].maxTokens +
		(req.kind === 'reading' || req.kind === 'literature' ? 300 * req.items.length : 0);
	return chatJson(
		{ role, system: systemPrompt(req.kind, module), user: userPrompt(req), maxTokens },
		schema
	);
}

export async function gradeLesson(req: SingleRequest): Promise<LessonVerdict> {
	const parsed = await ask(req, z.object({ pass: z.boolean(), marks: marksSchema }));
	const marks = cleanMarks(parsed.marks, 'lesson').map((m) =>
		req.fixes === false ? { ...m, fix: undefined } : m
	);
	// a fatal tag means fail, whatever the model said
	return { pass: parsed.pass && !marks.some((m) => FATAL_TAGS.has(m.tag)), marks };
}

/** `module` = an exam's; a lesson's reading answers go without one (content only, no deductions). */
export async function gradeReading(
	req: ReadingRequest,
	module?: ModuleId
): Promise<ReadingVerdict> {
	const parsed = await ask(
		req,
		z.object({
			answers: z.array(
				z.object({
					id: z.string(),
					score: z.number(),
					grammar: z.enum(['none', 'minor', 'major']).catch('none'),
					marks: marksSchema
				})
			)
		}),
		module
	);
	const byId = new Map(parsed.answers.map((a) => [a.id, a]));
	// answers the model skipped are left out; the client counts them as not graded
	const answers = req.items.flatMap((item) => {
		const a = byId.get(item.id);
		if (!a) return [];
		const score = Math.max(0, Math.min(item.points, Math.round(a.score)));
		let marks = cleanMarks(a.marks, 'reading');
		// a full-score answer can't be off-topic or incomplete: drop contradicting content tags
		if (score === item.points) marks = marks.filter((m) => !CONTENT_TAGS.has(m.tag));
		return [{ id: item.id, score, grammar: a.grammar, marks }];
	});
	return { answers };
}

/** An exam essay, by its module's rubric; the caller makes sure the module has an essay. */
export async function gradeEssay(req: SingleRequest, module: ModuleId): Promise<EssayVerdict> {
	const rubric = writingRubrics[MODULE_RULES[module].essay?.rubric ?? 'c'];
	const shape = Object.fromEntries(
		rubric.criteria.map((c) => [c.id, z.number().min(0).max(c.max)])
	);
	const parsed = await ask(req, z.object({ scores: z.object(shape), marks: marksSchema }), module);
	const scores = Object.fromEntries(
		Object.entries(parsed.scores as Record<string, number>).map(([k, v]) => [k, Math.round(v)])
	);
	return { scores, marks: cleanMarks(parsed.marks, 'essay') };
}

/** A literature exam part (D, F): each answer scored per criterion of the module's rubric. */
export async function gradeLiterature(
	req: LiteratureRequest,
	module: ModuleId
): Promise<LiteratureVerdict> {
	const rubric = writingRubrics[MODULE_RULES[module].literature?.rubric ?? 'lit-d'];
	// out-of-range scores are clamped below, not refused: a slightly off reply is still useful
	const shape = Object.fromEntries(rubric.criteria.map((c) => [c.id, z.number()]));
	const parsed = await ask(
		req,
		z.object({
			answers: z.array(z.object({ id: z.string(), scores: z.object(shape), marks: marksSchema }))
		}),
		module
	);
	const byId = new Map(parsed.answers.map((a) => [a.id, a]));
	// answers the model skipped are left out; the route fails the part so a retry grades it
	const answers = req.items.flatMap((item) => {
		const a = byId.get(item.id);
		if (!a) return [];
		const raw = a.scores as Record<string, number>;
		const scores = Object.fromEntries(
			rubric.criteria.map((c) => [c.id, Math.max(0, Math.min(c.max, Math.round(raw[c.id] ?? 0)))])
		);
		return [{ id: item.id, scores, marks: cleanMarks(a.marks, 'literature') }];
	});
	return { answers };
}
