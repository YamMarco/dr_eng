<script lang="ts">
	// "Try it yourself": a real question where every option explains itself.
	// Wrong picks stay calm (blue-grey "כמעט", never red) and can be retried.
	import { Check, RotateCcw } from '@lucide/svelte';

	type Option = { text: string; correct: boolean; note: string };
	type Quiz = {
		prompt: string;
		question: string;
		options: Option[];
		right: string;
		almost: string;
		retry: string;
	};
	let { t }: { t: Quiz } = $props();

	let picked = $state<number | null>(null);
	let tried = $state<number[]>([]);
	let solved = $derived(picked !== null && t.options[picked].correct);

	function pick(i: number) {
		if (solved) return;
		picked = i;
		if (!tried.includes(i)) tried = [...tried, i];
	}
	function reset() {
		picked = null;
		tried = [];
	}
</script>

<div class="flex flex-col gap-4 rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line sm:p-7">
	<p class="text-sm font-bold text-muted">{t.prompt}</p>
	<p class="text-xl font-bold sm:text-2xl" lang="en" dir="ltr">{t.question}</p>
	<div class="grid grid-cols-2 gap-3" lang="en" dir="ltr" role="group" aria-label={t.prompt}>
		{#each t.options as option, i (option.text)}
			{@const isPicked = picked === i}
			{@const state = isPicked
				? option.correct
					? 'right'
					: 'wrong'
				: tried.includes(i)
					? 'tried'
					: ''}
			<button
				type="button"
				class="opt min-h-14 rounded-2xl border-2 px-3 text-lg font-bold transition duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.97] disabled:cursor-default"
				data-state={state}
				aria-pressed={isPicked}
				disabled={solved && !isPicked}
				onclick={() => pick(i)}
			>
				{option.text}
			</button>
		{/each}
	</div>
	<div aria-live="polite" class="min-h-[4.5rem]">
		{#if picked !== null}
			{@const option = t.options[picked]}
			{#key picked}
				<div
					class="verdict flex items-start gap-3 rounded-2xl p-4 {option.correct
						? 'bg-brand-soft text-brand-dark'
						: 'bg-miss-soft text-miss'}"
				>
					<span
						class="grid size-8 shrink-0 place-items-center rounded-full {option.correct
							? 'bg-brand text-white'
							: 'bg-miss text-surface'}"
						aria-hidden="true"
					>
						{#if option.correct}<Check size={18} strokeWidth={3} />{:else}<span class="font-black"
								>?</span
							>{/if}
					</span>
					<div class="flex flex-col gap-1">
						<strong class="text-lg">{option.correct ? t.right : t.almost}</strong>
						<span class="text-ink/85">{option.note}</span>
					</div>
				</div>
			{/key}
		{/if}
	</div>
	{#if solved}
		<button
			type="button"
			class="inline-flex min-h-11 items-center gap-2 self-start rounded-xl px-3 font-bold text-brand-dark hover:bg-brand-soft focus-visible:outline-3 focus-visible:outline-brand"
			onclick={reset}
		>
			<RotateCcw size={18} aria-hidden="true" />
			{t.retry}
		</button>
	{/if}
</div>

<style>
	.opt {
		border-color: var(--color-line);
		background: var(--color-canvas);
		color: var(--color-ink);
	}
	@media (hover: hover) {
		.opt:not(:disabled):hover {
			border-color: var(--color-brand);
		}
	}
	.opt[data-state='right'] {
		border-color: var(--color-brand);
		background: var(--color-brand);
		color: #fff;
		animation: pop 260ms ease-out;
	}
	.opt[data-state='wrong'] {
		border-color: var(--color-miss);
		background: var(--color-miss-soft);
		color: var(--color-miss);
	}
	.opt[data-state='tried'] {
		opacity: 0.55;
	}
	.opt:disabled:not([data-state='right']) {
		opacity: 0.45;
	}
	.verdict {
		animation: rise-in 260ms cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	@keyframes pop {
		50% {
			transform: scale(1.05);
		}
	}
	@keyframes rise-in {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.opt[data-state='right'],
		.verdict {
			animation: none;
		}
	}
</style>
