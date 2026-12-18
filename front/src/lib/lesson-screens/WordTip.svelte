<script lang="ts">
	import type { WordSpan } from '$lib/quiz/wordHelp/types';

	// The small box with a word's Hebrew, next to the tapped word. Closes on Esc,
	// a press elsewhere or a scroll, without moving the text.
	let {
		word,
		anchor,
		id,
		onClose
	}: { word: WordSpan; anchor: DOMRect; id: string; onClose: () => void } = $props();

	let box = $state<HTMLElement | null>(null);
	let pos = $state({ top: 0, left: 0 });

	// Above the word, or below when there is no room; kept inside the screen.
	$effect(() => {
		if (!box) return;
		const { width, height } = box.getBoundingClientRect();
		const margin = 8;
		const above = anchor.top - height - margin;
		const left = anchor.left + anchor.width / 2 - width / 2;
		pos = {
			top: above >= margin ? above : anchor.bottom + margin,
			left: Math.min(Math.max(margin, left), window.innerWidth - width - margin)
		};
	});

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') onClose();
	}

	function onPointerDown(e: PointerEvent) {
		const target = e.target as Element;
		// A press on its own word is the toggle's click, not "elsewhere".
		if (!box?.contains(target) && !target.closest(`[aria-describedby="${id}"]`)) onClose();
	}
</script>

<svelte:window onkeydown={onKeydown} onpointerdown={onPointerDown} onscroll={onClose} />

<div
	bind:this={box}
	{id}
	role="tooltip"
	class="fixed z-60 flex max-w-[min(20rem,calc(100vw-1rem))] flex-col items-center gap-0.5 rounded-xl border border-line bg-surface px-3 py-1.5 text-center shadow-lg"
	style="top:{pos.top}px; left:{pos.left}px"
>
	<span dir="ltr" class="text-xs text-muted">{word.en}</span>
	<span dir="rtl" class="text-base leading-snug font-bold">{word.he}</span>
</div>
