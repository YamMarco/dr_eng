<script lang="ts">
	// A side rail and a main area with a draggable divider between them. The rail sits at the
	// inline-start (right, RTL) edge, so its resizable boundary is its left edge.
	// Detachable — part of src/lib/content-edit/.
	import type { Snippet } from 'svelte';

	let { side, main }: { side: Snippet<[width: number]>; main: Snippet } = $props();

	let width = $state(288);
	let wrap = $state<HTMLDivElement>();
	let dragging = $state(false);

	function startDrag(e: PointerEvent) {
		e.preventDefault();
		dragging = true;
		const startX = e.clientX;
		const startWidth = width;
		const containerW = wrap?.getBoundingClientRect().width ?? 900;

		function onMove(ev: PointerEvent) {
			// Moving the pointer left widens the rail, right narrows it.
			const next = startWidth - (ev.clientX - startX);
			width = Math.max(180, Math.min(next, containerW - 320));
		}
		function onUp() {
			dragging = false;
			window.removeEventListener('pointermove', onMove);
			window.removeEventListener('pointerup', onUp);
		}
		window.addEventListener('pointermove', onMove);
		window.addEventListener('pointerup', onUp);
	}
</script>

<div class="flex min-h-0 flex-1" bind:this={wrap}>
	<div class="shrink-0 overflow-hidden" style="width: {width}px">
		{@render side(width)}
	</div>
	<div
		role="separator"
		aria-orientation="vertical"
		aria-label="גרירה לשינוי הרוחב בין רשימת המסכים לעריכה"
		title="גררו לשינוי הרוחב"
		class="w-1.5 shrink-0 cursor-col-resize bg-line/50 transition hover:bg-brand/60 {dragging
			? 'bg-brand'
			: ''}"
		onpointerdown={startDrag}
	></div>
	<div class="min-h-0 flex-1">
		{@render main()}
	</div>
</div>
