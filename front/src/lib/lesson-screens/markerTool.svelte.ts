import type { MarkColor } from './passageMarks';

/** The touch marker: which tool is on. 'hand' scrolls and taps words; a color paints; 'erase' clears. */
export class MarkerTool {
	tool = $state<'hand' | MarkColor | 'erase'>('hand');
	/** The bar is expanded (its row gives up the part's title). */
	open = $state(false);
}

/** Context key: a quiz provides one marker so its bar can sit in the page's own row, away from the passage. */
export const PASSAGE_MARKER = Symbol('passage-marker');
