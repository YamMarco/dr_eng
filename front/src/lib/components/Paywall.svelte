<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import RedeemForm from '$lib/components/RedeemForm.svelte';
	import { i18n } from '$lib/i18n/index.svelte';

	// A page the plan doesn't cover, shown in its place: `free` - no app plan (the
	// free version), `app` - the rest of the app on a COBE-only plan, `cobe` - COBE.
	let { lock }: { lock: 'free' | 'app' | 'cobe' } = $props();

	let copy = $derived(i18n.dict.paywall.locks[lock]);
</script>

<main class="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 py-12">
	<div in:fly={{ y: 12, duration: 250, easing: cubicOut }}>
		<h1 class="text-3xl font-extrabold tracking-tight">{copy.title}</h1>
		<p class="mt-2 leading-relaxed text-muted">{copy.body}</p>
		<div class="mt-8"><RedeemForm /></div>
	</div>
</main>
