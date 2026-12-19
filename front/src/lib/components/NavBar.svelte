<script lang="ts">
	import Logo from '$lib/components/Logo.svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { MOBILE_BUILD } from '$lib/platform';
	import StatusChips from '$lib/dashboard/StatusChips.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { isFreeUser } from '$lib/free';
	import UpgradeSheet from '$lib/components/UpgradeSheet.svelte';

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
	// The free version is named wherever the nav is: a strip above the tabs on the
	// phone, a pill in the top bar on desktop. Either opens the upgrade sheet.
	let free = $derived(isFreeUser());
	let upgradeOpen = $state(false);
	let scrollY = $state(0);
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

<svelte:window bind:scrollY />

<nav
	aria-label={i18n.dict.nav.mainNav}
	class="fixed inset-x-0 bottom-0 z-30 bg-surface shadow-[0_-8px_24px_-16px_var(--color-overlay)] backdrop-blur-md transition-shadow supports-backdrop-filter:bg-surface/95 lg:top-0 lg:bottom-auto {scrollY >
	4
		? 'lg:shadow-[0_8px_24px_-18px_var(--color-overlay)]'
		: 'lg:shadow-none'}"
	style="padding-bottom: env(safe-area-inset-bottom)"
>
	{#if free}
		<button
			type="button"
			onclick={() => (upgradeOpen = true)}
			class="flex min-h-10 w-full items-center justify-between gap-3 bg-ink px-4 text-sm text-canvas active:opacity-90 lg:hidden"
		>
			<span class="font-bold">{i18n.dict.paywall.badge}</span>
			<span class="rounded-full bg-canvas px-3 py-0.5 text-xs font-bold text-ink">
				{i18n.dict.paywall.unlockAll}
			</span>
		</button>
	{/if}
	<div class="app-wide flex items-stretch px-2 lg:gap-2 lg:px-4 lg:py-2">
		{#if !MOBILE_BUILD}
			<a
				href={resolve('/')}
				aria-label={i18n.dict.site.brand}
				class="-ms-3 hidden min-h-10 items-center rounded-full px-3 text-lg text-ink transition hover:bg-line/60 active:scale-95 lg:flex"
			>
				<Logo />
			</a>
		{/if}

		<div class="relative flex flex-1 lg:flex-none lg:gap-1">
			<!-- Phone: a sage pill behind the active tab's icon, sliding between tabs. -->
			<span
				class="pill-slot pointer-events-none absolute top-2 h-8 lg:hidden"
				style="width: {100 / items.length}%; --i: {activeIndex}"
				aria-hidden="true"
			>
				<span class="mx-auto block h-8 w-16 rounded-full bg-brand-soft"></span>
			</span>

			{#each items as item (item.href)}
				{@const active = item.match(path)}
				<!-- eslint-disable svelte/no-navigation-without-resolve -- fixed app paths from `items`, no base path -->
				<a
					href={item.href}
					data-sveltekit-reload={item.external ? '' : undefined}
					aria-current={active ? 'page' : undefined}
					class="relative flex min-h-16 flex-1 flex-col items-center gap-0.5 pt-2 pb-1.5 text-xs font-bold transition active:scale-[0.97] lg:min-h-10 lg:flex-none lg:flex-row lg:gap-2 lg:rounded-full lg:px-4 lg:py-1.5 lg:text-sm {active
						? 'text-brand-dark lg:bg-brand-soft'
						: 'text-muted hover:text-ink lg:hover:bg-line/50'}"
				>
					<span class="flex h-8 w-16 items-center justify-center lg:h-auto lg:w-auto">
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
		</div>

		<div class="ms-auto flex items-center gap-3 max-lg:hidden">
			{#if free}
				<button
					type="button"
					onclick={() => (upgradeOpen = true)}
					class="flex min-h-10 items-center gap-2 rounded-full bg-ink ps-4 pe-1.5 text-sm font-bold text-canvas transition hover:opacity-90 active:scale-[0.97]"
				>
					{i18n.dict.paywall.badge}
					<span class="rounded-full bg-canvas px-3 py-1 text-xs text-ink">
						{i18n.dict.paywall.unlockAll}
					</span>
				</button>
			{/if}
			<StatusChips />
		</div>
	</div>
</nav>

<UpgradeSheet bind:open={upgradeOpen} />

<style>
	/* The pill's slot is one tab wide; it moves by whole tabs (transform only). */
	.pill-slot {
		inset-inline-start: 0;
		--dir: 1;
		transform: translateX(calc(var(--i) * 100% * var(--dir)));
		transition: transform 250ms cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	:global([dir='rtl']) .pill-slot {
		--dir: -1;
	}
	@media (prefers-reduced-motion: reduce) {
		.pill-slot {
			transition: none;
		}
	}
</style>
