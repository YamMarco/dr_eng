<script lang="ts">
	// Small looping illustration for each technique card (decorative).
	type Art = { essay: string[]; question: string; passage: string[] };
	let { kind, art }: { kind: string; art: Art } = $props();
</script>

<div class="ta" aria-hidden="true">
	{#if kind === 'writing'}
		<div class="ta-essay" lang="en" dir="ltr">
			{#each art.essay as line, i (line)}
				<span class="ta-line" style="--i: {i}">{line}</span>
			{/each}
		</div>
	{:else if kind === 'reading'}
		<div class="ta-read" lang="en" dir="ltr">
			<span class="ta-qline">{art.question}</span>
			{#each art.passage as line, i (line)}
				<span class="ta-pline" class:ta-hit={i === 1}>{line}</span>
			{/each}
		</div>
	{:else if kind === 'vocab'}
		<div class="ta-vocab">
			<span class="ta-word" lang="en">improve</span>
			<span class="ta-dots">
				{#each [0, 1, 2, 3] as i (i)}<span style="--i: {i}"></span>{/each}
			</span>
		</div>
	{:else}
		<div class="ta-wave">
			{#each Array.from({ length: 14 }, (_, i) => i) as i (i)}
				<span style="--i: {i}"></span>
			{/each}
		</div>
	{/if}
</div>

<style>
	.ta {
		height: 7.5rem;
		border-radius: 1.25rem;
		background: var(--color-brand-soft);
		display: grid;
		place-items: center;
		overflow: hidden;
		padding: 0.75rem 1rem;
	}
	/* writing: the outline writes itself, line by line */
	.ta-essay {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		width: 100%;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--color-ink);
	}
	.ta-line {
		white-space: nowrap;
		overflow: hidden;
		clip-path: inset(0 100% 0 0);
		animation: ta-write 6s steps(18) infinite;
		animation-delay: calc(var(--i) * 0.9s);
	}
	@keyframes ta-write {
		0% {
			clip-path: inset(0 100% 0 0);
		}
		14%,
		80% {
			clip-path: inset(0 0 0 0);
		}
		90%,
		100% {
			clip-path: inset(0 100% 0 0);
		}
	}
	/* reading: the question's keyword, then the line that answers it */
	.ta-read {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		width: 100%;
		font-size: 0.8rem;
		color: var(--color-muted);
	}
	.ta-qline {
		font-weight: 800;
		color: var(--color-ink);
		margin-bottom: 0.25rem;
	}
	.ta-pline {
		border-radius: 0.3rem;
		padding-inline: 0.2rem;
	}
	.ta-hit {
		animation: ta-hit 4.5s ease-in-out infinite;
	}
	@keyframes ta-hit {
		0%,
		30% {
			background: transparent;
			color: inherit;
		}
		45%,
		85% {
			background: var(--color-mark-yellow);
			color: var(--color-mark-ink);
		}
		100% {
			background: transparent;
		}
	}
	/* vocab: the word fades, comes back stronger each review */
	.ta-vocab {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.6rem;
	}
	.ta-word {
		padding: 0.35rem 1rem;
		border-radius: 999px;
		background: var(--color-surface);
		font-weight: 800;
		font-size: 1.05rem;
		color: var(--color-brand-dark);
		animation: ta-recall 4s ease-in-out infinite;
	}
	@keyframes ta-recall {
		0%,
		15% {
			opacity: 1;
			box-shadow: 0 0 0 0 var(--color-brand);
		}
		45% {
			opacity: 0.25;
		}
		60% {
			opacity: 1;
			box-shadow: 0 0 0 6px color-mix(in oklab, var(--color-brand), transparent 70%);
		}
		100% {
			opacity: 1;
			box-shadow: 0 0 0 0 transparent;
		}
	}
	.ta-dots {
		display: flex;
		gap: 0.4rem;
	}
	.ta-dots span {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
		background: var(--color-brand);
		opacity: 0.25;
		animation: ta-dot 4s ease-in-out infinite;
		animation-delay: calc(var(--i) * 0.25s + 1.8s);
	}
	@keyframes ta-dot {
		0%,
		100% {
			opacity: 0.25;
		}
		20%,
		70% {
			opacity: 1;
		}
	}
	/* speaking: a voice waveform */
	.ta-wave {
		display: flex;
		align-items: center;
		gap: 0.25rem;
		height: 4rem;
	}
	.ta-wave span {
		width: 0.3rem;
		height: 100%;
		border-radius: 1rem;
		background: var(--color-brand);
		transform: scaleY(0.2);
		animation: ta-wave 1.4s ease-in-out infinite;
		animation-delay: calc(var(--i) * -0.13s);
	}
	@keyframes ta-wave {
		50% {
			transform: scaleY(1);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ta-line,
		.ta-hit,
		.ta-word,
		.ta-dots span,
		.ta-wave span {
			animation: none;
			clip-path: none;
		}
		.ta-dots span {
			opacity: 1;
		}
		.ta-wave span {
			transform: scaleY(0.6);
		}
	}
</style>
