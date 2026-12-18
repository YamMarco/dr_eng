<script lang="ts">
	import WordTip from './WordTip.svelte';

	// One Hebrew box for every tappable word in the lesson text (`.word-tip`, see withWordTips).
	let open = $state.raw<{ el: HTMLElement; he: string; anchor: DOMRect } | null>(null);
	const id = `lesson-tip-${Math.random().toString(36).slice(2, 8)}`;

	function close() {
		open?.el.removeAttribute('aria-describedby');
		open = null;
	}

	function toggle(el: HTMLElement) {
		// Dragging across text selects it: not a tap.
		if (!window.getSelection()?.isCollapsed) return;
		const wasOpen = open?.el === el;
		close();
		if (wasOpen) return;
		el.setAttribute('aria-describedby', id);
		open = { el, he: el.dataset.he ?? '', anchor: el.getBoundingClientRect() };
	}

	const wordAt = (e: Event) => (e.target as Element).closest<HTMLElement>('.word-tip');

	function onClick(e: MouseEvent) {
		const el = wordAt(e);
		if (el) toggle(el);
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		const el = wordAt(e);
		if (!el) return;
		e.preventDefault();
		toggle(el);
	}
</script>

<svelte:document onclick={onClick} onkeydown={onKeydown} />

{#if open}
	<WordTip he={open.he} anchor={open.anchor} {id} onClose={close} />
{/if}
