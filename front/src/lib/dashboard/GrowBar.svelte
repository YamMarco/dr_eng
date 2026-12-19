<script lang="ts">
	// A progress bar that grows once from the start (right) side, follows its value, and
	// carries a continuous drifting stripe. Reduced motion shows it filled and still. Decorative (the number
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
		width: calc(var(--r) * 100%);
		background: linear-gradient(
			to left,
			var(--color-accent),
			color-mix(in oklab, var(--color-accent), black 14%)
		);
		transition: width 500ms cubic-bezier(0.2, 0.7, 0.2, 1);
		animation: bar-grow 900ms 300ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
	}
	/* Soft diagonal stripes drifting along the fill, so the bar always feels alive. */
	.bar::after {
		content: '';
		position: absolute;
		inset: 0;
		background-image: repeating-linear-gradient(
			-45deg,
			rgb(255 255 255 / 0.22) 0 8px,
			transparent 8px 16px
		);
		background-size: 22.63px 22.63px;
		animation: bar-flow 1.1s linear infinite;
	}
	@keyframes bar-flow {
		from {
			background-position: 0 0;
		}
		to {
			background-position: -22.63px 0;
		}
	}
	@keyframes bar-grow {
		from {
			width: 0;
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
