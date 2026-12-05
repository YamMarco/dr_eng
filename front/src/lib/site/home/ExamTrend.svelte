<script lang="ts">
	// Past timed exams (score + time, with both trends: score climbs, time drops) and the
	// exam running right now as the newest attempt, its clock ticking while on screen.
	// Reduced motion: chart shown drawn, clock still.
	import { Timer } from '@lucide/svelte';
	import { reducedMotion } from '$lib/motion';

	type Trend = {
		exam: string;
		score: string;
		time: string;
		now: string;
		daysAgo: string;
		attempts: { days: number; score: number; time: string }[];
	};
	let { t }: { t: Trend } = $props();

	// running clock (elapsed), counts up only while visible
	const START = 38 * 60 + 20;
	let elapsed = $state(START);
	let clock = $derived(
		`${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`
	);
	function ticking(node: HTMLElement) {
		if (reducedMotion || !('IntersectionObserver' in window)) return;
		let id: ReturnType<typeof setInterval> | undefined;
		const io = new IntersectionObserver(([entry]) => {
			clearInterval(id);
			if (entry.isIntersecting)
				id = setInterval(() => (elapsed = elapsed < 75 * 60 ? elapsed + 1 : START), 1000);
		});
		io.observe(node);
		return () => {
			io.disconnect();
			clearInterval(id);
		};
	}

	// chart box 300x80, one column per attempt plus the running one
	let cols = $derived(t.attempts.length + 1);
	const minutes = (time: string) => {
		const [m, s] = time.split(':').map(Number);
		return m + s / 60;
	};
	let scorePts = $derived(t.attempts.map((a, i) => [x(i), 72 - (a.score - 58) * 2.6]));
	let timePts = $derived(t.attempts.map((a, i) => [x(i), 10 + (76 - minutes(a.time)) * 4]));
	function x(i: number) {
		return ((i + 0.5) * 300) / cols;
	}
	// smooth curve through the points (Catmull-Rom as cubic Béziers)
	function curve(p: number[][]) {
		let d = `M${p[0][0]} ${p[0][1]}`;
		for (let i = 0; i < p.length - 1; i++) {
			const [p0, p1, p2, p3] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
			const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
			const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
			d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`;
		}
		return d;
	}
	const ago = (n: number) => t.daysAgo.replace('{n}', String(n));
</script>

<div
	{@attach ticking}
	class="flex w-full flex-col gap-3"
	role="img"
	aria-label="{t.exam}: {t.attempts
		.map((a) => `${ago(a.days)}, ${t.score} ${a.score}, ${t.time} ${a.time}`)
		.join(' · ')}"
>
	<div class="flex items-center justify-between gap-2 text-xs font-bold" aria-hidden="true">
		<span class="text-sm text-muted">{t.exam}</span>
		<span class="flex gap-3">
			<span class="flex items-center gap-1 text-brand-dark"
				><span class="size-2 rounded-full bg-brand"></span>{t.score}</span
			>
			<span class="flex items-center gap-1 text-muted"
				><span class="size-2 rounded-full bg-accent"></span>{t.time}</span
			>
		</span>
	</div>

	<div dir="ltr" aria-hidden="true">
		<svg viewBox="0 0 300 80" class="aspect-[300/80] w-full overflow-visible">
			<path
				d={curve(timePts)}
				class="draw stroke-accent"
				pathLength="1"
				fill="none"
				stroke-width="3"
				stroke-dasharray="1"
				stroke-linecap="round"
			/>
			<path
				d={curve(scorePts)}
				class="draw stroke-brand"
				pathLength="1"
				fill="none"
				stroke-width="3"
				stroke-dasharray="1"
				stroke-linecap="round"
			/>
			{#each t.attempts as _, i (i)}
				<circle cx={timePts[i][0]} cy={timePts[i][1]} r="4" class="pt a{i} fill-accent" />
				<circle cx={scorePts[i][0]} cy={scorePts[i][1]} r="4.5" class="pt a{i} fill-brand" />
			{/each}
		</svg>
		<div class="grid gap-1" style="grid-template-columns: repeat({cols}, minmax(0, 1fr))">
			{#each t.attempts as a, i (i)}
				<span class="a{i} flex flex-col items-center py-1.5">
					<span class="text-[11px] leading-tight font-bold text-muted" dir="rtl">{ago(a.days)}</span
					>
					<span class="text-lg leading-tight font-black text-brand-dark">{a.score}</span>
					<span class="text-xs font-bold text-muted tabular-nums">{a.time}</span>
				</span>
			{/each}
			<span class="flex flex-col items-center rounded-xl bg-brand-soft py-1.5">
				<span
					class="flex items-center gap-1 text-[11px] leading-tight font-bold text-brand-dark"
					dir="rtl"><span class="live size-1.5 rounded-full bg-danger"></span>{t.now}</span
				>
				<Timer size={18} class="my-0.5 text-brand-dark" />
				<span class="text-xs font-black text-brand-dark tabular-nums">{clock}</span>
			</span>
		</div>
	</div>
</div>

<style>
	/* 7s: the curves draw left to right; each attempt lands as they reach it;
	   everything fades together and the loop restarts */
	@media (prefers-reduced-motion: no-preference) {
		.draw {
			animation: draw 7s linear infinite;
		}
		.a0 {
			animation: land0 7s ease-out infinite;
		}
		.a1 {
			animation: land1 7s ease-out infinite;
		}
		.a2 {
			animation: land2 7s ease-out infinite;
		}
		.a3 {
			animation: land3 7s ease-out infinite;
		}
		.a4 {
			animation: land4 7s ease-out infinite;
		}
		.live {
			animation: live 1.2s steps(1) infinite;
		}
	}
	@keyframes draw {
		0%,
		5% {
			stroke-dashoffset: 1;
		}
		60%,
		92% {
			stroke-dashoffset: 0;
			opacity: 1;
		}
		100% {
			stroke-dashoffset: 0;
			opacity: 0;
		}
	}
	@keyframes land0 {
		0%,
		2% {
			opacity: 0;
			transform: translateY(6px);
		}
		6%,
		92% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes land1 {
		0%,
		15% {
			opacity: 0;
			transform: translateY(6px);
		}
		19%,
		92% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes land2 {
		0%,
		29% {
			opacity: 0;
			transform: translateY(6px);
		}
		33%,
		92% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes land3 {
		0%,
		42% {
			opacity: 0;
			transform: translateY(6px);
		}
		46%,
		92% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes land4 {
		0%,
		56% {
			opacity: 0;
			transform: translateY(6px);
		}
		60%,
		92% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes live {
		50% {
			opacity: 0.2;
		}
	}
	.pt {
		transform-box: fill-box;
		transform-origin: center;
	}
</style>
