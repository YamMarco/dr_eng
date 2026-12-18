<script lang="ts">
	import type { PrefaceScreen } from './types';
	import { mdBlock } from './miniMarkdown';
	import { useWordTips } from '$lib/words/lessonWordTips';

	// disabled/label are write-only here (never overridden): the runner reads
	// them through the bindable props to size and gate its single button.
	const tip = useWordTips();

	let {
		screen,
		onAdvance,
		// eslint-disable-next-line no-useless-assignment
		disabled = $bindable(false),
		// eslint-disable-next-line no-useless-assignment
		label = $bindable('')
	}: {
		screen: PrefaceScreen;
		onAdvance: () => void;
		disabled?: boolean;
		label?: string;
	} = $props();

	export function primaryAction() {
		onAdvance();
	}
</script>

<div class="flex flex-col gap-1 text-lg leading-relaxed" dir={screen.dir ?? undefined}>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html tip(mdBlock(screen.text, { cards: true }))}
</div>
