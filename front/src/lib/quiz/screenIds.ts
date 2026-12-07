// Screens don't carry their own id, so both QuizRunner (walking) and
// scoring.ts (grading) derive the same stable id the same way: position in
// the *authored* part.screens array, skipping empty screens entirely (they
// never appear in the played sequence and never get an id). A COBE set keeps
// its own `setId` instead, so its recordings follow it when sets move.

import { isScreenEmpty, type LessonScreen } from '../lesson-screens/types.ts';
import type { QuizPart } from './types';

export interface IdentifiedScreen {
	id: string;
	screen: LessonScreen;
}

export function screensWithIds(part: QuizPart): IdentifiedScreen[] {
	return part.screens.flatMap((screen, index) =>
		isScreenEmpty(screen)
			? []
			: [{ id: (screen.type === 'speak' && screen.setId) || `${part.id}-${index}`, screen }]
	);
}
