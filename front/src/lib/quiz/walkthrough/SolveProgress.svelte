<script lang="ts">
	import { ChevronDown } from '@lucide/svelte';
	import { cubicInOut } from 'svelte/easing';
	import { Tween, prefersReducedMotion } from 'svelte/motion';
	import Sheet from '$lib/components/Sheet.svelte';

	// Where you are in a guided solution: the section's name (tap it to jump to any
	// section) and one bar segment per section, filling step by step.
	let {
		sections,
		at,
		total,
		onjump,
		class: cls = ''
	}: {
		sections: { label: string; start: number }[];
		/** The current step, and how many steps there are. */
		at: number;
		total: number;
		/** Go to a section's first step. */
		onjump: (start: number) => void;
		class?: string;
	} = $props();

	let current = $derived(sections.findLastIndex((s) => s.start <= at));
	let open = $state(false);

	// The bar as one number: 3.5 = three sections full and half of the fourth. One tween
	// moves it, so a jump sweeps across the segments in order instead of each one on its own.
	let position = $derived(
		current +
			(at - sections[current].start + 1) /
				((sections[current + 1]?.start ?? total) - sections[current].start)
	);
	const fill = new Tween(0, {
		easing: cubicInOut,
		duration: (from, to) =>
			prefersReducedMotion.current ? 0 : Math.min(900, 300 + 90 * Math.abs(to - from))
	});
	$effect(() => {
		fill.target = position;
	});

	function jump(start: number) {
		open = false;
		onjump(start);
	}
</script>

<div class="shrink-0 pb-3 {cls}">
	<div class="flex items-center justify-between gap-3">
		<button
			type="button"
			onclick={() => (open = true)}
			aria-haspopup="dialog"
			class="-ms-2 flex min-h-11 items-center gap-1 rounded-xl px-2 text-[15px] font-black transition hover:bg-line/60 focus-visible:outline-2 focus-visible:outline-brand active:scale-[0.97]"
		>
			{sections[current].label}
			<ChevronDown size={18} aria-hidden="true" class="text-muted" />
			<span class="sr-only">, מעבר לשאלה אחרת</span>
		</button>
		<p class="text-sm font-semibold text-muted tabular-nums">
			{current + 1}/{sections.length}
		</p>
	</div>
	<div class="mt-1 flex gap-1" aria-hidden="true">
		{#each sections as s, i (s.label)}
			<div class="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
				<div
					class="h-full origin-right rounded-full bg-accent"
					style="transform: scaleX({Math.min(1, Math.max(0, fill.current - i))})"
				></div>
			</div>
		{/each}
	</div>
</div>

<Sheet bind:open title="מעבר לשאלה">
	<ul class="grid grid-cols-2 gap-2 sm:grid-cols-3">
		{#each sections as s, i (s.label)}
			<li>
				<button
					type="button"
					onclick={() => jump(s.start)}
					aria-current={i === current ? 'step' : undefined}
					class="min-h-12 w-full rounded-2xl px-3 text-[15px] font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.97] {i ===
					current
						? 'bg-brand text-white'
						: 'bg-canvas ring-1 ring-line hover:ring-brand'}"
				>
					{s.label}
				</button>
			</li>
		{/each}
	</ul>
</Sheet>
