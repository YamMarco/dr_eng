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
	let place = $state<{ top: number; left: number; below: boolean; arrow: number } | null>(null);

	// Above the word, or below when there is no room; kept inside the screen,
	// with the pointer still on the word. Hidden until measured, so it never jumps.
	$effect(() => {
		if (!box) return;
		const { width, height } = box.getBoundingClientRect();
		const margin = 8;
		const gap = 10;
		const center = anchor.left + anchor.width / 2;
		const below = anchor.top - height - gap < margin;
		const left = Math.min(Math.max(margin, center - width / 2), window.innerWidth - width - margin);
		place = {
			top: below ? anchor.bottom + gap : anchor.top - height - gap,
			left,
			below,
			arrow: Math.min(Math.max(14, center - left), width - 14)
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
	class="tip fixed z-60 flex max-w-[min(20rem,calc(100vw-1rem))] flex-col items-center gap-0.5 rounded-xl bg-ink px-3.5 py-2 text-center text-canvas shadow-xl ring-1 ring-canvas/30"
	class:tip-below={place?.below}
	style="top:{place?.top ?? 0}px; left:{place?.left ?? 0}px; visibility:{place
		? 'visible'
		: 'hidden'}; --arrow:{place?.arrow ?? 0}px"
>
	<span dir="ltr" class="text-xs opacity-70">{word.en}</span>
	<span dir="rtl" class="text-base leading-snug font-bold">{word.he}</span>
	<span class="tip-arrow" aria-hidden="true"></span>
</div>

<style>
	.tip {
		transform-origin: var(--arrow) 100%;
		animation: tip-in 140ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
	}
	.tip-below {
		transform-origin: var(--arrow) 0;
	}
	/* The pointer: a square turned 45deg, on the edge facing the word. */
	.tip-arrow {
		position: absolute;
		left: var(--arrow);
		bottom: -5px;
		width: 10px;
		height: 10px;
		translate: -50% 0;
		rotate: 45deg;
		background: var(--color-ink);
		border-right: 1px solid color-mix(in srgb, var(--color-canvas) 30%, transparent);
		border-bottom: 1px solid color-mix(in srgb, var(--color-canvas) 30%, transparent);
	}
	.tip-below .tip-arrow {
		bottom: auto;
		top: -5px;
		border: 0;
		border-left: 1px solid color-mix(in srgb, var(--color-canvas) 30%, transparent);
		border-top: 1px solid color-mix(in srgb, var(--color-canvas) 30%, transparent);
	}
	@keyframes tip-in {
		from {
			opacity: 0;
			transform: scale(0.85) translateY(4px);
		}
	}
	.tip-below {
		animation-name: tip-in-below;
	}
	@keyframes tip-in-below {
		from {
			opacity: 0;
			transform: scale(0.85) translateY(-4px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.tip,
		.tip-below {
			animation: none;
		}
	}
</style>
