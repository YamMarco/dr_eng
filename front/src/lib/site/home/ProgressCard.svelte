<script lang="ts">
	// Mini progress dashboard: weekly average bars grow and the score counts up
	// once scrolled in (the page's reveal pauses these animations until then).
	import { Flame, ArrowLeft } from '@lucide/svelte';

	type Progress = {
		scoreLabel: string;
		score: number;
		weeks: string[];
		bars: number[];
		streak: string;
		next: string;
	};
	let { t }: { t: Progress } = $props();
</script>

<div class="flex flex-col gap-5 rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line sm:p-7">
	<div class="flex items-end justify-between gap-4">
		<div class="flex flex-col">
			<span class="text-sm font-bold text-muted">{t.scoreLabel}</span>
			<span class="score text-5xl font-black text-brand-dark tabular-nums" style="--to: {t.score}"
				><span class="sr-only">{t.score}</span></span
			>
		</div>
		<span
			class="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-sm font-bold text-brand-dark"
		>
			<Flame size={16} aria-hidden="true" />
			{t.streak}
		</span>
	</div>
	<div class="flex h-36 items-end gap-2 sm:gap-3" aria-hidden="true">
		{#each t.bars as value, i (i)}
			<div class="flex h-full flex-1 flex-col justify-end gap-1.5">
				<span
					class="bar block rounded-t-lg rounded-b-sm {i === t.bars.length - 1
						? 'bg-brand'
						: 'bg-brand-soft'}"
					style="height: {value}%; --i: {i}"
				></span>
				<span class="text-center text-[11px] font-semibold whitespace-nowrap text-muted"
					>{t.weeks[i]}</span
				>
			</div>
		{/each}
	</div>
	<span class="inline-flex items-center gap-2 font-bold text-ink">
		<ArrowLeft size={18} class="text-brand" aria-hidden="true" />
		{t.next}
	</span>
</div>

<style>
	@property --n {
		syntax: '<integer>';
		initial-value: 0;
		inherits: false;
	}
	.score {
		--n: var(--to);
		counter-reset: n var(--n);
		animation: count 1.6s 200ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
	}
	.score::after {
		content: counter(n);
	}
	@keyframes count {
		from {
			--n: 0;
		}
	}
	.bar {
		transform-origin: bottom;
		animation: grow 900ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
		animation-delay: calc(var(--i) * 90ms + 200ms);
	}
	@keyframes grow {
		from {
			transform: scaleY(0);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.score,
		.bar {
			animation: none;
		}
	}
</style>
