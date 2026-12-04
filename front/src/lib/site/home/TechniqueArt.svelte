<script lang="ts">
	// Looping illustration for each technique card (decorative), one idea per loop.
	// Reduced motion shows each loop's last frame.
	type Art = {
		essay: string[];
		outline: string[];
		question: string;
		questionKey: string;
		answerKey: string;
		answerLine: string;
		answerWhy: string;
		metrics: string[];
		fbQuestion: string;
		fbWrong: string;
		fbRight: string;
		fbAlmost: string;
		fbGood: string;
	};
	let { kind, art }: { kind: string; art: Art } = $props();

	// Split a line around a word so the word can be marked.
	const around = (line: string, word: string) => line.split(new RegExp(`(${word})`));

	// reading: a zoomed-out page; the answer sits on line TARGET
	const lineWidths = [92, 100, 86, 97, 74, 100, 90, 95, 88, 100, 82, 60];
	const TARGET = 8;
	// speaking: each metric's score and its colour (green good, yellow ok, red work on it)
	const meters = [
		{ v: 0.85, c: 'var(--color-brand)' },
		{ v: 0.55, c: 'var(--color-accent)' },
		{ v: 0.75, c: 'var(--color-brand)' },
		{ v: 0.35, c: 'var(--color-danger)' }
	];
	// a recorded voice: fixed bar heights; the strip is two identical halves (each wider
	// than the panel) so scrolling it by half loops seamlessly
	const amps = [3, 5, 8, 6, 9, 4, 2, 6, 10, 7, 5, 8, 3, 2, 5, 9, 6, 4, 7, 10, 5, 3, 6, 8];
	const strip = Array.from({ length: 6 }, () => amps).flat();
</script>

<div class="ta" aria-hidden="true">
	{#if kind === 'writing'}
		<!-- the parts are loose bricks, then snap together into one paragraph -->
		<div class="ta-bricks">
			{#each art.essay as line, i (line)}
				<span class="ta-brick b{i}">
					<span class="ta-step">{art.outline[i]}</span>
					<span lang="en" dir="ltr">{line}</span>
				</span>
			{/each}
		</div>
	{:else if kind === 'reading'}
		<!-- question -> zoom out to the whole text -> fast skim -> zoom into the answer line -->
		<div class="ta-read">
			<span class="ta-q" lang="en" dir="ltr">
				{#each around(art.question, art.questionKey) as part, i (i)}
					{#if part === art.questionKey}<mark class="ta-key">{part}</mark>{:else}{part}{/if}
				{/each}
			</span>
			<span class="ta-stage">
				<span class="ta-page" dir="ltr" style="--target: {TARGET}">
					{#each lineWidths as w, i (i)}
						<span class="ta-bar" class:ta-target={i === TARGET} style="width: {w}%"></span>
					{/each}
					<span class="ta-scan"></span>
				</span>
				<span class="ta-zoom" lang="en" dir="ltr">
					<span>
						{#each around(art.answerLine, `${art.answerKey}|${art.answerWhy}`) as part, i (i)}
							{#if part === art.answerKey}<mark class="ta-key">{part}</mark
								>{:else if part === art.answerWhy}<mark class="ta-why">{part}</mark>{:else}{part}{/if}
						{/each}
					</span>
				</span>
			</span>
		</div>
	{:else if kind === 'feedback'}
		<!-- a wrong pick gets a calm hint, the retry gets a "why it's right" -->
		<div class="ta-fb">
			<span class="ta-fbq" lang="en" dir="ltr">{art.fbQuestion}</span>
			<span class="ta-opts" lang="en" dir="ltr">
				<span class="ta-opt ta-wrong">{art.fbWrong}</span>
				<span class="ta-opt ta-right">{art.fbRight}</span>
			</span>
			<span class="ta-notes">
				<span class="ta-note ta-almost">{art.fbAlmost}</span>
				<span class="ta-note ta-good">{art.fbGood}</span>
			</span>
		</div>
	{:else}
		<!-- a voice recording, analysed: lines run from it to what the examiner listens for -->
		<div class="ta-cobe">
			<span class="ta-rec">
				<span class="ta-dot"></span>
				<span class="ta-strip">
					{#each strip as a, i (i)}
						<span style="height: {a * 10}%"></span>
					{/each}
				</span>
			</span>
			<svg class="ta-links" viewBox="0 0 100 100" preserveAspectRatio="none">
				{#each meters as _, i (i)}
					<path
						class="ta-link l{i}"
						d="M0 50 C45 50 55 {12.5 + i * 25} 100 {12.5 + i * 25}"
						pathLength="1"
						fill="none"
						stroke-width="1.2"
					/>
				{/each}
			</svg>
			<span class="ta-metrics" dir="rtl">
				{#each art.metrics as m, i (m)}
					<span class="ta-metric k{i}">
						<span>{m}</span>
						<span class="ta-meter"
							><span style="--v: {meters[i].v}; background: {meters[i].c}"></span></span
						>
					</span>
				{/each}
			</span>
		</div>
	{/if}
</div>

<style>
	.ta {
		height: 9rem;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		place-items: center;
		overflow: hidden;
		padding: 0.75rem 1rem;
	}

	/* ---------- writing: lego bricks (6s) ---------- */
	.ta-bricks {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: min(100%, 17rem);
		padding-top: 5px;
	}
	.ta-brick {
		--c: color-mix(in oklab, var(--color-brand), black 30%);
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		width: 100%;
		height: 1.85rem;
		padding-inline: 0.6rem;
		border-radius: 0.35rem;
		background: var(--c);
		color: white;
		font-size: 0.8rem;
		font-weight: 700;
		box-shadow: inset 0 -3px 0 rgb(0 0 0 / 0.15);
	}
	/* studs on top, like a real brick */
	.ta-brick::before {
		content: '';
		position: absolute;
		top: -5px;
		inset-inline: 0.6rem;
		height: 5px;
		background: radial-gradient(circle at 50% 100%, var(--c) 4.5px, transparent 5px) 0 0 / 1.4rem
			10px repeat-x;
	}
	.b1 {
		--c: color-mix(in oklab, var(--color-brand), black 45%);
		z-index: 1;
	}
	.b2 {
		--c: color-mix(in oklab, var(--color-brand), black 20%);
		z-index: 2;
	}
	.ta-step {
		font-size: 0.7rem;
	}
	.b3 {
		--c: color-mix(in oklab, var(--color-brand), black 35%);
		z-index: 3;
	}
	/* loose pile: each brick starts tossed to a different spot, then snaps in */
	@media (prefers-reduced-motion: no-preference) {
		.b0 {
			animation: ta-b0 6s cubic-bezier(0.3, 1.4, 0.5, 1) infinite;
		}
		.b1 {
			animation: ta-b1 6s cubic-bezier(0.3, 1.4, 0.5, 1) infinite;
		}
		.b2 {
			animation: ta-b2 6s cubic-bezier(0.3, 1.4, 0.5, 1) infinite;
		}
		.b3 {
			animation: ta-b3 6s cubic-bezier(0.3, 1.4, 0.5, 1) infinite;
		}
	}
	@keyframes ta-b0 {
		0%,
		10% {
			transform: translate(-25%, 230%) rotate(-14deg);
		}
		20%,
		86% {
			transform: none;
		}
		96%,
		100% {
			transform: translate(-25%, 230%) rotate(-14deg);
		}
	}
	@keyframes ta-b1 {
		0%,
		24% {
			transform: translate(28%, 120%) rotate(11deg);
		}
		34%,
		86% {
			transform: none;
		}
		96%,
		100% {
			transform: translate(28%, 120%) rotate(11deg);
		}
	}
	@keyframes ta-b2 {
		0%,
		38% {
			transform: translate(-12%, 40%) rotate(-7deg);
		}
		48%,
		86% {
			transform: none;
		}
		96%,
		100% {
			transform: translate(-12%, 40%) rotate(-7deg);
		}
	}
	@keyframes ta-b3 {
		0%,
		52% {
			transform: translate(18%, -30%) rotate(16deg);
		}
		62%,
		86% {
			transform: none;
		}
		96%,
		100% {
			transform: translate(18%, -30%) rotate(16deg);
		}
	}

	/* ---------- reading: zoom out, skim, zoom in (6s) ---------- */
	.ta-read {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		width: 100%;
		height: 100%;
	}
	.ta-q {
		font-size: 0.85rem;
		font-weight: 800;
		color: var(--color-ink);
	}
	mark.ta-key {
		background: var(--color-mark-yellow);
		color: var(--color-mark-ink);
		border-radius: 0.2rem;
		padding-inline: 0.1rem;
	}
	.ta-stage {
		position: relative;
		flex: 1;
	}
	.ta-page {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		gap: 3px;
		padding: 0.4rem 0.6rem;
		border-radius: 0.6rem;
		background: var(--color-surface);
		overflow: hidden;
		transform-origin: 50% calc(0.4rem + var(--target) * 7px + 2px);
		opacity: 0;
	}
	.ta-bar {
		height: 4px;
		flex-shrink: 0;
		border-radius: 2px;
		background: var(--color-line);
	}
	.ta-scan {
		position: absolute;
		inset-inline: 0.3rem;
		top: calc(0.4rem - 1.5px);
		height: 7px;
		border-radius: 3px;
		background: color-mix(in oklab, var(--color-brand), transparent 70%);
		opacity: 0;
	}
	mark.ta-why {
		background: none;
		color: var(--color-brand-dark);
		text-decoration: underline 2px var(--color-brand);
		text-underline-offset: 3px;
	}
	.ta-zoom {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		padding: 0.4rem 0.6rem;
		text-align: center;
		line-height: 1.4;
		border-radius: 0.6rem;
		background: var(--color-surface);
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--color-ink);
	}
	@media (prefers-reduced-motion: no-preference) {
		.ta-q mark {
			animation: ta-key 6s ease-in-out infinite;
		}
		.ta-page {
			animation: ta-page 6s ease-in-out infinite;
		}
		.ta-scan {
			animation: ta-scan 6s cubic-bezier(0.5, 0, 0.6, 1) infinite;
		}
		.ta-target {
			animation: ta-target 6s ease-in-out infinite;
		}
		.ta-zoom {
			animation: ta-zoom 6s ease-in-out infinite;
		}
	}
	@keyframes ta-key {
		0%,
		5% {
			background: transparent;
		}
		10%,
		92% {
			background: var(--color-mark-yellow);
		}
		100% {
			background: transparent;
		}
	}
	@keyframes ta-page {
		0%,
		12% {
			opacity: 0;
			transform: scale(1.5);
		}
		20%,
		54% {
			opacity: 1;
			transform: none;
		}
		64%,
		100% {
			opacity: 0;
			transform: scale(3);
		}
	}
	@keyframes ta-scan {
		0%,
		22% {
			opacity: 0;
			transform: translateY(0);
		}
		24% {
			opacity: 1;
			transform: translateY(0);
		}
		46%,
		56% {
			opacity: 1;
			transform: translateY(calc(var(--target) * 7px));
		}
		60%,
		100% {
			opacity: 0;
			transform: translateY(calc(var(--target) * 7px));
		}
	}
	@keyframes ta-target {
		0%,
		46% {
			background: var(--color-line);
		}
		50%,
		64% {
			background: var(--color-mark-yellow);
		}
		100% {
			background: var(--color-line);
		}
	}
	@keyframes ta-zoom {
		0%,
		56% {
			opacity: 0;
			transform: scale(0.4);
		}
		66%,
		92% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}

	/* ---------- feedback: wrong -> hint -> right -> why (6s) ---------- */
	.ta-fb {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		width: 100%;
	}
	.ta-fbq {
		font-size: 0.85rem;
		font-weight: 800;
		color: var(--color-ink);
	}
	.ta-opts {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.4rem;
	}
	.ta-opt {
		padding: 0.3rem;
		border-radius: 0.6rem;
		background: var(--color-surface);
		box-shadow: inset 0 0 0 1.5px var(--color-line);
		text-align: center;
		font-size: 0.8rem;
		font-weight: 700;
		color: var(--color-ink);
	}
	.ta-right {
		background: var(--color-brand);
		box-shadow: none;
		color: white;
	}
	.ta-notes {
		display: grid;
		font-size: 0.75rem;
		font-weight: 600;
	}
	.ta-note {
		grid-area: 1 / 1;
		padding: 0.3rem 0.5rem;
		border-radius: 0.5rem;
	}
	.ta-almost {
		background: var(--color-miss-soft);
		color: var(--color-miss);
		opacity: 0;
	}
	.ta-good {
		background: var(--color-surface);
		color: var(--color-brand-dark);
	}
	@media (prefers-reduced-motion: no-preference) {
		.ta-wrong {
			animation: ta-wrong 6s ease-out infinite;
		}
		.ta-right {
			animation: ta-right 6s ease-out infinite;
		}
		.ta-almost {
			animation: ta-almost 6s ease-out infinite;
		}
		.ta-good {
			animation: ta-good 6s ease-out infinite;
		}
	}
	@keyframes ta-wrong {
		0%,
		10% {
			background: var(--color-surface);
			color: var(--color-ink);
			transform: none;
		}
		12% {
			transform: scale(0.96);
		}
		15%,
		42% {
			background: var(--color-miss-soft);
			color: var(--color-miss);
			transform: none;
		}
		48%,
		100% {
			background: var(--color-surface);
			color: var(--color-ink);
		}
	}
	@keyframes ta-right {
		0%,
		50% {
			background: var(--color-surface);
			box-shadow: inset 0 0 0 1.5px var(--color-line);
			color: var(--color-ink);
			transform: none;
		}
		52% {
			transform: scale(0.96);
		}
		55% {
			transform: scale(1.05);
		}
		58%,
		92% {
			background: var(--color-brand);
			box-shadow: inset 0 0 0 0 transparent;
			color: white;
			transform: none;
		}
		98%,
		100% {
			background: var(--color-surface);
			box-shadow: inset 0 0 0 1.5px var(--color-line);
			color: var(--color-ink);
		}
	}
	@keyframes ta-almost {
		0%,
		15% {
			opacity: 0;
			transform: translateY(4px);
		}
		19%,
		42% {
			opacity: 1;
			transform: none;
		}
		46%,
		100% {
			opacity: 0;
		}
	}
	@keyframes ta-good {
		0%,
		56% {
			opacity: 0;
			transform: translateY(4px);
		}
		60%,
		92% {
			opacity: 1;
			transform: none;
		}
		98%,
		100% {
			opacity: 0;
		}
	}

	/* ---------- speaking: voice analysis (6s) ---------- */
	.ta-cobe {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		width: 100%;
		height: 7.5rem;
		direction: ltr;
	}
	.ta-rec {
		position: relative;
		flex: 1;
		min-width: 0;
		height: 5rem;
		padding: 1.1rem 0.5rem 0.5rem;
		border-radius: 0.6rem;
		background: var(--color-surface);
		overflow: hidden;
	}
	.ta-dot {
		position: absolute;
		top: 0.35rem;
		left: 0.45rem;
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: var(--color-danger);
	}
	.ta-strip {
		display: flex;
		align-items: center;
		gap: 2px;
		width: max-content;
		height: 100%;
	}
	.ta-strip span {
		width: 3px;
		border-radius: 2px;
		background: var(--color-brand);
	}
	.ta-links {
		flex: 0 0 4.5rem;
		height: 100%;
		overflow: visible;
	}
	.ta-link {
		stroke: var(--color-brand);
		stroke-dasharray: 1;
		stroke-dashoffset: 0;
	}
	.ta-metrics {
		display: flex;
		flex-direction: column;
		justify-content: space-around;
		height: 100%;
	}
	.ta-metric {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.1rem 0.5rem;
		border-radius: 999px;
		background: var(--color-surface);
		color: var(--color-brand-dark);
		font-size: 0.72rem;
		font-weight: 700;
		white-space: nowrap;
	}
	.ta-meter {
		width: 2.2rem;
		height: 0.3rem;
		border-radius: 1rem;
		background: var(--color-line);
		overflow: hidden;
	}
	.ta-meter span {
		display: block;
		height: 100%;
		border-radius: 1rem;
		transform-origin: right;
		transform: scaleX(var(--v));
	}
	@media (prefers-reduced-motion: no-preference) {
		.ta-strip {
			animation: ta-strip 12s linear infinite;
		}
		.ta-dot {
			animation: ta-dot 1.2s steps(1) infinite;
		}
		.l0 {
			animation: ta-l0 6s ease-out infinite;
		}
		.l1 {
			animation: ta-l1 6s ease-out infinite;
		}
		.l2 {
			animation: ta-l2 6s ease-out infinite;
		}
		.l3 {
			animation: ta-l3 6s ease-out infinite;
		}
		.k0 {
			animation: ta-k0 6s ease-out infinite;
		}
		.k1 {
			animation: ta-k1 6s ease-out infinite;
		}
		.k2 {
			animation: ta-k2 6s ease-out infinite;
		}
		.k3 {
			animation: ta-k3 6s ease-out infinite;
		}
		.k0 .ta-meter span {
			animation: ta-f0 6s ease-out infinite;
		}
		.k1 .ta-meter span {
			animation: ta-f1 6s ease-out infinite;
		}
		.k2 .ta-meter span {
			animation: ta-f2 6s ease-out infinite;
		}
		.k3 .ta-meter span {
			animation: ta-f3 6s ease-out infinite;
		}
	}
	@keyframes ta-strip {
		to {
			transform: translateX(-50%);
		}
	}
	@keyframes ta-dot {
		50% {
			opacity: 0.2;
		}
	}
	/* each metric in turn: its line draws, the label shows, then its meter fills */
	@keyframes ta-l0 {
		0%,
		6% {
			stroke-dashoffset: 1;
		}
		14%,
		90% {
			stroke-dashoffset: 0;
			opacity: 1;
		}
		97%,
		100% {
			stroke-dashoffset: 0;
			opacity: 0;
		}
	}
	@keyframes ta-l1 {
		0%,
		22% {
			stroke-dashoffset: 1;
		}
		30%,
		90% {
			stroke-dashoffset: 0;
			opacity: 1;
		}
		97%,
		100% {
			stroke-dashoffset: 0;
			opacity: 0;
		}
	}
	@keyframes ta-l2 {
		0%,
		38% {
			stroke-dashoffset: 1;
		}
		46%,
		90% {
			stroke-dashoffset: 0;
			opacity: 1;
		}
		97%,
		100% {
			stroke-dashoffset: 0;
			opacity: 0;
		}
	}
	@keyframes ta-l3 {
		0%,
		54% {
			stroke-dashoffset: 1;
		}
		62%,
		90% {
			stroke-dashoffset: 0;
			opacity: 1;
		}
		97%,
		100% {
			stroke-dashoffset: 0;
			opacity: 0;
		}
	}
	@keyframes ta-k0 {
		0%,
		12% {
			opacity: 0;
		}
		16%,
		90% {
			opacity: 1;
		}
		97%,
		100% {
			opacity: 0;
		}
	}
	@keyframes ta-k1 {
		0%,
		28% {
			opacity: 0;
		}
		32%,
		90% {
			opacity: 1;
		}
		97%,
		100% {
			opacity: 0;
		}
	}
	@keyframes ta-k2 {
		0%,
		44% {
			opacity: 0;
		}
		48%,
		90% {
			opacity: 1;
		}
		97%,
		100% {
			opacity: 0;
		}
	}
	@keyframes ta-k3 {
		0%,
		60% {
			opacity: 0;
		}
		64%,
		90% {
			opacity: 1;
		}
		97%,
		100% {
			opacity: 0;
		}
	}
	@keyframes ta-f0 {
		0%,
		16% {
			transform: scaleX(0);
		}
		24%,
		100% {
			transform: scaleX(var(--v));
		}
	}
	@keyframes ta-f1 {
		0%,
		32% {
			transform: scaleX(0);
		}
		40%,
		100% {
			transform: scaleX(var(--v));
		}
	}
	@keyframes ta-f2 {
		0%,
		48% {
			transform: scaleX(0);
		}
		56%,
		100% {
			transform: scaleX(var(--v));
		}
	}
	@keyframes ta-f3 {
		0%,
		64% {
			transform: scaleX(0);
		}
		72%,
		100% {
			transform: scaleX(var(--v));
		}
	}
</style>
