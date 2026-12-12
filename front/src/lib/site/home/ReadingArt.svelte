<script lang="ts">
	// Reading technique, one 10s loop, card-sized like the others. A magnifying glass skims
	// the text (lines as bars) and three sentences get highlighted. The text fades out, the
	// highlighted lines shrink to answer size and the questions fade in on the right; each
	// line then lifts, glides across and lands on the answer line under its question.
	// Decorative, no words. Reduced motion: the finished state, landed.
	// Sizes are in the stage's own width (cqw). Question rows sit on the same pitch as the
	// marked lines, so every flight stays in its own row band (no overlap, no crossing).
	// Flights are measured from the DOM and again whenever the stage resizes.
	import { onMount } from 'svelte';

	// widths (% of the text) of the lines; MARKED are the sentences that get picked,
	// in question order
	const LINES = [94, 100, 86, 96, 90, 98, 64];
	const MARKED = [1, 3, 5];
	const QUESTION_BARS = [74, 60, 68];

	let stage: HTMLElement;
	const bars: HTMLElement[] = [];
	const slots: HTMLElement[] = [];
	// per marked line: its start box and the move onto its answer line, as CSS variables
	let flies = $state<string[]>([]);

	function measure() {
		const s = stage.getBoundingClientRect();
		flies = MARKED.map((b, i) => {
			const a = bars[b].getBoundingClientRect();
			const z = slots[i].getBoundingClientRect();
			// the passage's width is animated, so the full-width bar comes from the stage
			// (3cqw padding each side) rather than from the bar's current box
			const w = ((s.width * 0.94 * LINES[b]) / 100).toFixed(2);
			// rest the line just above the answer line (clientHeight excludes the border)
			const land = z.top + slots[i].clientHeight - a.height * 1.2;
			return `--x: ${a.left - s.left}px; --y: ${a.top - s.top}px; --w: ${w}px; --cw: ${z.width}px; --dx: ${z.left - a.left}px; --dy: ${land - a.top}px`;
		});
	}
	onMount(() => {
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(stage);
		return () => ro.disconnect();
	});
</script>

<div class="rd" dir="ltr" aria-hidden="true">
	<div class="in" bind:this={stage}>
		<div class="text">
			{#each LINES as w, i (i)}
				<span class="bar" bind:this={bars[i]} style="width: {w}%"></span>
			{/each}
		</div>

		<div class="question">
			{#each QUESTION_BARS as w, i (i)}
				<span class="qrow">
					<span class="qhead"
						><span class="num">{i + 1}</span><span class="qbar" style="width: {w}%"></span></span
					>
					<span class="slot sl{i}" bind:this={slots[i]}></span>
				</span>
			{/each}
		</div>

		{#each MARKED as _, i (i)}
			<span class="fly f{i}" style={flies[i]}></span>
		{/each}

		<svg class="glass" viewBox="0 0 40 40">
			<circle cx="16" cy="16" r="12" class="lens" />
			<path d="M25 25l11 11" class="handle" />
		</svg>
	</div>
</div>

<style>
	/* the container (cqw units resolve against it, not against itself) */
	.rd {
		container-type: inline-size;
		width: 100%;
		max-width: 20rem;
		margin-inline: auto;
	}
	.in {
		/* the text's line pitch: 7 bars of 2.6cqw between 3cqw paddings in a 40cqw stage */
		--p: calc((40cqw - 6cqw - 2.6cqw) / 6);
		position: relative;
		aspect-ratio: 100 / 40;
	}
	.text,
	.question {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
	}
	.text {
		justify-content: space-between;
		padding: 3cqw;
		/* at rest (and without motion): gone; only the picked lines remain, in the left column,
		   as wide as the answers (3 + 42 + 3cqw) */
		width: 48cqw;
		opacity: 0;
	}
	/* rows of 9.2cqw (head 3.4 + answer 5.8) every two text lines: each head sits just above
	   its marked line, each answer line just below it */
	.question {
		align-items: flex-end;
		gap: calc(2 * var(--p) - 9.2cqw);
		padding: calc(3cqw + var(--p) - 4.6cqw) 3cqw 0;
	}
	.bar,
	.qbar,
	.fly {
		display: block;
		height: 2.6cqw;
		border-radius: 1.3cqw;
		background: var(--color-line);
	}
	.qrow {
		display: flex;
		flex-direction: column;
		width: 47cqw;
	}
	.qhead {
		display: flex;
		align-items: center;
		gap: 1.6cqw;
		height: 3.4cqw;
	}
	.num {
		display: grid;
		flex: none;
		place-items: center;
		width: 3.4cqw;
		height: 3.4cqw;
		border-radius: 50%;
		background: var(--color-brand);
		color: #fff;
		font-size: 2.4cqw;
		font-weight: 800;
		line-height: 1;
	}
	.qbar {
		height: 2cqw;
		background: color-mix(in oklab, var(--color-line), var(--color-ink) 12%);
	}
	/* the blank answer line under the question */
	.slot {
		display: block;
		height: 5.8cqw;
		margin-left: 5cqw;
		border-bottom: 0.4cqw solid var(--color-brand);
	}
	/* the three highlighter colours: yellow, green, blue; at rest: landed */
	.fly {
		position: absolute;
		left: var(--x);
		top: var(--y);
		width: var(--cw);
		background: var(--c);
		transform: translate(var(--dx), var(--dy));
	}
	.f0 {
		--c: var(--color-mark-yellow);
	}
	.f1 {
		--c: color-mix(in oklab, #7ddcae, var(--color-surface) 25%);
	}
	.f2 {
		--c: color-mix(in oklab, #8ec1f7, var(--color-surface) 25%);
	}
	.glass {
		position: absolute;
		left: 0;
		top: 0;
		width: 12cqw;
		height: 12cqw;
		opacity: 0;
		pointer-events: none;
		filter: drop-shadow(0 0.8cqw 1.2cqw rgb(0 0 0 / 0.18));
	}
	.lens {
		fill: color-mix(in oklab, var(--color-surface), transparent 55%);
		stroke: var(--color-ink);
		stroke-width: 2.6;
	}
	.handle {
		stroke: var(--color-ink);
		stroke-width: 4.4;
		stroke-linecap: round;
	}

	@media (prefers-reduced-motion: no-preference) {
		.text,
		.question,
		.glass,
		.fly,
		.slot {
			animation: 10s cubic-bezier(0.4, 0, 0.2, 1) infinite;
		}
		.text {
			animation-name: text;
		}
		.question {
			animation-name: question;
		}
		.glass {
			animation-name: glass;
		}
		.f0 {
			animation-name: fly0;
		}
		.f1 {
			animation-name: fly1;
		}
		.f2 {
			animation-name: fly2;
		}
		.sl0 {
			animation-name: sl0;
		}
		.sl1 {
			animation-name: sl1;
		}
		.sl2 {
			animation-name: sl2;
		}
	}

	/* 0-52 the glass skims, the highlighter follows it on lines 2, 4, 6 (16-22, 32-38, 46-52)
	   · 54-59 the text dims to a ghost passage · 57-62 it narrows to the left column with
	   the highlighted lines (shrinking to answer size)
	   · 60-65 the questions fade in · 64-77, 69-82, 74-87 each line lifts, glides, lands
	   · hold · 94-97 the answers fade out, 96-100 the passage widens and brightens back */
	@keyframes text {
		0%,
		54% {
			opacity: 1;
		}
		0%,
		57% {
			width: 100%;
		}
		59%,
		96% {
			opacity: 0;
		}
		62%,
		96% {
			width: 48cqw;
		}
		100% {
			opacity: 1;
			width: 100%;
		}
	}
	@keyframes question {
		0%,
		60% {
			opacity: 0;
		}
		65%,
		94% {
			opacity: 1;
		}
		97%,
		100% {
			opacity: 0;
		}
	}
	@keyframes glass {
		0% {
			opacity: 0;
			transform: translate(92cqw, -6cqw);
		}
		8% {
			opacity: 1;
			transform: translate(8cqw, -1.5cqw);
		}
		14% {
			transform: translate(78cqw, -1.5cqw);
		}
		16% {
			transform: translate(-1cqw, 3.7cqw);
		}
		22% {
			transform: translate(84cqw, 3.7cqw);
		}
		25% {
			transform: translate(8cqw, 8.9cqw);
		}
		30% {
			transform: translate(72cqw, 8.9cqw);
		}
		32% {
			transform: translate(-1cqw, 14.1cqw);
		}
		38% {
			transform: translate(80cqw, 14.1cqw);
		}
		40% {
			transform: translate(8cqw, 19.3cqw);
		}
		44% {
			transform: translate(76cqw, 19.3cqw);
		}
		46% {
			transform: translate(-1cqw, 24.5cqw);
		}
		52% {
			transform: translate(82cqw, 24.5cqw);
			opacity: 1;
		}
		58%,
		100% {
			transform: translate(92cqw, 32cqw);
			opacity: 0;
		}
	}
	/* each highlight: drawn behind the glass, shrinks to answer size, lifts (shadow and a
	   slight scale), glides right a hair past, drops onto its answer line, fades at reset */
	@keyframes fly0 {
		0%,
		16% {
			width: 0;
			transform: none;
		}
		22%,
		57% {
			width: var(--w);
			transform: none;
		}
		62%,
		64% {
			width: var(--cw);
			transform: none;
			box-shadow: none;
		}
		66% {
			transform: translate(0, 0) scale(1.05);
			box-shadow: 0 1cqw 1.6cqw rgb(0 0 0 / 0.18);
			animation-timing-function: cubic-bezier(0.5, 0, 0.2, 1.04);
		}
		74% {
			transform: translate(var(--dx), calc(var(--dy) - 0.8cqw)) scale(1.05);
			box-shadow: 0 1cqw 1.6cqw rgb(0 0 0 / 0.18);
			animation-timing-function: cubic-bezier(0.34, 1.8, 0.64, 1);
		}
		77%,
		94% {
			opacity: 1;
			transform: translate(var(--dx), var(--dy));
			box-shadow: none;
		}
		97%,
		100% {
			opacity: 0;
			width: var(--cw);
			transform: translate(var(--dx), var(--dy));
		}
	}
	@keyframes fly1 {
		0%,
		32% {
			width: 0;
			transform: none;
		}
		38%,
		57% {
			width: var(--w);
			transform: none;
		}
		62%,
		69% {
			width: var(--cw);
			transform: none;
			box-shadow: none;
		}
		71% {
			transform: translate(0, 0) scale(1.05);
			box-shadow: 0 1cqw 1.6cqw rgb(0 0 0 / 0.18);
			animation-timing-function: cubic-bezier(0.5, 0, 0.2, 1.04);
		}
		79% {
			transform: translate(var(--dx), calc(var(--dy) - 0.8cqw)) scale(1.05);
			box-shadow: 0 1cqw 1.6cqw rgb(0 0 0 / 0.18);
			animation-timing-function: cubic-bezier(0.34, 1.8, 0.64, 1);
		}
		82%,
		94% {
			opacity: 1;
			transform: translate(var(--dx), var(--dy));
			box-shadow: none;
		}
		97%,
		100% {
			opacity: 0;
			width: var(--cw);
			transform: translate(var(--dx), var(--dy));
		}
	}
	@keyframes fly2 {
		0%,
		46% {
			width: 0;
			transform: none;
		}
		52%,
		57% {
			width: var(--w);
			transform: none;
		}
		62%,
		74% {
			width: var(--cw);
			transform: none;
			box-shadow: none;
		}
		76% {
			transform: translate(0, 0) scale(1.05);
			box-shadow: 0 1cqw 1.6cqw rgb(0 0 0 / 0.18);
			animation-timing-function: cubic-bezier(0.5, 0, 0.2, 1.04);
		}
		84% {
			transform: translate(var(--dx), calc(var(--dy) - 0.8cqw)) scale(1.05);
			box-shadow: 0 1cqw 1.6cqw rgb(0 0 0 / 0.18);
			animation-timing-function: cubic-bezier(0.34, 1.8, 0.64, 1);
		}
		87%,
		94% {
			opacity: 1;
			transform: translate(var(--dx), var(--dy));
			box-shadow: none;
		}
		97%,
		100% {
			opacity: 0;
			width: var(--cw);
			transform: translate(var(--dx), var(--dy));
		}
	}
	/* the answer line takes the brand colour as its sentence lands */
	@keyframes sl0 {
		0%,
		76% {
			border-bottom-color: var(--color-line);
		}
		77%,
		100% {
			border-bottom-color: var(--color-brand);
		}
	}
	@keyframes sl1 {
		0%,
		81% {
			border-bottom-color: var(--color-line);
		}
		82%,
		100% {
			border-bottom-color: var(--color-brand);
		}
	}
	@keyframes sl2 {
		0%,
		86% {
			border-bottom-color: var(--color-line);
		}
		87%,
		100% {
			border-bottom-color: var(--color-brand);
		}
	}
</style>
