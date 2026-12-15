import type { Walkthrough } from './types.ts';
import type { LitWalkthrough } from './literature.ts';
import { dExamThankYouMaamWalkthrough } from './d-exam-thank-you-maam.ts';
import { cExam2Walkthrough } from './c-exam-2.ts';
import { cExam3Walkthrough } from './c-exam-3.ts';
import { cExam4Walkthrough } from './c-exam-4.ts';
import { gExam1Walkthrough } from './g-exam-1.ts';
import { gExam2Walkthrough } from './g-exam-2.ts';
import { gExam3Walkthrough } from './g-exam-3.ts';
import { gExam4Walkthrough } from './g-exam-4.ts';
import { gExam5Walkthrough } from './g-exam-5.ts';

/** Guided solutions by exam id. Method: .claude/skills/solve-reading-exam. */
export const walkthroughs: Record<string, Walkthrough> = {
	[cExam2Walkthrough.quizId]: cExam2Walkthrough,
	[cExam3Walkthrough.quizId]: cExam3Walkthrough,
	[cExam4Walkthrough.quizId]: cExam4Walkthrough,
	[gExam1Walkthrough.quizId]: gExam1Walkthrough,
	[gExam2Walkthrough.quizId]: gExam2Walkthrough,
	[gExam3Walkthrough.quizId]: gExam3Walkthrough,
	[gExam4Walkthrough.quizId]: gExam4Walkthrough,
	[gExam5Walkthrough.quizId]: gExam5Walkthrough
};

/** Guided solutions of literature exams (D, F) by exam id: no passage, four steps per question. */
export const litWalkthroughs: Record<string, LitWalkthrough> = {
	[dExamThankYouMaamWalkthrough.quizId]: dExamThankYouMaamWalkthrough
};
