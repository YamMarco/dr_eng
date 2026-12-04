<script lang="ts">
	// A word card to flip (word -> meaning + example), beside the review curve:
	// memory drops, each review lifts it higher and it fades slower.
	type Words = {
		word: string;
		meaning: string;
		example: string;
		flip: string;
		flipBack: string;
		memory: string;
		reviews: string[];
	};
	let { t }: { t: Words } = $props();
	let flipped = $state(false);

	// Sawtooth: decay, review (jump up), slower decay... in a 300x120 box.
	const curve =
		'M10 20 C 40 70, 60 92, 80 98 L 80 30 C 115 62, 140 78, 160 82 L 160 24 C 200 46, 225 58, 245 62 L 245 18 C 270 26, 285 32, 295 34';
	const reviewX = [10, 80, 160, 245];
</script>

<div class="flex flex-col gap-5">
	<button
		type="button"
		class="card group relative h-44 w-full rounded-3xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand"
		aria-pressed={flipped}
		aria-label={flipped ? `${t.meaning}. ${t.example}. ${t.flipBack}` : `${t.word}. ${t.flip}`}
		onclick={() => (flipped = !flipped)}
	>
		<span class="inner" class:flipped>
			<span class="face front bg-brand text-white">
				<span class="text-3xl font-black" lang="en" dir="ltr">{t.word}</span>
				<span class="text-sm font-semibold opacity-85">{t.flip}</span>
			</span>
			<span class="face back bg-surface ring-2 ring-brand">
				<span class="text-3xl font-black text-brand-dark">{t.meaning}</span>
				<span class="text-base text-muted" lang="en" dir="ltr">{t.example}</span>
			</span>
		</span>
	</button>

	<figure class="flex flex-col gap-2" aria-hidden="true">
		<span class="text-sm font-bold text-muted">{t.memory}</span>
		<svg viewBox="0 0 300 120" class="w-full overflow-visible">
			<line x1="0" y1="110" x2="300" y2="110" class="stroke-line" stroke-width="2" />
			<!-- time runs right to left (RTL): the drawing is mirrored, the labels placed to match -->
			<g transform="translate(300 0) scale(-1 1)">
				<path
					d={curve}
					class="draw stroke-brand"
					pathLength="1"
					fill="none"
					stroke-width="4"
					stroke-linecap="round"
				/>
				{#each reviewX as x, i (x)}
					<circle cx={x} cy={[20, 30, 24, 18][i]} r="6" class="dot fill-brand" style="--i: {i}" />
				{/each}
			</g>
			{#each reviewX as x, i (x)}
				<text x={300 - x} y="128" text-anchor="middle" class="fill-muted text-[11px] font-semibold"
					>{t.reviews[i]}</text
				>
			{/each}
		</svg>
	</figure>
</div>

<style>
	.card {
		perspective: 900px;
	}
	.inner {
		position: absolute;
		inset: 0;
		transform-style: preserve-3d;
		transition: transform 520ms cubic-bezier(0.2, 0.7, 0.2, 1);
	}
	.inner.flipped {
		transform: rotateY(180deg);
	}
	.face {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.6rem;
		padding: 1rem;
		border-radius: 1.5rem;
		backface-visibility: hidden;
	}
	.back {
		transform: rotateY(180deg);
	}
	.draw {
		stroke-dasharray: 1;
		animation: draw 2.4s 200ms cubic-bezier(0.4, 0, 0.2, 1) backwards;
	}
	.dot {
		animation: dot 300ms ease-out backwards;
		animation-delay: calc(var(--i) * 0.55s + 300ms);
	}
	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
	}
	@keyframes dot {
		from {
			opacity: 0;
			transform: scale(0.3);
			transform-box: fill-box;
			transform-origin: center;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.inner {
			transition: none;
		}
		.draw,
		.dot {
			animation: none;
		}
	}
</style>
