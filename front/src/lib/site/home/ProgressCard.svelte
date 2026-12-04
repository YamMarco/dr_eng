<script lang="ts">
	// Mini progress dashboard that replays a streak: each step adds a day, the
	// bar grows, the grade climbs and the flame gets bigger. Starts once visible,
	// loops with a pause; reduced motion shows the final state.
	import StreakFlame from '$lib/dashboard/StreakFlame.svelte';

	type Progress = {
		scoreLabel: string;
		score: number;
		weeks: string[];
		bars: number[];
		streak: string;
	};
	let { t }: { t: Progress } = $props();

	const last = $derived(t.bars.length - 1);
	let step = $state(0);
	const grade = $derived(t.bars[step]);
	const days = $derived(step + 1);

	function play(node: HTMLElement) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			step = last;
			return;
		}
		let timer: ReturnType<typeof setTimeout> | undefined;
		const tick = () => {
			if (step < last) {
				step += 1;
				timer = setTimeout(tick, 900);
			} else {
				timer = setTimeout(() => {
					step = 0;
					timer = setTimeout(tick, 900);
				}, 2600);
			}
		};
		const io = new IntersectionObserver(([e]) => {
			clearTimeout(timer);
			if (e.isIntersecting) timer = setTimeout(tick, 600);
		});
		io.observe(node);
		return () => {
			io.disconnect();
			clearTimeout(timer);
		};
	}
</script>

<div {@attach play} class="flex flex-col gap-5 rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line sm:p-7">
	<div class="flex items-end justify-between gap-4">
		<div class="flex flex-col">
			<span class="text-sm font-bold text-muted">{t.scoreLabel}</span>
			<span class="text-5xl font-black text-brand-dark tabular-nums" aria-hidden="true">{grade}</span
			>
			<span class="sr-only">{t.score}</span>
		</div>
		<span
			class="inline-flex items-center gap-2 text-sm font-bold text-brand-dark"
		>
			<span class="flame" style="--s: {0.7 + step * 0.12}">
				<StreakFlame {days} goal={t.bars.length} size={40} ignite={false} />
			</span>
			<span aria-hidden="true">{days} {t.streak}</span>
			<span class="sr-only">{t.bars.length} {t.streak}</span>
		</span>
	</div>
	<div class="flex h-36 items-end gap-2 sm:gap-3" aria-hidden="true">
		{#each t.bars as value, i (i)}
			<div class="flex h-full flex-1 flex-col justify-end gap-1.5">
				<span
					class="bar block rounded-t-lg rounded-b-sm"
					class:on={i === step}
					style="height: {i <= step ? value : 4}%; --m: {(i / (t.bars.length - 1)) * 100}%"
				></span>
				<span class="text-center text-[11px] font-semibold whitespace-nowrap text-muted"
					>{t.weeks[i]}</span
				>
			</div>
		{/each}
	</div>
</div>

<style>
	.bar {
		transition:
			height 600ms cubic-bezier(0.2, 0.7, 0.2, 1),
			opacity 300ms,
			box-shadow 300ms;
	}
	/* brand green drifting to the accent yellow, week by week */
	.bar {
		background: color-mix(in oklab, var(--color-brand), var(--color-accent) var(--m));
		opacity: 0.7;
	}
	.bar.on {
		opacity: 1;
		box-shadow: 0 0 14px color-mix(in oklab, var(--color-brand), var(--color-accent) var(--m));
	}
	.flame {
		display: inline-flex;
		transform-origin: 50% 90%;
		transform: scale(var(--s));
		filter: drop-shadow(0 0 6px rgb(251 146 60 / 0.7));
		transition: transform 500ms cubic-bezier(0.3, 1.6, 0.5, 1);
	}
	@media (prefers-reduced-motion: reduce) {
		.bar,
		.flame {
			transition: none;
		}
	}
</style>
