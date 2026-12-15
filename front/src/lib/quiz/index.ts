import { cQuizzes } from './c';
import { dQuizzes } from './d';
import { eQuizzes } from './e';
import { fQuizzes } from './f';
import { gQuizzes } from './g';
import { cobeQuizzes } from './cobe';
import type { QuizNode } from './types';

export type { QuizNode, QuizPart, QuizOptions, QuizKind } from './types';

export const allQuizNodes: QuizNode[] = [
	...cQuizzes,
	...dQuizzes,
	...eQuizzes,
	...fQuizzes,
	...gQuizzes,
	...cobeQuizzes
];

/** A published exam (drafts are the editor's only, getQuizNodesByModule). */
export function getQuizNode(id: string): QuizNode | undefined {
	return allQuizNodes.find((quiz) => quiz.id === id && !quiz.draft);
}

/** Every exam of a module, drafts included (the editor). */
export function getQuizNodesByModule(moduleId: string): QuizNode[] {
	return allQuizNodes.filter((quiz) => quiz.module === moduleId);
}
