<script lang="ts">
	import { Eraser, Hand, Highlighter, X } from '@lucide/svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { MARK_BG, MARK_NAMES } from './passageMarks';
	import type { MarkerTool } from './markerTool.svelte';

	// The touch marker's controls: closed it's one pen button; open it holds the hand (scroll),
	// four colors and the eraser. Closing puts the hand back, so the passage scrolls again.
	let { marker, class: className = '' }: { marker: MarkerTool; class?: string } = $props();

	function close() {
		marker.open = false;
		marker.tool = 'hand';
	}

	const idle = 'text-muted';
	const on = 'bg-brand text-white';
</script>

{#if marker.open}
	<div
		role="toolbar"
		aria-label={i18n.dict.quiz.markerBar}
		class="flex w-fit items-center rounded-full border border-line bg-surface shadow-sm {className}"
	>
		<button
			type="button"
			aria-label={i18n.dict.quiz.markerScroll}
			aria-pressed={marker.tool === 'hand'}
			onclick={() => (marker.tool = 'hand')}
			class="flex size-11 items-center justify-center rounded-full transition active:scale-90 {marker.tool ===
			'hand'
				? on
				: idle}"
		>
			<Hand size={20} aria-hidden="true" />
		</button>
		{#each MARK_NAMES as name (name)}
			<button
				type="button"
				aria-label={i18n.dict.quiz.markerColors[name]}
				aria-pressed={marker.tool === name}
				onclick={() => (marker.tool = marker.tool === name ? 'hand' : name)}
				class="flex size-11 items-center justify-center transition active:scale-90"
			>
				<span
					class="{MARK_BG[name]} size-7 rounded-full ring-1 ring-line/50 {marker.tool === name
						? 'ring-2 ring-ink'
						: ''}"
				></span>
			</button>
		{/each}
		<button
			type="button"
			aria-label={i18n.dict.quiz.markerErase}
			aria-pressed={marker.tool === 'erase'}
			onclick={() => (marker.tool = marker.tool === 'erase' ? 'hand' : 'erase')}
			class="flex size-11 items-center justify-center rounded-full transition active:scale-90 {marker.tool ===
			'erase'
				? on
				: idle}"
		>
			<Eraser size={20} aria-hidden="true" />
		</button>
		<button
			type="button"
			aria-label={i18n.dict.quiz.markerClose}
			onclick={close}
			class="flex size-11 items-center justify-center rounded-full text-muted transition active:scale-90"
		>
			<X size={20} aria-hidden="true" />
		</button>
	</div>
{:else}
	<button
		type="button"
		aria-label={i18n.dict.quiz.markerOpen}
		aria-expanded="false"
		onclick={() => (marker.open = true)}
		class="flex size-11 items-center justify-center rounded-full text-muted transition hover:bg-line/60 active:scale-90 {className}"
	>
		<Highlighter size={20} aria-hidden="true" />
	</button>
{/if}
