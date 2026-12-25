// How an answer button looks and moves, the same on every pick-an-answer screen.

/** The pop or shake of the picked answer once it's checked. */
export const answerMotion = (checked: boolean, selected: boolean, correct: boolean) =>
	checked && selected
		? correct
			? 'motion-safe:animate-pop-correct'
			: 'motion-safe:animate-shake-wrong'
		: '';

/** Border and fill of a bordered answer button. `missed`: a wrong try before the reveal. */
export function optionTone(checked: boolean, selected: boolean, correct: boolean, missed = false) {
	if (checked) {
		if (correct) return 'border-brand bg-brand-soft text-brand-dark';
		return selected ? 'border-miss bg-miss-soft text-miss' : 'border-line bg-surface opacity-50';
	}
	if (missed) return 'border-miss bg-miss-soft/60 text-miss line-through opacity-70';
	return selected ? 'border-brand bg-brand-soft/60' : 'border-line bg-surface hover:border-brand';
}
