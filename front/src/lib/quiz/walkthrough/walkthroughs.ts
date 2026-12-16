import type { Walkthrough } from './types.ts';
import type { LitWalkthrough } from './literature.ts';
import { dExamThankYouMaamWalkthrough } from './d-exam-thank-you-maam.ts';
import { fExamSummersReadingWalkthrough } from './f-exam-summers-reading.ts';
import { fExamKnowAllWalkthrough } from './f-exam-know-all.ts';
import {
	dExamSplitCherryTreeWalkthrough,
	fExamSplitCherryTreeWalkthrough
} from './lit-split-cherry-tree.ts';
import {
	dExamAsIGrewOlderWalkthrough,
	fExamAsIGrewOlderWalkthrough
} from './lit-as-i-grew-older.ts';
import {
	dExamRoadNotTakenWalkthrough,
	fExamRoadNotTakenWalkthrough
} from './lit-road-not-taken.ts';
import { dExamIntroPoetryWalkthrough, fExamIntroPoetryWalkthrough } from './lit-intro-poetry.ts';
import { cExam2Walkthrough } from './c-exam-2.ts';
import { cExam3Walkthrough } from './c-exam-3.ts';
import { cExam4Walkthrough } from './c-exam-4.ts';
import { gExam1Walkthrough } from './g-exam-1.ts';
import { gExam2Walkthrough } from './g-exam-2.ts';
import { gExam3Walkthrough } from './g-exam-3.ts';
import { gExam4Walkthrough } from './g-exam-4.ts';
import { gExam5Walkthrough } from './g-exam-5.ts';
import { eExam1Walkthrough } from './e-exam-1.ts';
import { eExam2Walkthrough } from './e-exam-2.ts';
import { eExam3Walkthrough } from './e-exam-3.ts';
import { eExam4Walkthrough } from './e-exam-4.ts';

/** Guided solutions by exam id. Method: .claude/skills/solve-reading-exam (C, G; E has its own section there). */
export const walkthroughs: Record<string, Walkthrough> = {
	[cExam2Walkthrough.quizId]: cExam2Walkthrough,
	[cExam3Walkthrough.quizId]: cExam3Walkthrough,
	[cExam4Walkthrough.quizId]: cExam4Walkthrough,
	[gExam1Walkthrough.quizId]: gExam1Walkthrough,
	[gExam2Walkthrough.quizId]: gExam2Walkthrough,
	[gExam3Walkthrough.quizId]: gExam3Walkthrough,
	[gExam4Walkthrough.quizId]: gExam4Walkthrough,
	[gExam5Walkthrough.quizId]: gExam5Walkthrough,
	[eExam1Walkthrough.quizId]: eExam1Walkthrough,
	[eExam2Walkthrough.quizId]: eExam2Walkthrough,
	[eExam3Walkthrough.quizId]: eExam3Walkthrough,
	[eExam4Walkthrough.quizId]: eExam4Walkthrough
};

/** Guided solutions of literature exams (D, F) by exam id: no passage, four steps per question. */
export const litWalkthroughs: Record<string, LitWalkthrough> = Object.fromEntries(
	[
		dExamThankYouMaamWalkthrough,
		dExamSplitCherryTreeWalkthrough,
		dExamAsIGrewOlderWalkthrough,
		dExamRoadNotTakenWalkthrough,
		dExamIntroPoetryWalkthrough,
		fExamSummersReadingWalkthrough,
		fExamKnowAllWalkthrough,
		fExamRoadNotTakenWalkthrough,
		fExamIntroPoetryWalkthrough,
		fExamAsIGrewOlderWalkthrough,
		fExamSplitCherryTreeWalkthrough
	].map((w) => [w.quizId, w])
);
