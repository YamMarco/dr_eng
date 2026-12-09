<script lang="ts">
	import './site.css';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { auth } from '$lib/auth.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import Logo from '$lib/components/Logo.svelte';
	import ThemeSwitch from '$lib/components/ThemeSwitch.svelte';
	import { themeStore } from '$lib/theme.svelte';

	let { children } = $props();
	let t = $derived(i18n.dict.site);

	// static/boot.js guesses signed-in from storage before paint; auth corrects it.
	$effect(() => {
		if (auth.ready) document.documentElement.toggleAttribute('data-session', !!auth.session);
	});

	let links = $derived([
		// Very narrow screens (big system text): "about" stays in the footer only.
		{ href: resolve('/about'), label: t.navAbout, narrow: 'max-[359px]:hidden' },
		{ href: resolve('/plans'), label: t.navPlans, narrow: '' }
	]);

	// Home: the header floats transparent over the hero photo, links in a frosted pill.
	let home = $derived(page.url.pathname === resolve('/'));
</script>

<header
	class={home
		? 'landing on-deep absolute inset-x-0 top-0 z-30'
		: 'sticky top-0 z-30 border-b border-line/60 bg-canvas/80 backdrop-blur-lg supports-backdrop-filter:bg-canvas/70'}
>
	<div
		class="mx-auto flex w-full items-center gap-2 px-4 sm:px-6 {home
			? 'max-w-7xl'
			: 'max-w-6xl'} {home ? 'py-4 lg:py-6' : 'py-2.5'}"
	>
		<a href={resolve('/')} class="me-auto active:scale-[0.98]">
			<Logo class={home ? 'text-xl min-[360px]:text-2xl' : 'text-xl'} />
		</a>
		<nav
			aria-label={t.siteNav}
			class="flex items-center gap-1 {home
				? 'gap-0 rounded-full bg-canvas/75 px-1.5 shadow-sm ring-1 ring-line/60 backdrop-blur-md'
				: ''}"
		>
			{#each links as link (link.href)}
				<a
					href={link.href}
					aria-current={page.url.pathname === link.href ? 'page' : undefined}
					class="{link.narrow} content-center rounded-xl px-1 text-sm font-semibold whitespace-nowrap transition duration-100 hover:bg-line/60 hover:text-ink active:scale-[0.98] aria-[current=page]:text-ink min-[380px]:px-1.5 sm:px-3 {home
						? 'min-h-10 rounded-full text-ink'
						: 'min-h-11 text-muted'}"
				>
					{link.label}
				</a>
			{/each}
			<a
				href={resolve('/app')}
				class={home
					? 'min-h-10 content-center rounded-full px-2 text-sm font-bold whitespace-nowrap text-brand-dark transition duration-100 hover:bg-brand-soft active:scale-[0.98] sm:px-3'
					: 'ms-1 min-h-10 content-center rounded-xl bg-brand px-3 text-sm font-semibold whitespace-nowrap text-white transition duration-100 hover:bg-brand-hover active:scale-[0.98] min-[380px]:px-4'}
			>
				<span class="signed-in">{t.navApp}</span>
				<span class="signed-out">{t.navEnter}</span>
			</a>
			<span
				class="hidden md:block {home ? 'text-[0.55em] md:ms-2 md:me-2' : 'text-[0.8em] md:ms-4'}"
			>
				<ThemeSwitch
					vertical
					label={t.themeToggle}
					dark={themeStore.resolved === 'dark'}
					onchange={(dark) => themeStore.setMode(dark ? 'dark' : 'light')}
				/>
			</span>
		</nav>
	</div>
</header>

{@render children()}

<!-- Home: the footer continues the deep closing section, edge to edge. -->
<footer
	class="{home
		? 'sage-deep shadow-[0_0_0_100vmax_var(--sage-deep)] [clip-path:inset(0_-100vmax)]'
		: ''} mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-6 text-sm text-muted sm:px-6"
>
	<span class="md:hidden">
		<ThemeSwitch
			label={t.themeToggle}
			dark={themeStore.resolved === 'dark'}
			onchange={(dark) => themeStore.setMode(dark ? 'dark' : 'light')}
		/>
	</span>
	<a href={resolve('/about')} class="hover:text-ink">{t.navAbout}</a>
	<a href={resolve('/plans')} class="hover:text-ink">{t.navPlans}</a>
	<a href={resolve('/privacy')} class="hover:text-ink">{t.privacy}</a>
	<a href={resolve('/terms')} class="hover:text-ink">{t.terms}</a>
	<a href={resolve('/accessibility')} class="hover:text-ink">{t.accessibility}</a>
	{#if auth.session}
		<button type="button" onclick={() => auth.signOut()} class="hover:text-ink">
			{t.navSignOut}
		</button>
	{/if}
</footer>
