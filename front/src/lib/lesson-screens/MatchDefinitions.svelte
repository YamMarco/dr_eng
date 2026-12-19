<script lang="ts">
	import AnswerMark from './AnswerMark.svelte';
	import { untrack } from 'svelte';
	import { fly } from 'svelte/transition';
	import Md from '$lib/components/Md.svelte';
	import { staggerDelay } from '$lib/motion';
	import type { MatchDefinitionsScreen } from './types';
	import ExerciseKindBadge from './ExerciseKindBadge.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { getLessonScore, recordAnswer } from './score.svelte';
	import { getScreenMode } from './mode.svelte';
	import { getQuizAnswerSlot } from '$lib/quiz/answers.svelte';

	const mode = getScreenMode();
	const score = mode === 'lesson' ? getLessonScore() : undefined;
	const answerSlot = mode === 'quiz' ? getQuizAnswerSlot() : undefined;

	let {
		screen,
		onAdvance = () => {},
		// eslint-disable-next-line no-useless-assignment
		disabled = $bindable(true),
		// eslint-disable-next-line no-useless-assignment
		label = $bindable(''),
		review
	}: {
		screen: MatchDefinitionsScreen;
		onAdvance?: () => void;
		disabled?: boolean;
		label?: string;
		/** Read-only, already checked, showing these picks (exam practice / report). */
		review?: (number | null)[];
	} = $props();

	// picks[d] = the item index written next to definition d (null = empty).
	// The exam's own layout: numbered items, definitions with a blank each.
	const restored = untrack(() =>
		mode === 'quiz' && !review ? (answerSlot!.get() as (number | null)[] | undefined) : undefined
	);
	let picks = $state<(number | null)[]>(
		untrack(() => review ?? restored ?? screen.definitions.map(() => null))
	);
	let active = $state(0);
	let checked = $state(untrack(() => !!review));

	// eslint-disable-next-line no-useless-assignment
	label = i18n.dict.exerciseKind.submitButton;
	// eslint-disable-next-line no-useless-assignment
	disabled = untrack(() => picks.some((p) => p === null));

	const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
	let instruction = $derived(
		`Match ${NUMBER_WORDS[screen.definitions.length] ?? screen.definitions.length} of the items 1\u2013${screen.items.length} to the definitions on the right.`
	);

	function place(item: number, d: number) {
		// An item is written next to one definition at most: move it if reused.
		picks = picks.map((p, i) => (i === d ? item : p === item ? null : p));
		const nextEmpty = picks.findIndex((p) => p === null);
		if (nextEmpty !== -1) active = nextEmpty;
		disabled = nextEmpty !== -1;
	}

	function choose(item: number) {
		if (checked || justDragged) return;
		place(item, active);
	}

	// Drag and drop (mouse / pen; touch keeps tap-to-place so the page still scrolls):
	// drag a word, or a filled blank, onto a definition. Dropping a blank elsewhere clears it.
	let pending: { item: number; from: number | null; x: number; y: number } | null = null;
	let drag = $state<{
		item: number;
		from: number | null;
		x: number;
		y: number;
		over: number | null;
	} | null>(null);
	let justDragged = false;

	function dropTarget(x: number, y: number): number | null {
		const el = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-def]');
		return el ? Number(el.dataset.def) : null;
	}
	function dragStart(e: PointerEvent, item: number, from: number | null) {
		if (checked || e.pointerType === 'touch' || e.button !== 0) return;
		e.preventDefault(); // no text selection while dragging
		pending = { item, from, x: e.clientX, y: e.clientY };
	}
	function dragMove(e: PointerEvent) {
		if (!pending) return;
		if (!drag && Math.hypot(e.clientX - pending.x, e.clientY - pending.y) < 6) return;
		drag = {
			item: pending.item,
			from: pending.from,
			x: e.clientX,
			y: e.clientY,
			over: dropTarget(e.clientX, e.clientY)
		};
	}
	function dragEnd(e: PointerEvent) {
		const current = drag;
		pending = null;
		drag = null;
		if (!current) return;
		const over = dropTarget(e.clientX, e.clientY);
		if (over !== null) place(current.item, over);
		else if (current.from !== null) {
			picks = picks.map((p, i) => (i === current.from ? null : p));
			disabled = true;
		}
		// the click that follows the pointer-up must not also place the word
		justDragged = true;
		setTimeout(() => (justDragged = false));
	}

	function focus(d: number) {
		if (checked) return;
		active = d;
	}

	export function primaryAction() {
		if (picks.some((p) => p === null)) return;
		if (mode === 'quiz') {
			answerSlot!.set(picks);
			onAdvance();
			return;
		}
		if (!checked) {
			checked = true;
			// One answer per definition, in order - the deck reads them per word.
			screen.definitions.forEach((d, i) => recordAnswer(score!, picks[i] === d.itemIndex));
			label = i18n.dict.lesson.nextQuestionButton;
		} else {
			onAdvance();
		}
	}
</script>

{#if mode === 'lesson' && !review}
	<ExerciseKindBadge label={i18n.dict.exerciseKind.matchDefinitions} />
{/if}
{#if !review}
	<!-- The printed exam's instruction (English only: one line to read, nothing to cross-check). -->
	<p class="mt-1 font-semibold" dir="ltr" lang="en">{instruction}</p>
	<p class="text-sm text-muted" dir="ltr" lang="en">
		<span class="pointer-fine:hidden">Tap a definition, then the word that matches it.</span>
		<span class="hidden pointer-fine:inline">Click a word, or drag it onto its definition.</span>
	</p>
{/if}

<!-- Wide: the printed exam's layout, words in a numbered list on the left, a blank and its
     definition on the right. Narrow: definitions first, then the words below. -->
<svelte:window onpointermove={dragMove} onpointerup={dragEnd} onpointercancel={dragEnd} />

<div class="@container mx-auto mt-3 max-w-4xl" dir="ltr" lang="en">
	<div
		class="flex flex-col gap-4 @xl:grid @xl:grid-cols-[minmax(11rem,15rem)_minmax(0,1fr)] @xl:items-center @xl:gap-x-10"
	>
		<div class="flex flex-col gap-2 @xl:col-start-2 @xl:row-start-1">
			{#each screen.definitions as definition, d (d)}
				{@const pick = picks[d]}
				{@const right = checked && pick === definition.itemIndex}
				{@const wrong = checked && pick !== definition.itemIndex}
				<button
					type="button"
					data-def={d}
					onclick={() => focus(d)}
					disabled={checked}
					aria-pressed={checked ? undefined : active === d}
					class="flex items-center gap-3 rounded-2xl border-2 px-3 py-3 text-start transition @xl:py-2 {wrong
						? `border-miss bg-miss-soft ${review ? '' : 'motion-safe:animate-shake-wrong'}`
						: right
							? `border-brand bg-brand-soft ${review ? '' : 'motion-safe:animate-pop-correct'}`
							: drag?.over === d
								? 'border-brand bg-brand-soft'
								: active === d
									? 'border-brand bg-brand-soft/40'
									: 'border-line bg-surface'}"
				>
					<span
						onpointerdown={(e) => pick !== null && dragStart(e, pick, d)}
						role="presentation"
						class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-extrabold @xl:h-9 @xl:w-9 {pick !==
							null && !checked
							? 'cursor-grab'
							: ''} {pick === null
							? 'border-2 border-dashed border-line text-muted'
							: wrong
								? 'bg-miss text-white'
								: 'bg-brand text-white'}"
					>
						{pick === null ? '' : pick + 1}
					</span>
					<span class="leading-snug font-semibold">
						{definition.text}
						{#if wrong}
							<span class="mt-1 block text-sm font-bold text-brand-dark">
								{definition.itemIndex + 1}. {screen.items[definition.itemIndex]}
							</span>
						{/if}
					</span>
					{#if checked}<span class="ms-auto"><AnswerMark {right} /></span>{/if}
				</button>
				{#if checked && definition.feedback}
					<div
						lang="he"
						in:fly={{ y: 8, duration: 240, delay: staggerDelay(d) }}
						class="-mt-1 rounded-2xl bg-accent-soft p-3 text-sm leading-relaxed font-normal"
					>
						<Md block text={definition.feedback} />
					</div>
				{/if}
			{/each}
		</div>

		<div
			class="grid grid-cols-2 gap-2 @xl:col-start-1 @xl:row-start-1 @xl:grid-cols-1 @xl:gap-1.5 @xl:rounded-3xl @xl:bg-surface/60 @xl:p-2 @xl:ring-1 @xl:ring-line/70"
		>
			{#each screen.items as item, i (i)}
				{@const used = picks.includes(i)}
				<button
					type="button"
					onclick={() => choose(i)}
					onpointerdown={(e) => dragStart(e, i, null)}
					disabled={checked}
					class="flex items-center gap-2 rounded-2xl border-2 px-3 py-2.5 text-start font-semibold transition select-none active:scale-[0.97] @xl:py-1.5 {checked
						? ''
						: '@xl:cursor-grab'} {used
						? 'border-brand/40 bg-brand-soft/40 text-ink/60'
						: 'border-line bg-surface hover:border-brand'}"
				>
					<span class="text-sm font-extrabold text-muted tabular">{i + 1}.</span>
					<span class="min-w-0">
						{item}
						{#if checked && screen.itemGlosses?.[i]}
							<span class="block text-sm font-normal text-muted" dir="rtl" lang="he"
								>{screen.itemGlosses[i]}</span
							>
						{/if}
					</span>
				</button>
			{/each}
		</div>
	</div>
</div>

{#if drag}
	<!-- The word being dragged, following the pointer. -->
	<div
		class="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 rounded-2xl border-2 border-brand bg-surface px-3 py-2.5 font-semibold shadow-lg"
		style="left: {drag.x}px; top: {drag.y}px"
		dir="ltr"
		lang="en"
		aria-hidden="true"
	>
		{drag.item + 1}. {screen.items[drag.item]}
	</div>
{/if}
