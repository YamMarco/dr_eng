<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { ChevronLeft, Lock, Play } from '@lucide/svelte';
	import type { Component } from 'svelte';

	// The one next step, as the screen's bold element (home's continue card, the module
	// page's next step): deep sage in both themes, a white play button ringed by how far
	// into it the student is, and the whole card as the tap target. On desktop the action
	// also shows as a button at its end. `onclick` in place of `href`: a button (the free
	// version's upgrade card, with a lock in place of play and no ripples).
	type Props = {
		title: string;
		sub?: string;
		/** Small icon before the detail line. */
		subIcon?: Component;
		cta: string;
		href?: string;
		onclick?: () => void;
		/** 0-1: share done (a lesson's rounds); 0 draws no ring fill. */
		filled?: number;
	};

	let { title, sub, subIcon: SubIcon, cta, href, onclick, filled = 0 }: Props = $props();
</script>

<!-- href is a runtime-built path or query string into a module page, not a typed route -->
<!-- eslint-disable svelte/no-navigation-without-resolve -->
{#snippet body()}
	<span class="relative flex size-14 shrink-0 items-center justify-center lg:size-16">
		<svg viewBox="0 0 48 48" class="absolute inset-0 -rotate-90" aria-hidden="true">
			<circle cx="24" cy="24" r="22" fill="none" stroke-width="2.5" class="stroke-white/20" />
			{#if filled}
				<circle
					cx="24"
					cy="24"
					r="22"
					fill="none"
					stroke-width="2.5"
					stroke-linecap="round"
					pathLength="100"
					stroke-dasharray="100"
					stroke-dashoffset={100 - filled * 100}
					class="ring-fill stroke-white"
				/>
			{/if}
		</svg>
		<!-- Two soft rings spreading out from the play button, one after the other. -->
		{#if href}
			<span class="ripple" aria-hidden="true"></span>
			<span class="ripple" style="animation-delay: 1.2s" aria-hidden="true"></span>
		{/if}
		<span
			class="relative flex size-11 items-center justify-center rounded-full bg-white text-brand-deep transition duration-200 group-hover:scale-110 group-hover:shadow-[0_0_0_6px_rgb(255_255_255/0.16)] lg:size-12"
		>
			{#if href}
				<Play size={20} fill="currentColor" aria-hidden="true" />
			{:else}
				<Lock size={20} strokeWidth={2.5} aria-hidden="true" />
			{/if}
		</span>
	</span>
	<span class="flex min-w-0 flex-1 flex-col gap-0.5">
		<!-- The line stays right-to-left (aligned with the detail line below); an English title
		     keeps its own word order inside it. -->
		<span class="truncate text-lg leading-snug font-bold lg:text-2xl lg:font-extrabold"
			><bdi dir="auto">{title}</bdi></span
		>
		{#if sub}
			<span class="flex min-w-0 items-center gap-1.5 text-sm text-white/80">
				{#if SubIcon}<SubIcon size={14} class="shrink-0" aria-hidden="true" />{/if}
				<span class="line-clamp-2">{sub}</span>
			</span>
		{/if}
	</span>
	<span
		class="hidden min-h-12 shrink-0 items-center gap-1 rounded-2xl bg-white ps-6 pe-4 font-bold text-brand-deep transition duration-200 group-hover:shadow-lg group-hover:shadow-black/25 lg:flex"
	>
		{cta}
		<ChevronLeft
			size={18}
			class="transition-transform duration-200 group-hover:-translate-x-1"
			aria-hidden="true"
		/>
	</span>
{/snippet}

{#if href}
	<a
		{href}
		in:fly={{ y: 8, duration: 250, easing: cubicOut }}
		class="group flex w-full items-center gap-3 rounded-3xl bg-brand-deep p-3 text-start text-white shadow-lg shadow-overlay/10 transition duration-200 hover:bg-[color-mix(in_oklab,var(--color-brand-deep),white_9%)] active:scale-[0.97] lg:gap-5 lg:p-6"
	>
		{@render body()}
	</a>
{:else}
	<button
		type="button"
		{onclick}
		in:fly={{ y: 8, duration: 250, easing: cubicOut }}
		class="group flex w-full items-center gap-3 rounded-3xl bg-brand-deep p-3 text-start text-white shadow-lg shadow-overlay/10 transition duration-200 hover:bg-[color-mix(in_oklab,var(--color-brand-deep),white_9%)] active:scale-[0.97] lg:gap-5 lg:p-6"
	>
		{@render body()}
	</button>
{/if}

<!-- eslint-enable svelte/no-navigation-without-resolve -->

<style>
	/* A ring the size of the play button that spreads out and fades. */
	.ripple {
		position: absolute;
		inset: 0;
		margin: auto;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 9999px;
		border: 2px solid rgb(255 255 255 / 0.55);
		pointer-events: none;
		animation: ripple 2.4s ease-out infinite;
	}
	@media (min-width: 1024px) {
		.ripple {
			width: 3rem;
			height: 3rem;
		}
	}
	@keyframes ripple {
		from {
			opacity: 1;
			transform: scale(1);
		}
		to {
			opacity: 0;
			transform: scale(1.7);
		}
	}
	/* The ring fills once on entry, from empty to where the student is. */
	.ring-fill {
		animation: ring-fill 900ms 250ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
	}
	@keyframes ring-fill {
		from {
			stroke-dashoffset: 100;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ring-fill,
		.ripple {
			animation: none;
		}
		.ripple {
			display: none;
		}
	}
</style>
