<script lang="ts">
	// A progress bar that grows once from the start (right) side, then follows its value.
	// Transform only; reduced motion shows it filled at once. Decorative (the number
	// beside it carries the meaning).
	let { value, class: className = 'h-2' }: { value: number; class?: string } = $props();
</script>

<span class="block overflow-hidden rounded-full bg-line {className}" aria-hidden="true">
	<span class="bar block h-full bg-brand" style="--r: {Math.max(0, Math.min(value, 1))}"></span>
</span>

<style>
	.bar {
		transform-origin: right;
		transform: scaleX(var(--r));
		transition: transform 500ms cubic-bezier(0.2, 0.7, 0.2, 1);
		animation: bar-grow 900ms 300ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
	}
	:global([dir='ltr']) .bar {
		transform-origin: left;
	}
	@keyframes bar-grow {
		from {
			transform: scaleX(0);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.bar {
			animation: none;
			transition: none;
		}
	}
</style>
