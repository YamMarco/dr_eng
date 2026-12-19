<script lang="ts">
	import { ChevronLeft } from '@lucide/svelte';
	import type { Component, Snippet } from 'svelte';
	import GrowBar from './GrowBar.svelte';

	// One row of the module page: icon, title, a line of detail, optional progress
	// bar and a trailing bit (a score badge, a count). A link, or muted when
	// there's nothing to open yet.
	type Props = {
		icon: Component;
		title: string;
		sub?: string;
		/** 0-1; draws a bar under the text. */
		progress?: number;
		/** No href (and no onclick) = muted, not a link. */
		href?: string;
		/** A button in place of the link (the free version's locked rows open the upgrade sheet). */
		onclick?: () => void;
		trailing?: Snippet;
		/** Classes for the icon tile in place of the brand look (e.g. a lesson section's color). */
		tone?: string;
	};

	let { icon: Icon, title, sub, progress, href, onclick, trailing, tone }: Props = $props();
	let active = $derived(!!(href || onclick));
</script>

{#snippet body()}
	<span
		class="flex size-11 shrink-0 items-center justify-center rounded-2xl {!active
			? 'bg-line/60 text-muted'
			: (tone ?? 'bg-linear-to-br from-brand-soft to-brand/30 text-brand-dark shadow-sm')}"
	>
		<Icon size={20} aria-hidden="true" />
	</span>
	<span class="flex min-w-0 flex-1 flex-col gap-1">
		<!-- The trailing bit wraps under the title on very narrow screens. -->
		<span class="flex flex-wrap items-center gap-x-2 gap-y-1">
			<span class="max-w-full truncate font-bold">{title}</span>
			{#if trailing}<span class="ms-auto">{@render trailing()}</span>{/if}
		</span>
		{#if sub}<span class="line-clamp-2 text-sm text-muted">{sub}</span>{/if}
		{#if progress !== undefined}<GrowBar value={progress} class="mt-1 h-2" />{/if}
	</span>
	{#if active}<ChevronLeft size={18} class="shrink-0 text-muted" aria-hidden="true" />{/if}
{/snippet}

<!-- href is a runtime-built path or query string into a module page, not a typed route -->
<!-- eslint-disable svelte/no-navigation-without-resolve -->
{#if onclick}
	<button
		type="button"
		{onclick}
		class="flex min-h-16 w-full items-center gap-3 rounded-2xl p-2.5 text-start transition hover:bg-brand-soft/50 active:scale-[0.97]"
	>
		{@render body()}
	</button>
{:else if href}
	<a
		{href}
		class="flex min-h-16 items-center gap-3 rounded-2xl p-2.5 transition hover:bg-brand-soft/50 active:scale-[0.97]"
	>
		{@render body()}
	</a>
{:else}
	<div class="flex min-h-16 items-center gap-3 rounded-2xl p-2.5 text-muted">
		{@render body()}
	</div>
{/if}
<!-- eslint-enable svelte/no-navigation-without-resolve -->
