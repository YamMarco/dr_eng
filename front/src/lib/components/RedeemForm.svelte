<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '$lib/components/Button.svelte';
	import CodeField from '$lib/components/CodeField.svelte';
	import { placeOrder, type CheckoutError } from '$lib/access.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { MOBILE_BUILD } from '$lib/platform';

	// Redeem a code (activates in place: the access store re-checks) or go to the
	// plans page. Plans are web-only: store apps can't link to an outside purchase.
	let { onactivated }: { onactivated?: () => void } = $props();

	let t = $derived(i18n.dict.paywall);
	let errors = $derived(i18n.dict.checkout.errors);
	let code = $state('');
	let busy = $state(false);
	let failed = $state<string | null>(null);

	async function redeem(value: string) {
		busy = true;
		failed = null;
		try {
			const result = await placeOrder([], value);
			if (result.status === 'redirect') failed = errors['payments-unavailable'];
			else onactivated?.();
		} catch (error) {
			failed = errors[error as CheckoutError] ?? errors.network;
		} finally {
			busy = false;
		}
	}
</script>

<div class="flex flex-col gap-4 rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line/70">
	<CodeField
		bind:value={code}
		label={i18n.dict.checkout.couponLabel}
		action={busy ? i18n.dict.checkout.checking : t.redeem}
		{busy}
		error={failed}
		onsubmit={redeem}
	/>
	{#if !MOBILE_BUILD}
		<Button variant="secondary" href={resolve('/plans')}>{t.plans}</Button>
	{/if}
</div>
