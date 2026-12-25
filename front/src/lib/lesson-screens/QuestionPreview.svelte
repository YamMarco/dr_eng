<script lang="ts">
	import type { QuestionPreviewScreen } from './types';
	import { mdBlock } from './miniMarkdown';
	import { useWordTips } from '$lib/words/lessonWordTips';

	const tip = useWordTips();

	let {
		screen,
		onAdvance,
		// eslint-disable-next-line no-useless-assignment
		disabled = $bindable(false),
		// eslint-disable-next-line no-useless-assignment
		label = $bindable('')
	}: {
		screen: QuestionPreviewScreen;
		onAdvance: () => void;
		disabled?: boolean;
		label?: string;
	} = $props();

	export function primaryAction() {
		onAdvance();
	}
</script>

<div class="flex flex-col gap-1 font-semibold">
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html tip(mdBlock(screen.intro, { cards: true }))}
</div>
<ol class="mt-4 flex flex-col gap-3">
	{#each screen.prompts as prompt (prompt)}
		<li class="rounded-2xl bg-surface p-4 ring-1 shadow-overlay/5 ring-line/70">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html tip(mdBlock(prompt))}
		</li>
	{/each}
</ol>
