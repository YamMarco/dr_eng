<script lang="ts">
	// A ticking exam clock: counts down only while on screen (and not at all under
	// reduced motion). The digits are decorative; the label carries the meaning.
	import { Timer } from '@lucide/svelte';
	import { reducedMotion } from '$lib/motion';

	let { label, question }: { label: string; question: string } = $props();

	const START = 75 * 60;
	let left = $state(START);
	let clock = $derived(
		`${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`
	);

	function ticking(node: HTMLElement) {
		if (reducedMotion || !('IntersectionObserver' in window)) return;
		let id: ReturnType<typeof setInterval> | undefined;
		const io = new IntersectionObserver(([entry]) => {
			clearInterval(id);
			if (entry.isIntersecting) id = setInterval(() => (left = left > 0 ? left - 1 : START), 1000);
		});
		io.observe(node);
		return () => {
			io.disconnect();
			clearInterval(id);
		};
	}
</script>

<div
	{@attach ticking}
	class="flex items-center gap-4 rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line"
	role="img"
	aria-label={`${label}, ${question}`}
>
	<span class="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand-dark">
		<Timer size={28} aria-hidden="true" />
	</span>
	<div class="flex flex-col">
		<span class="text-sm font-bold text-muted">{label} · {question}</span>
		<span class="text-4xl font-black text-brand-dark tabular-nums" dir="ltr" aria-hidden="true"
			>{clock}</span
		>
	</div>
</div>
