<script lang="ts">
	// Renders teaching/question text with the app's mini-markdown (**bold**,
	// {c:red}...{/c}, ...). Fragment-only, so it drops into any existing
	// <p>/<span>/<button>. `block` = per-line headers/alignment (see mdBlock).
	// `tips`: the listed English words become tappable (only in a module C / G lesson).
	import { mdBlock, mdInline } from '$lib/lesson-screens/miniMarkdown';
	import { useWordTips } from '$lib/words/lessonWordTips';

	let {
		text,
		block = false,
		tips = false
	}: { text: string; block?: boolean; tips?: boolean } = $props();

	const tip = useWordTips();
	let html = $derived.by(() => {
		const out = block ? mdBlock(text) : mdInline(text);
		return tips ? tip(out) : out;
	});
</script>

<!-- eslint-disable svelte/no-at-html-tags -->
{@html html}
