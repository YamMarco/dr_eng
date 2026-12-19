<script lang="ts">
	import type { Snippet } from 'svelte';
	import Loader from './Loader.svelte';

	type Variant = 'primary' | 'secondary' | 'ghost';

	type Props = {
		variant?: Variant;
		href?: string;
		type?: 'button' | 'submit';
		disabled?: boolean;
		/** Waiting on the server: disables the button and shows the loader before the label. */
		busy?: boolean;
		/** For a button that opens a panel (aria-expanded). */
		expanded?: boolean;
		/** Id of an element that explains the button (e.g. why it is disabled). */
		describedby?: string;
		onclick?: (event: MouseEvent) => void;
		class?: string;
		children: Snippet;
	};

	let {
		variant = 'primary',
		href,
		type = 'button',
		disabled = false,
		busy = false,
		expanded,
		describedby,
		onclick,
		class: extra = '',
		children
	}: Props = $props();

	const base =
		'inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 text-lg font-semibold transition duration-100 disabled:pointer-events-none disabled:opacity-50';

	// Primary gets the full layered "puck" treatment (see .puck-3d in
	// layout.css, shared with lesson-path nodes) — a ring + bottom lip the
	// button visually presses into on tap, instead of just shrinking.
	// Secondary/ghost stay flat (outline/text actions read better subdued)
	// with the plain scale-press they always had.
	const variants: Record<Variant, string> = {
		primary: 'puck-3d bg-brand text-white',
		secondary:
			'border-2 border-brand bg-surface text-brand-dark hover:bg-brand-soft active:scale-[0.98]',
		ghost: 'text-muted hover:bg-line/60 hover:text-ink active:scale-[0.98]'
	};

	let classes = $derived(`${base} ${variants[variant]} ${extra}`);
	const puckStyle = '--puck-border: var(--color-brand-deep); --puck-lip: var(--color-brand-lip);';
</script>

{#if href}
	<!-- eslint-disable svelte/no-navigation-without-resolve -- the caller passes a ready path (no base path in this app) or an external URL -->
	<a
		{href}
		class={classes}
		style={variant === 'primary' ? puckStyle : undefined}
		aria-disabled={disabled}>{@render children()}</a
	>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{:else}
	<button
		{type}
		class={classes}
		style={variant === 'primary' ? puckStyle : undefined}
		disabled={disabled || busy}
		aria-busy={busy}
		aria-expanded={expanded}
		aria-describedby={describedby}
		{onclick}
		>{#if busy}<Loader size="sm" inherit />{/if}{@render children()}</button
	>
{/if}
