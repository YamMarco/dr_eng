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
		/** Extra classes for the inner column, to match a wider page (e.g. lg:max-w-5xl). */
		width?: string;
	};

	let {
		title = '',
		back,
		onback,
		backLabel,
		trailing,
		center,
		overlay,
		width = ''
	}: Props = $props();
	let resolvedBackLabel = $derived(backLabel ?? i18n.dict.common.back);
	let scrollY = $state(0);

	const backClasses =
		'-ms-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink transition hover:bg-line/70 active:scale-95';
</script>

<!-- The screen's title names the browser tab too. -->
<svelte:head>
	{#if title}<title>{title} | {i18n.dict.appTitle}</title>{/if}
</svelte:head>

<svelte:window bind:scrollY />

<!-- The bottom line shows only once the page scrolls under the bar. -->
<header
	class="sticky top-[var(--nav-top,0px)] z-20 border-b bg-canvas/85 backdrop-blur-md transition-colors supports-backdrop-filter:bg-canvas/70 {scrollY >
	4
		? 'border-line/70'
		: 'border-transparent'}"
>
	<div class="relative app-col flex h-16 items-center gap-2 px-4 {width}">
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
				<h1
					dir="auto"
					class="min-w-0 flex-1 truncate [text-align:match-parent] text-xl font-black tracking-tight lg:text-3xl"
				>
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
