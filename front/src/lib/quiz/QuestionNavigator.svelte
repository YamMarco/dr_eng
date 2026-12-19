<script lang="ts">
	import { i18n } from '$lib/i18n/index.svelte';
	// Pure display + tap-to-jump grid. Knows nothing about scoring, parts, or
	// skip/back rules - QuizRunner decides whether to honor a jump.
	let {
		total,
		currentIndex,
		answered,
		onJump,
		style = 'numbers',
		passageIndices,
		hiddenIndices,
		partBreaks,
		choice,
		uncounted,
		bubble
	}: {
		total: number;
		currentIndex: number;
		answered: Set<number>;
		onJump: (index: number) => void;
		style?: 'dots' | 'numbers';
		passageIndices?: Set<number>;
		/** Indices left out of the row; the rest are renumbered from 1. */
		hiddenIndices?: Set<number>;
		/** Indices where a new part starts (a small divider is drawn just before them). */
		partBreaks?: Set<number>;
		/** Questions in a "choose N" part: a dashed outline while unanswered. */
		choice?: Set<number>;
		/** Choice questions that won't count (the part is full, or answered past N): dimmed. */
		uncounted?: Set<number>;
		/** A small "answered x/y" bubble that rides above the current question. */
		bubble?: { answered: number; total: number };
	} = $props();

	let labels = $derived.by(() => {
		let n = 0;
		return Array.from({ length: total }, (_, i) => (hiddenIndices?.has(i) ? 0 : ++n));
	});

	let buttonEls = $state<(HTMLButtonElement | undefined)[]>([]);

	// The bubble's centre, measured from the current chip so it glides as the student moves.
	let bubbleLeft = $state<number | null>(null);
	$effect(() => {
		void labels;
		const el = buttonEls[currentIndex];
		bubbleLeft = el ? el.offsetLeft + el.offsetWidth / 2 : null;
	});

	// Keeps the current question in view as the student advances (or jumps)
	// past the edge of the scrollable row.
	$effect(() => {
		buttonEls[currentIndex]?.scrollIntoView({
			behavior: 'smooth',
			inline: 'nearest',
			block: 'nearest'
		});
	});
</script>

<!-- Edge fade, not a hard cutoff - hints there are more questions to scroll to
     without needing to know which side actually overflows (numbers vs. the
     wider "קטע קריאה" pill make that vary). -->
<div
	class="relative scrollbar-none flex min-w-0 flex-nowrap items-center overflow-x-auto mask-[linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)] pt-5"
	dir="rtl"
>
	<!-- eslint-disable-next-line @typescript-eslint/no-unused-vars -->
	{#each Array.from({ length: total }) as _, i (i)}
		{@const isAnswered = answered.has(i)}
		{@const isCurrent = i === currentIndex}
		{@const isPassage = passageIndices?.has(i)}
		{@const isUncounted = uncounted?.has(i)}
		{#if !hiddenIndices?.has(i)}
			{#if labels[i] > 1 && (partBreaks?.has(i) || (hiddenIndices?.has(i - 1) && partBreaks?.has(i - 1)))}
				<span class="mx-0.5 h-5 w-px shrink-0 bg-line" aria-hidden="true"></span>
			{/if}
			<button
				bind:this={buttonEls[i]}
				type="button"
				aria-current={isCurrent ? 'step' : undefined}
				aria-label={(isPassage
					? `${i18n.dict.quiz.passageLabel}, ${i18n.dict.quiz.questionLabel(labels[i])}`
					: i18n.dict.quiz.questionLabel(labels[i])) +
					(isUncounted ? `, ${i18n.dict.quiz.notCounted}` : '')}
				onclick={() => onJump(i)}
				class="flex h-11 min-w-11 shrink-0 items-center justify-center transition active:scale-90"
			>
				<!-- The button is the 44px tap target; the chip keeps its compact look. -->
				<span
					class="flex h-8 min-w-8 items-center justify-center gap-1 rounded-full border-2 px-2 text-sm font-bold {isCurrent
						? 'border-brand'
						: isAnswered
							? 'border-transparent'
							: 'border-line'} {isAnswered
						? 'bg-brand-soft text-brand-dark'
						: 'bg-surface text-muted'} {choice?.has(i) ? 'border-dashed' : ''} {isUncounted
						? 'opacity-50'
						: ''}"
				>
					{#if style === 'dots'}
						<span class="h-2 w-2 rounded-full {isAnswered ? 'bg-brand-dark' : 'bg-line'}"></span>
					{:else}
						{labels[i]}
					{/if}
					{#if isPassage}
						<span class="font-semibold">{i18n.dict.quiz.passageLabel}</span>
					{/if}
				</span>
			</button>
		{/if}
	{/each}
	{#if bubble && bubbleLeft !== null}
		<!-- Bubble above the current chip; its tail points down at it. -->
		<span
			class="pointer-events-none absolute top-0 -translate-x-1/2 rounded-full bg-ink px-2 py-0.5 text-xs font-bold text-canvas tabular transition-[left] duration-300 ease-out motion-reduce:transition-none"
			style="left: {bubbleLeft}px"
			dir="ltr"
			aria-hidden="true"
		>
			{bubble.answered}/{bubble.total}
			<span
				class="absolute top-full left-1/2 -mt-1 size-1.5 -translate-x-1/2 rotate-45 bg-ink"
				aria-hidden="true"
			></span>
		</span>
	{/if}
</div>
