<script lang="ts">
	import Sheet from '$lib/components/Sheet.svelte';
	import RedeemForm from '$lib/components/RedeemForm.svelte';
	import { i18n } from '$lib/i18n/index.svelte';

	// Tapping something locked in the free version: what it takes to open it.
	let { open = $bindable() }: { open: boolean } = $props();

	let copy = $derived(i18n.dict.paywall.locks.free);
</script>

<Sheet bind:open title={copy.title} description={copy.body}>
	<RedeemForm onactivated={() => (open = false)} />
</Sheet>
