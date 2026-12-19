<script lang="ts">
	import { Lock } from '@lucide/svelte';
	import { i18n } from '$lib/i18n/index.svelte';

	// The free version's one "locked by plan" mark: an inverted pill (ink on canvas), so it
	// never reads as the brand's sage or the gold of a mastered lesson. Always beside a title.
	let { label }: { label?: string } = $props();
</script>

<span
	class="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-xs leading-tight font-bold text-canvas"
>
	<Lock size={11} strokeWidth={2.5} aria-hidden="true" />
	{label ?? i18n.dict.paywall.pill}
</span>
