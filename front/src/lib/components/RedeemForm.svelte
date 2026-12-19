<script lang="ts">
	import CodeField from '$lib/components/CodeField.svelte';
	import { placeOrder, type CheckoutError } from '$lib/access.svelte';
	import { i18n } from '$lib/i18n/index.svelte';

	// Redeem a code: activates in place (the access store re-checks).
	let { onactivated }: { onactivated?: () => void } = $props();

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

<CodeField
	bind:value={code}
	label={i18n.dict.checkout.couponLabel}
	action={busy ? i18n.dict.checkout.checking : i18n.dict.paywall.redeem}
	{busy}
	error={failed}
	onsubmit={redeem}
/>
