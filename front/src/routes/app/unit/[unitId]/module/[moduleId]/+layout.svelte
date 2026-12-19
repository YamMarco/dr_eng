<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Paywall from '$lib/components/Paywall.svelte';
	import { access } from '$lib/access.svelte';
	import { cobeVisible } from '$lib/flags';
	import { auth } from '$lib/auth.svelte';
	import { isFreeUser } from '$lib/free';
	import { page } from '$app/state';

	// The app and COBE are sold apart: a module the plan lacks shows a lock. In the free
	// version the module opens (its lessons and words lock one by one), but not its
	// exams or chat (AI-graded).
	let { data, children } = $props();

	// Staff-only COBE (alpha): everyone else goes home.
	let hidden = $derived(data.mod.id === 'cobe' && !cobeVisible(auth.isAdmin));
	$effect(() => {
		if (auth.ready && hidden) goto(resolve('/app'), { replaceState: true });
	});

	let paidPage = $derived(/\/(exam|chat)(\/|$)/.test(page.route.id ?? ''));
	let lock = $derived<'free' | 'app' | 'cobe' | null>(
		data.mod.id === 'cobe'
			? access.cobe
				? null
				: 'cobe'
			: isFreeUser() && paidPage
				? access.cobe
					? 'app'
					: 'free'
				: null
	);
</script>

{#if hidden}
	<!-- redirecting -->
{:else if lock}
	<Paywall {lock} />
{:else}
	{@render children()}
{/if}
