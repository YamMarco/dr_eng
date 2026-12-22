<script lang="ts">
	// One exam-style question to try on the page: a short passage, three answers, and an
	// explanation for whichever is picked. The words that decide it get marked in the passage.
	import { ArrowLeft, Check, Lightbulb } from '@lucide/svelte';

	type Option = { text: string; feedback: string; mark: string };
	type Try = {
		passage: string;
		question: string;
		options: Option[];
		correct: number;
		right: string;
		almost: string;
		again: string;
		cta: string;
	};
	let { t, href }: { t: Try; href: string } = $props();

	let picked = $state<number>();
	let solved = $derived(picked === t.correct);
	let choice = $derived(picked === undefined ? undefined : t.options[picked]);
	// The passage around the marked words.
	let parts = $derived(choice ? t.passage.split(choice.mark) : [t.passage]);
	/** Hebrew text cut into runs, so its English words get `lang="en"`. */
	const runs = (text: string) => text.split(/([A-Za-z]+)/).filter(Boolean);
</script>

<div class="flex flex-col gap-5 rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line sm:p-7">
	<div lang="en" dir="ltr" class="flex flex-col gap-4 text-start">
		<p class="text-lg leading-relaxed text-pretty">
			{parts[0]}{#if choice}<mark
					class="rounded px-0.5 text-ink transition-colors {solved
						? 'bg-brand-soft'
						: 'bg-accent-soft'}">{choice.mark}</mark
				>{parts[1]}{/if}
		</p>
		<p id="try-question" class="font-bold">{t.question}</p>
		<div role="group" aria-labelledby="try-question" class="flex flex-col gap-2">
			{#each t.options as option, i (option.text)}
				{@const on = picked === i}
				<button
					type="button"
					aria-pressed={on}
					onclick={() => (picked = i)}
					class="flex min-h-14 items-center justify-between gap-3 rounded-2xl border-2 px-4 py-2 text-start font-semibold transition duration-100 active:scale-[0.98] {on
						? i === t.correct
							? 'border-brand bg-brand-soft'
							: 'border-miss bg-miss-soft'
						: 'border-line hover:border-brand/50'}"
				>
					{option.text}
					{#if on && solved}
						<Check size={20} class="shrink-0 text-brand-dark" aria-hidden="true" />
					{/if}
				</button>
			{/each}
		</div>
	</div>
	<div aria-live="polite">
		{#if choice}
			{#key picked}
				<div
					class="flex flex-col items-start gap-2 rounded-2xl p-4 motion-safe:animate-rise {solved
						? 'bg-brand-soft'
						: 'bg-miss-soft'}"
				>
					<strong class="flex items-center gap-2 text-lg">
						{#if solved}
							<Check size={20} aria-hidden="true" />{t.right}
						{:else}
							<Lightbulb size={20} aria-hidden="true" />{t.almost}
						{/if}
					</strong>
					<p class="text-pretty">
						{#each runs(choice.feedback) as run, i (i)}{#if /[A-Za-z]/.test(run)}<span
									lang="en"
									class="font-semibold">{run}</span
								>{:else}{run}{/if}{/each}
					</p>
					{#if solved}
						<!-- eslint-disable svelte/no-navigation-without-resolve -- the caller passes a ready path -->
						<a
							{href}
							class="inline-flex min-h-11 items-center gap-2 font-bold text-brand-dark underline decoration-2 underline-offset-4 transition hover:decoration-brand active:scale-[0.98]"
							>{t.cta}<ArrowLeft size={18} aria-hidden="true" /></a
						>
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					{:else}
						<p class="font-semibold">{t.again}</p>
					{/if}
				</div>
			{/key}
		{/if}
	</div>
</div>
