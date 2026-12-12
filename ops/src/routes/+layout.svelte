<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { ExternalLink } from '@lucide/svelte';
	import { NAV } from '$lib/nav';

	let { data, children } = $props();

	let current = $derived(NAV.find((item) => item.href === page.url.pathname));
</script>

<svelte:head><title>{current ? `${current.label} · ` : ''}פאנל צוות EngUp</title></svelte:head>

{#if data.email}
	<header class="border-b border-line bg-surface">
		<div class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
			<p class="font-bold">פאנל צוות</p>
			<nav aria-label="ניווט צוות" class="-mx-1 flex flex-1 flex-wrap gap-1">
				{#each NAV as item (item.href)}
					<a
						href={item.href}
						target={item.external ? '_blank' : undefined}
						rel={item.external ? 'noopener' : undefined}
						aria-current={current === item ? 'page' : undefined}
						class="inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium text-muted transition hover:bg-line aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand"
					>
						{item.label}
						{#if item.external}
							<ExternalLink size={14} aria-hidden="true" />
							<span class="sr-only">(נפתח בלשונית חדשה)</span>
						{/if}
					</a>
				{/each}
			</nav>
			<p class="text-sm text-muted" dir="ltr">{data.email}</p>
			<form method="POST" action="/?/logout">
				<button class="min-h-10 rounded-lg px-3 text-sm font-medium text-muted hover:bg-line">
					יציאה
				</button>
			</form>
		</div>
	</header>
{/if}

{@render children()}
