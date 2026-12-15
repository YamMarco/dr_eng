// An exam's grading parts, derived from its content the same way on the client and the server:
// one per reading part with open answers (the part's id, its answers graded together), one
// per essay (its screen id), and in a literature module (D, F) one per part with every answer
// scored by the module's rubric. The server only grades parts the exam really has.
import { MODULE_RULES, moduleId } from '../content/rubrics/modules.ts';
import { screensWithIds } from './screenIds.ts';
import type { QuizNode } from './types.ts';

export type ExamPartKind = 'reading' | 'essay' | 'literature';

/** A writing-task's grading part: the essay alone, any other open answer with its part. */
export const partIdOf = (partId: string, screenId: string, essay: boolean) =>
	essay ? screenId : partId;

/** Literature modules score every open answer by their rubric (minWords there is only a target). */
export const isLiterature = (quiz: QuizNode) => {
	const m = moduleId(quiz.module);
	return !!m && !!MODULE_RULES[m].literature;
};

export function examParts(quiz: QuizNode): Map<string, ExamPartKind> {
	const out = new Map<string, ExamPartKind>();
	const literature = isLiterature(quiz);
	for (const part of quiz.parts)
		for (const { id, screen } of screensWithIds(part)) {
			if (screen.type !== 'writing-task') continue;
			if (literature) {
				out.set(part.id, 'literature');
				continue;
			}
			const essay = screen.minWords !== undefined;
			out.set(partIdOf(part.id, id, essay), essay ? 'essay' : 'reading');
		}
	return out;
}
