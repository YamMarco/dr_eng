<script lang="ts">
	/** One number + caption. `plain` drops the card chrome, for use inside a card. */
	type Props = { value: string; label: string; plain?: boolean };

	let { value, label, plain = false }: Props = $props();
</script>

<div
	class="rounded-3xl p-3 text-center {plain
		? 'bg-canvas'
		: 'bg-surface shadow-sm ring-1 shadow-overlay/5 ring-line/70'}"
>
	<p class="text-2xl font-black tabular" dir="ltr">{value}</p>
	<p class="mt-0.5 text-sm text-muted">{label}</p>
</div>
