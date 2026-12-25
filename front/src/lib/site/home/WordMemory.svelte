<script lang="ts">
	// One loop: a word card shows the word, then its meaning; it collapses into an orb
	// that lands on the memory chart and rides the curve. Memory fades toward the
	// "forget" line, each review bounces it back up, and every fade is slower.
	// Reduced motion: the chart, fully drawn (the card's words are in the label).
	type Words = {
		word: string;
		meaning: string;
		example: string;
		memory: string;
		forget: string;
		reviews: string[];
	};
	let { t, compact = false }: { t: Words; compact?: boolean } = $props();

	// chart box 300x130 (the stage keeps that ratio, so % = chart units)
	const FORGET = 88;
	const curve =
		'M10 15 C30 40 50 78 68 88 C72 60 74 30 78 15 C105 35 135 78 152 88 C156 60 158 30 162 15 C195 30 228 76 246 88 C250 60 252 30 256 15 C275 22 290 30 296 34';
	const bounces = [68, 152, 246];
	const days = [10, ...bounces];
</script>

<figure
	class="flex flex-col gap-2"
	role="img"
	aria-label="{t.word} = {t.meaning}. {t.example} {t.memory}: {t.reviews.join(', ')}"
>
	<span class="frame text-sm font-bold text-muted" aria-hidden="true">{t.memory}</span>
	<div class="stage relative w-full" style="aspect-ratio: 300 / 130" aria-hidden="true">
		<svg viewBox="0 0 300 130" class="absolute inset-0 size-full overflow-visible">
			<g class="frame">
				<line x1="0" y1="110" x2="300" y2="110" class="stroke-line" stroke-width="2" />
				<line
					x1="0"
					y1={FORGET}
					x2="300"
					y2={FORGET}
					class="stroke-danger/60"
					stroke-width="1.5"
					stroke-dasharray="5 5"
				/>
				<text x="2" y={FORGET + 14} text-anchor="end" class="fill-danger text-[11px] font-bold"
					>{t.forget}</text
				>
				{#each days as x, i (x)}
					<text
						x={300 - x}
						y="126"
						text-anchor="middle"
						class="fill-muted text-[11px] font-semibold">{t.reviews[i]}</text
					>
				{/each}
			</g>
			<!-- time runs right to left (RTL): the drawing is mirrored, the labels placed to match -->
			<g transform="translate(300 0) scale(-1 1)">
				<path
					d={curve}
					class="draw stroke-brand"
					pathLength="1"
					fill="none"
					stroke-width="4"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				{#each bounces as x, i (x)}
					<circle
						cx={x}
						cy={FORGET}
						r="9"
						class="ring b{i} fill-none stroke-brand"
						stroke-width="2"
					/>
				{/each}
				<!-- the orb: a zero-length dash with a round cap, slid along the curve -->
				<path
					d={curve}
					class="orb"
					pathLength="1"
					fill="none"
					stroke-width="13"
					stroke-linecap="round"
					stroke-dasharray="0 2"
				/>
			</g>
		</svg>

		<div
			class="card absolute flex flex-col items-center justify-center rounded-3xl bg-brand text-center text-white {compact
				? 'gap-0.5 p-2'
				: 'gap-2 p-4'}"
		>
			<span class="font-black {compact ? 'text-lg' : 'text-2xl sm:text-3xl'}" lang="en" dir="ltr"
				>{t.word}</span
			>
			<span class="meaning flex flex-col items-center gap-1">
				<span class="font-black {compact ? 'text-base' : 'text-xl sm:text-2xl'}">{t.meaning}</span>
				<span
					class="opacity-90 {compact ? 'text-[10px]' : 'text-xs sm:text-sm'}"
					lang="en"
					dir="ltr">{t.example}</span
				>
			</span>
		</div>
	</div>
</figure>

<style>
	/* card box: left 15%, top 6%, 70% x 80% of the stage. The curve starts at
	   (96.67%, 11.54%) of the stage = (116.7%, 6.9%) of the card: the card shrinks
	   toward that point, so it collapses right onto the start of the curve. */
	.card {
		left: 15%;
		top: 6%;
		width: 70%;
		height: 80%;
		transform-origin: 116.7% 6.9%;
		opacity: 0;
	}
	.orb {
		stroke: var(--color-brand-dark);
		stroke-dashoffset: -0.999;
	}
	.ring {
		opacity: 0;
		transform-box: fill-box;
		transform-origin: center;
	}

	/* 13s: word (0-9%), meaning (10-26%), collapse to the orb (26-37%), ride the curve
	   while it draws (37-88%; touches the forget line at ~46%, ~62%, ~78%), fade, restart */
	@media (prefers-reduced-motion: no-preference) {
		.card {
			animation: card 13s cubic-bezier(0.5, 0, 0.3, 1) infinite;
		}
		.meaning {
			animation: meaning 13s ease-out infinite;
		}
		.frame {
			animation: frame 13s ease-in-out infinite;
		}
		.draw {
			stroke-dasharray: 1;
			animation: draw 13s linear infinite;
		}
		.orb {
			animation: orb 13s linear infinite;
		}
		.ring.b0 {
			animation: ring0 13s ease-out infinite;
		}
		.ring.b1 {
			animation: ring1 13s ease-out infinite;
		}
		.ring.b2 {
			animation: ring2 13s ease-out infinite;
		}
	}
	@keyframes card {
		0% {
			opacity: 0;
			transform: scale(0.92);
		}
		5.7%,
		25.7% {
			opacity: 1;
			transform: none;
		}
		35.6% {
			opacity: 1;
			transform: scale(0.04);
		}
		38.5%,
		100% {
			opacity: 0;
			transform: scale(0.04);
		}
	}
	@keyframes meaning {
		0%,
		10% {
			opacity: 0;
			transform: translateY(6px);
		}
		15.7%,
		24.2% {
			opacity: 1;
			transform: none;
		}
		28.5%,
		100% {
			opacity: 0;
		}
	}
	@keyframes frame {
		0%,
		22.8% {
			opacity: 0;
		}
		34.2%,
		94.9% {
			opacity: 1;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes draw {
		0%,
		35.6% {
			stroke-dashoffset: 1;
			opacity: 0;
		}
		37.1% {
			stroke-dashoffset: 1;
			opacity: 1;
		}
		88.2%,
		94.9% {
			stroke-dashoffset: 0;
			opacity: 1;
		}
		100% {
			stroke-dashoffset: 0;
			opacity: 0;
		}
	}
	@keyframes orb {
		0%,
		32.8% {
			stroke-dashoffset: 0;
			opacity: 0;
		}
		37.1% {
			stroke-dashoffset: 0;
			opacity: 1;
		}
		88.2%,
		94.9% {
			stroke-dashoffset: -0.999;
			opacity: 1;
		}
		100% {
			stroke-dashoffset: -0.999;
			opacity: 0;
		}
	}
	@keyframes ring0 {
		0%,
		46.1% {
			opacity: 0;
			transform: scale(0.5);
		}
		46.9% {
			opacity: 1;
		}
		52.8%,
		100% {
			opacity: 0;
			transform: scale(2.4);
		}
	}
	@keyframes ring1 {
		0%,
		62.1% {
			opacity: 0;
			transform: scale(0.5);
		}
		62.9% {
			opacity: 1;
		}
		68.8%,
		100% {
			opacity: 0;
			transform: scale(2.4);
		}
	}
	@keyframes ring2 {
		0%,
		77.3% {
			opacity: 0;
			transform: scale(0.5);
		}
		78.1% {
			opacity: 1;
		}
		84%,
		100% {
			opacity: 0;
			transform: scale(2.4);
		}
	}
</style>
