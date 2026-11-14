<script lang="ts">
	import Logo from '$lib/components/Logo.svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { MOBILE_BUILD } from '$lib/platform';
	import StatusChips from '$lib/dashboard/StatusChips.svelte';
	import { i18n } from '$lib/i18n/index.svelte';

	let items = $derived([
		{
			href: '/app',
			label: i18n.dict.nav.home,
			match: (path: string) => path === '/app' || path.startsWith('/app/unit'),
			icon: 'home',
			external: false
		},
		{
			href: '/app/lessons',
			label: i18n.dict.nav.lessonsTab,
			match: (path: string) => path.startsWith('/app/lessons'),
			icon: 'lessons',
			external: false
		},
		{
			href: '/app/settings',
			label: i18n.dict.nav.settings,
			match: (path: string) => path.startsWith('/app/settings'),
			icon: 'settings',
			external: false
		}
	] as const);

	let path = $derived(page.url.pathname);
	let activeIndex = $derived(
		Math.max(
			0,
			items.findIndex((item) => item.match(path))
		)
	);
</script>

{#snippet homeIcon(active: boolean)}
	<svg
		viewBox="0 0 24 24"
		fill={active ? 'currentColor' : 'none'}
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		class="h-6 w-6"
		aria-hidden="true"
	>
		<path d="m3 11 9-8 9 8" />
		<path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10" />
	</svg>
{/snippet}

{#snippet lessonsIcon(active: boolean)}
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		class="h-6 w-6"
		aria-hidden="true"
	>
		<path d="M8 2v4M16 2v4" />
		<rect x="3" y="4" width="18" height="18" rx="2" />
		<path d="M3 10h18" />
		{#if active}<path d="m8.5 15.5 2.5 2.5 4.5-4.5" />{/if}
	</svg>
{/snippet}

{#snippet settingsIcon(active: boolean)}
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		class="h-6 w-6"
		aria-hidden="true"
	>
		<circle cx="12" cy="12" r="3" fill={active ? 'currentColor' : 'none'} />
		<path
			d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
		/>
	</svg>
{/snippet}

<nav
	aria-label={i18n.dict.nav.mainNav}
	class="fixed inset-x-0 bottom-0 z-30 border-t border-line/70 bg-surface/95 backdrop-blur supports-backdrop-filter:bg-surface/85 lg:inset-x-0 lg:top-0 lg:bottom-auto lg:border-t-0 lg:border-b"
	style="padding-bottom: env(safe-area-inset-bottom)"
>
	<div
		class="relative mx-auto flex max-w-lg items-stretch justify-around px-2 lg:max-w-5xl lg:justify-start lg:gap-2 lg:py-2"
	>
		<!-- Slides to whichever tab is active — inset-inline-start (not left)
		     so it lands under the right tab regardless of the RTL flex order. -->
		<span
			class="absolute top-0 h-0.5 rounded-full bg-brand-dark transition-[inset-inline-start] duration-200 ease-out lg:hidden"
			style="width: {100 / items.length}%; inset-inline-start: {(activeIndex / items.length) *
				100}%"
		></span>

		{#if !MOBILE_BUILD}
			<a
				href={resolve('/')}
				aria-label={i18n.dict.site.brand}
				class="hidden min-h-10 items-center rounded-full px-3 text-lg text-ink transition hover:bg-line/60 active:scale-95 lg:flex"
			>
				<Logo />
			</a>
		{/if}

		{#each items as item (item.href)}
			{@const active = item.match(path)}
			<!-- eslint-disable svelte/no-navigation-without-resolve -- fixed app paths from `items`, no base path -->
			<a
				href={item.href}
				data-sveltekit-reload={item.external ? '' : undefined}
				aria-current={active ? 'page' : undefined}
				class="flex min-h-16 flex-1 flex-col items-center justify-center gap-1 py-2 text-xs font-semibold transition active:scale-95 lg:min-h-10 lg:flex-none lg:flex-row lg:gap-2 lg:rounded-full lg:px-4 lg:py-1.5 lg:text-sm {active
					? 'text-brand-dark lg:bg-brand-soft'
					: 'text-muted hover:text-ink'}"
			>
				<span class="inline-flex transition-transform duration-150 {active ? 'scale-110' : ''}">
					{#if item.icon === 'home'}
						{@render homeIcon(active)}
					{:else if item.icon === 'lessons'}
						{@render lessonsIcon(active)}
					{:else}
						{@render settingsIcon(active)}
					{/if}
				</span>
				{item.label}
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		{/each}

		<StatusChips class="ms-auto max-lg:hidden" />
	</div>
</nav>
