<script lang="ts">
	// Reading technique, one 10s loop, card-sized like the others. It starts with only the
	// text (lines as bars): a magnifying glass skims it and three sentences light up in
	// different colours. The text slides aside, the exam question appears, and each marked
	// sentence lifts off the text, flies to its question and lands in the answer box.
	// Decorative, no words. Reduced motion: marked, and landed.
	// Sizes are in the stage's own width (cqw); the flights are measured once shown and when
	// the stage resizes (relative to the text, which is still centred at the start).
	import { onMount } from 'svelte';

	// widths (% of the text) of the lines; MARKED are the sentences that get picked
	const LINES = [100, 92, 96, 88, 98, 84, 70];
	const MARKED = [1, 3, 5];
	const QUESTION_BARS = [70, 58, 64];
	// which question each marked sentence answers: scrambled, not in text order
	const ANSWERS_TO = [2, 0, 1];

	let stage: HTMLElement;
	let text: HTMLElement;
	let bars = $state<HTMLElement[]>([]);
	let slots = $state<HTMLElement[]>([]);
	type Fly = { left: number; top: number; w: number; h: number; dx: number; dy: number; sx: number; sy: number };
	let flies = $state<Fly[]>([]);

	function measure() {
		const t = text.getBoundingClientRect();
		const s = stage.getBoundingClientRect();
		// the text is centred (sliding) at times, so positions are taken relative to the text:
		// its final place is the stage's left edge
		flies = MARKED.map((barIndex, i) => {
			const a = bars[barIndex].getBoundingClientRect();
			const b = slots[ANSWERS_TO[i]].getBoundingClientRect();
			const left = a.left - t.left;
			const top = a.top - t.top;
			return {
				left,
				top,
				w: a.width,
				h: a.height,
				dx: b.left - s.left - left,
				dy: b.top - s.top - top,
				sx: b.width / a.width,
				sy: b.height / a.height
			};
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
		<div class="text" bind:this={text}>
			{#each LINES as w, i (i)}
				<span
					class="bar"
					class:m0={i === MARKED[0]}
					class:m1={i === MARKED[1]}
					class:m2={i === MARKED[2]}
					bind:this={bars[i]}
					style="width: {w}%"
				></span>
			{/each}
		</div>

		<div class="question">
			{#each QUESTION_BARS as w, i (i)}
				<span class="qrow">
					<span class="qhead"
						><span class="num">{i + 1}</span><span class="qbar" style="width: {w}%"></span></span
					>
					<span class="slot" bind:this={slots[i]}></span>
				</span>
			{/each}
		</div>

		{#each flies as f, i (i)}
			<span
				class="fly f{i}"
				style="left: {f.left}px; top: {f.top}px; width: {f.w}px; height: {f.h}px; --dx: {f.dx}px; --dy: {f.dy}px; --sx: {f.sx}; --sy: {f.sy}"
			></span>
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
		position: relative;
		aspect-ratio: 100 / 40;
	}
	.text,
	.question {
		position: absolute;
		top: 0;
		bottom: 0;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 3cqw;
		border-radius: 2.6cqw;
		background: var(--color-surface);
		box-shadow: inset 0 0 0 1px var(--color-line);
	}
	.text {
		left: 0;
		width: 52cqw;
	}
	.question {
		left: 58cqw;
		width: 42cqw;
		gap: 1.2cqw;
	}
	.bar,
	.qbar {
		display: block;
		height: 2.6cqw;
		border-radius: 1.3cqw;
		background: var(--color-line);
	}
	.qrow {
		display: flex;
		flex-direction: column;
		gap: 1cqw;
	}
	.qhead {
		display: flex;
		align-items: center;
		gap: 1.2cqw;
	}
	.num {
		display: grid;
		place-items: center;
		width: 3.6cqw;
		height: 3.6cqw;
		border-radius: 50%;
		background: var(--color-brand);
		color: #fff;
		font-size: 2.5cqw;
		font-weight: 800;
		line-height: 1;
	}
	.qbar {
		height: 1.8cqw;
		background: color-mix(in oklab, var(--color-line), var(--color-ink) 12%);
	}
	.slot {
		display: block;
		height: 5.2cqw;
		border-radius: 1.4cqw;
		border: 0.35cqw dashed var(--color-line);
	}
	/* the three marker colours: yellow, green, blue */
	.m0,
	.f0 {
		--c: var(--color-mark-yellow);
	}
	.m1,
	.f1 {
		--c: color-mix(in oklab, #7ddcae, var(--color-surface) 25%);
	}
	.m2,
	.f2 {
		--c: color-mix(in oklab, #8ec1f7, var(--color-surface) 25%);
	}
	.m0,
	.m1,
	.m2 {
		background: var(--c);
	}
	.fly {
		position: absolute;
		display: block;
		border-radius: 1.3cqw;
		background: var(--c);
		transform-origin: 0 0;
		/* end state: landed in the answer box */
		transform: translate(var(--dx), var(--dy)) scale(var(--sx), var(--sy));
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
		.m0,
		.m1,
		.m2,
		.fly {
			animation-duration: 10s;
			animation-iteration-count: infinite;
			animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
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
		.m0 {
			animation-name: mark0;
		}
		.m1 {
			animation-name: mark1;
		}
		.m2 {
			animation-name: mark2;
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
	}

	/* 0-8 the text alone, centred · 8-54 the glass skims, sentences light up (21, 37, 51)
	   56-62 the text slides aside, the question appears · 64-86 the sentences lift and fly
	   · hold · 96-100 reset */
	@keyframes text {
		0%,
		56% {
			transform: translateX(24cqw);
		}
		62%,
		100% {
			transform: none;
		}
	}
	@keyframes question {
		0%,
		56% {
			opacity: 0;
		}
		62%,
		96% {
			opacity: 1;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes glass {
		0% {
			opacity: 0;
			transform: translate(80cqw, -6cqw);
		}
		8% {
			opacity: 1;
			transform: translate(25cqw, -1.5cqw);
		}
		14% {
			transform: translate(62cqw, -1.5cqw);
		}
		16% {
			transform: translate(25cqw, 3.7cqw);
		}
		22% {
			transform: translate(58cqw, 3.7cqw);
		}
		25% {
			transform: translate(25cqw, 8.9cqw);
		}
		30% {
			transform: translate(62cqw, 8.9cqw);
		}
		32% {
			transform: translate(25cqw, 14.1cqw);
		}
		38% {
			transform: translate(58cqw, 14.1cqw);
		}
		40% {
			transform: translate(25cqw, 19.3cqw);
		}
		44% {
			transform: translate(62cqw, 19.3cqw);
		}
		46% {
			transform: translate(25cqw, 24.5cqw);
		}
		52% {
			transform: translate(52cqw, 24.5cqw);
			opacity: 1;
		}
		58%,
		100% {
			transform: translate(85cqw, 32cqw);
			opacity: 0;
		}
	}
	@keyframes mark0 {
		0%,
		19% {
			background: var(--color-line);
		}
		23%,
		100% {
			background: var(--c);
		}
	}
	@keyframes mark1 {
		0%,
		35% {
			background: var(--color-line);
		}
		39%,
		100% {
			background: var(--c);
		}
	}
	@keyframes mark2 {
		0%,
		49% {
			background: var(--color-line);
		}
		53%,
		100% {
			background: var(--c);
		}
	}
	/* each marked sentence: hidden under its bar, lifts off, flies, lands (and is reset) */
	@keyframes fly0 {
		0%,
		63% {
			opacity: 0;
			transform: none;
		}
		64% {
			opacity: 1;
		}
		67% {
			opacity: 1;
			transform: translate(0, -1.6cqw) scale(1.04, 1.5);
			box-shadow: 0 1.4cqw 2cqw rgb(0 0 0 / 0.22);
		}
		78%,
		96% {
			opacity: 1;
			transform: translate(var(--dx), var(--dy)) scale(var(--sx), var(--sy));
			box-shadow: none;
		}
		100% {
			opacity: 0;
			transform: translate(var(--dx), var(--dy)) scale(var(--sx), var(--sy));
		}
	}
	@keyframes fly1 {
		0%,
		67% {
			opacity: 0;
			transform: none;
		}
		68% {
			opacity: 1;
		}
		71% {
			opacity: 1;
			transform: translate(0, -1.6cqw) scale(1.04, 1.5);
			box-shadow: 0 1.4cqw 2cqw rgb(0 0 0 / 0.22);
		}
		82%,
		96% {
			opacity: 1;
			transform: translate(var(--dx), var(--dy)) scale(var(--sx), var(--sy));
			box-shadow: none;
		}
		100% {
			opacity: 0;
			transform: translate(var(--dx), var(--dy)) scale(var(--sx), var(--sy));
		}
	}
	@keyframes fly2 {
		0%,
		71% {
			opacity: 0;
			transform: none;
		}
		72% {
			opacity: 1;
		}
		75% {
			opacity: 1;
			transform: translate(0, -1.6cqw) scale(1.04, 1.5);
			box-shadow: 0 1.4cqw 2cqw rgb(0 0 0 / 0.22);
		}
		86%,
		96% {
			opacity: 1;
			transform: translate(var(--dx), var(--dy)) scale(var(--sx), var(--sy));
			box-shadow: none;
		}
		100% {
			opacity: 0;
			transform: translate(var(--dx), var(--dy)) scale(var(--sx), var(--sy));
		}
	}
</style>
