<script lang="ts">
	// A progress bar that grows once from the start (right) side, then follows its value.
	// Transform only; reduced motion shows it filled at once. Decorative (the number
	// beside it carries the meaning).
	let { value, class: className = 'h-2' }: { value: number; class?: string } = $props();
</script>

<span class="block overflow-hidden rounded-full bg-line {className}" aria-hidden="true">
	<span class="bar block h-full" style="--r: {Math.max(0, Math.min(value, 1))}"></span>
</span>

<style>
	.bar {
		position: relative;
		overflow: hidden;
		border-radius: inherit;
		background: linear-gradient(
			to left,
			var(--color-accent),
			color-mix(in oklab, var(--color-accent), black 14%)
		);
		transform-origin: right;
		transform: scaleX(var(--r));
		transition: transform 500ms cubic-bezier(0.2, 0.7, 0.2, 1);
		animation: bar-grow 900ms 300ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
	}
	/* One soft light sweep once the fill lands. */
	.bar::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(
			100deg,
			transparent 30%,
			rgb(255 255 255 / 0.5) 50%,
			transparent 70%
		);
		transform: translateX(120%);
		animation: bar-sheen 900ms 1100ms ease-out backwards;
	}
	@keyframes bar-sheen {
		from {
			transform: translateX(-120%);
		}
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
		.bar::after {
			display: none;
		}
		.bar {
			animation: none;
			transition: none;
		}
	}
</style>
