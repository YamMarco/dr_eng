<script lang="ts">
	import { slide } from 'svelte/transition';
	import { Check } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import Sheet from '$lib/components/Sheet.svelte';
	import Button from '$lib/components/Button.svelte';
	import RedeemForm from '$lib/components/RedeemForm.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { MOBILE_BUILD } from '$lib/platform';

	// Tapping something locked in the free version: what the subscription opens, then
	// the plans. Most students have no code, so it waits behind a link. Plans are
	// web-only (store apps can't link to an outside purchase): there, only the code.
	// `lesson`: a locked lesson was tapped (the title says so).
	let { open = $bindable(), lesson = false }: { open: boolean; lesson?: boolean } = $props();

	let t = $derived(i18n.dict.paywall);
	let codeOpen = $state(MOBILE_BUILD);
</script>

<Sheet
	bind:open
	onclose={() => (codeOpen = MOBILE_BUILD)}
	title={lesson ? t.sheetTitleLesson : t.sheetTitle}
	description={t.sheetBody}
>
	<ul class="-mt-1 mb-2 flex flex-col gap-2.5">
		{#each t.perks as perk (perk)}
			<li class="flex items-center gap-2.5 font-semibold">
				<span
					class="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-dark"
				>
					<Check size={14} strokeWidth={3} aria-hidden="true" />
				</span>
				{perk}
			</li>
		{/each}
	</ul>
	{#if !MOBILE_BUILD}
		<Button href={resolve('/plans')}>{t.plans}</Button>
	{/if}
	{#if codeOpen}
		<div transition:slide={{ duration: 180 }}>
			<RedeemForm onactivated={() => (open = false)} />
		</div>
	{:else}
		<button
			type="button"
			aria-expanded="false"
			onclick={() => (codeOpen = true)}
			class="mx-auto min-h-11 rounded-lg px-3 text-sm font-semibold text-muted underline-offset-4 hover:text-ink hover:underline active:scale-[0.97]"
		>
			{t.haveCode}
		</button>
	{/if}
</Sheet>
