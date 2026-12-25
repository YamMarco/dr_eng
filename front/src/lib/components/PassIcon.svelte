<script lang="ts">
	// The mark on a finished lesson or exam: a shield with a tick, or a calm "not yet" circle.
	let { passed }: { passed: boolean } = $props();
</script>

<svg
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	class="h-8 w-8"
	aria-hidden="true"
>
	{#if passed}
		<path d="M12 2 4 6v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6l-8-4Z" />
		<path d="m9 12 2 2 4-4" />
	{:else}
		<circle cx="12" cy="12" r="9" />
		<path d="M12 8v5M12 16v.01" />
	{/if}
</svg>
