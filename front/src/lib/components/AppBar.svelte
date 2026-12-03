<script lang="ts">
	import type { Snippet } from 'svelte';
	import { i18n } from '$lib/i18n/index.svelte';

	type Props = {
		title?: string;
		back?: string;
		onback?: () => void;
		backLabel?: string;
		trailing?: Snippet;
		/** Replaces the title with custom content that fills the space. */
		center?: Snippet;
		/** Centered on the screen itself, whatever sits beside it (the back button). */
		overlay?: Snippet;
	};

	let { title = '', back, onback, backLabel, trailing, center, overlay }: Props = $props();
	let resolvedBackLabel = $derived(backLabel ?? i18n.dict.common.back);

	const backClasses =
		'-ms-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink transition hover:bg-line/70 active:scale-95';
</script>

<!-- The screen's title names the browser tab too. -->
<svelte:head>
	{#if title}<title>{title} | {i18n.dict.appTitle}</title>{/if}
</svelte:head>

<header
	class="sticky top-0 z-20 border-b border-line/70 bg-canvas/85 backdrop-blur supports-backdrop-filter:bg-canvas/70"
>
	<div class="relative app-col flex h-16 items-center gap-2 px-4">
		{#if overlay}
			<div class="pointer-events-none absolute inset-0 flex items-center justify-center">
				{@render overlay()}
			</div>
		{/if}
		{#snippet chevron()}
			<!-- chevron pointing to the start edge (right, in RTL) -->
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				class="h-6 w-6 rtl:rotate-180"
				aria-hidden="true"
			>
				<path d="m15 18-6-6 6-6" />
			</svg>
		{/snippet}

		{#if onback}
			<button type="button" aria-label={resolvedBackLabel} class={backClasses} onclick={onback}>
				{@render chevron()}
			</button>
		{:else if back}
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- a ready path from the caller (no base path in this app) -->
			<a href={back} aria-label={resolvedBackLabel} class={backClasses}>
				{@render chevron()}
			</a>
		{/if}

		{#if center}
			<div class="min-w-0 flex-1">{@render center()}</div>
		{:else}
			<!-- dir=auto: an English exam title truncates at its own end, not its start;
			     match-parent keeps it aligned with the page, beside the back button. -->
			{#if title}
				<h1 dir="auto" class="min-w-0 flex-1 truncate [text-align:match-parent] text-lg font-bold">
					{title}
				</h1>
			{:else}
				<!-- No title: no empty heading for screen readers, just the space. -->
				<div class="flex-1"></div>
			{/if}
		{/if}

		{#if trailing}
			<div class="shrink-0">{@render trailing()}</div>
		{/if}
	</div>
</header>
