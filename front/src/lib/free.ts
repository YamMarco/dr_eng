// The free version: what a signed-in user without an app plan may open
// (docs/platform.md "Free content"). Everything else shows a lock.
// Only lessons with no AI-graded screen (no passage-quiz, writing-task or speak)
// belong here: the AI routes refuse a user without a plan, so such a screen would stall.
// Each free lesson's prerequisites must be free too, or it can never open.
import { access } from './access.svelte';
import { getLessonMeta, getLessonMetaBySection, moduleSections } from './content/meta';

const FREE_LESSONS = new Set([
	// Module C, Part B - Reading Skills
	'c-l00', // Mindset
	'c-l01', // The Road Map
	'c-l02', // Traffic Light
	'c-l03', // P1 Navigation
	// Module C, Part A - Vocabulary
	'c-5cd02dfa', // the "starting Module C" welcome
	'c-q-words-1', // Question Words: Where & What
	'c-nav-words-1', // Navigation Words: Contrast & Reason
	// Module E, Part I - Reading (5-point level)
	'e-bridge', // The Exam and the Method
	'e-method', // The Method in Short
	'e-topic', // What Are We Told in Paragraph X?
	'e-topic-q' // Topic Questions: Exam Level
]);

/** Words open from the start of a module's first word list. */
export const FREE_WORDS = 25;

/** Signed in with no app plan (a COBE-only plan included). Reactive. */
export function isFreeUser(): boolean {
	return access.active === false;
}

// COBE is its own product: its access is the COBE plan (the module layout), never this list.
const cobeSections = new Set(moduleSections('cobe').map((s) => s.id));

/** A lesson the user's plan doesn't cover. Reactive. */
export function isPaidLocked(lessonId: string): boolean {
	return (
		isFreeUser() &&
		!FREE_LESSONS.has(lessonId) &&
		!cobeSections.has(getLessonMeta(lessonId)?.section ?? '')
	);
}

/** A path section with no free lesson: the free version can't open any of it. Reactive. */
export function isSectionLocked(sectionId: string): boolean {
	return (
		isFreeUser() &&
		!cobeSections.has(sectionId) &&
		getLessonMetaBySection(sectionId).every((l) => !FREE_LESSONS.has(l.id))
	);
}

/** A module with nothing free (no free lesson and no word deck). Reactive. */
export function isModuleLocked(moduleId: string, hasDeck: boolean): boolean {
	return isFreeUser() && !hasDeck && moduleSections(moduleId).every((s) => isSectionLocked(s.id));
}
