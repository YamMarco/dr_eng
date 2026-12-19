<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { resolve } from '$app/paths';
	import Button from '$lib/components/Button.svelte';
	import RedeemForm from '$lib/components/RedeemForm.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { MOBILE_BUILD } from '$lib/platform';

	// A page the plan doesn't cover, shown in its place: `free` - no app plan (the
	// free version), `app` - the rest of the app on a COBE-only plan, `cobe` - COBE.
	// Plans are web-only: store apps can't link to an outside purchase.
	let { lock }: { lock: 'free' | 'app' | 'cobe' } = $props();

	let copy = $derived(i18n.dict.paywall.locks[lock]);
</script>

<main class="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 py-12">
	<div in:fly={{ y: 12, duration: 250, easing: cubicOut }}>
		<h1 class="text-3xl font-extrabold tracking-tight">{copy.title}</h1>
		<p class="mt-2 leading-relaxed text-muted">{copy.body}</p>
		<div class="mt-8 flex flex-col gap-4 rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line/70">
			<RedeemForm />
			{#if !MOBILE_BUILD}
				<Button variant="secondary" href={resolve('/plans')}>{i18n.dict.paywall.plans}</Button>
			{/if}
		</div>
	</div>
</main>
