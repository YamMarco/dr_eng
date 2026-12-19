<script lang="ts">
	import { formatTime } from './time';
	import { i18n } from '$lib/i18n/index.svelte';

	let {
		seconds,
		warning = false,
		label
	}: { seconds: number; warning?: boolean; label?: string } = $props();

	// Ambient by design: a quiet outline until `warning` (the final minutes),
	// then the only red on the screen - present, never a countdown bomb.
	// Keeps counting in the background either way - a tap only hides the digits
	// (dashes, same size), e.g. so a passer-by can't read how much time is left.
	let hidden = $state(false);
</script>

<button
	type="button"
	aria-live="off"
	aria-label={i18n.dict.quiz.timeLeftLabel}
	aria-pressed={hidden}
	title={i18n.dict.quiz.timerToggleHint}
	onclick={() => (hidden = !hidden)}
	class="group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold tabular transition duration-150 hover:-translate-y-px hover:shadow-sm active:scale-95 {warning
		? 'bg-danger-soft text-danger hover:bg-danger-soft/70'
		: 'text-muted ring-1 ring-line hover:bg-line/40 hover:text-ink hover:ring-brand/50'}"
>
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		class="h-4 w-4 transition-transform duration-300 group-hover:rotate-[-14deg] {hidden
			? 'rotate-[-360deg]'
			: ''}"
		aria-hidden="true"
	>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7v5l3 2" />
	</svg>
	{#if label}
		<span class="font-semibold">{label}</span>
	{/if}
	<!-- Both versions share one cell, so the chip never changes size: the digits blur and
	     shrink away while the dashes fade in (and back). -->
	<span dir="ltr" class="grid">
		<span class="digits col-start-1 row-start-1 {hidden ? 'gone' : ''}">{formatTime(seconds)}</span>
		<span
			class="digits col-start-1 row-start-1 text-center {hidden ? '' : 'gone'}"
			aria-hidden="true">{formatTime(seconds).replace(/\d/g, '-')}</span
		>
	</span>
</button>

<style>
	.digits {
		transition:
			opacity 260ms ease,
			filter 260ms ease,
			transform 260ms cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	.digits.gone {
		opacity: 0;
		filter: blur(5px);
		transform: scale(0.7);
	}
	@media (prefers-reduced-motion: reduce) {
		.digits {
			transition: none;
		}
	}
</style>
