<script lang="ts">
	// The app screen on the phone in the hero photo: a real lesson question that loops
	// tap -> correct -> "מעולה!" (pure CSS). Decorative; the page's own quiz is the
	// interactive one. Sized in em off the phone's width (cqw), so it stays crisp at any size.
	type Phone = {
		title: string;
		explain: string;
		round: string;
		chip: string;
		question: string;
		options: string[];
		verdict: string;
		next: string;
	};
	let { t }: { t: Phone } = $props();
</script>

<div class="hp" aria-hidden="true">
	<div class="hp-top">
		<span class="hp-back">‹</span>
		<span class="hp-title">{t.title}</span>
		<span class="hp-pill">{t.explain}</span>
	</div>
	<div class="hp-prog">
		<span class="hp-track"><span class="hp-fill"></span></span>
		<span>{t.round}</span>
	</div>
	<span class="hp-chip">{t.chip}</span>
	<p class="hp-q" lang="en" dir="ltr">{t.question}</p>
	<div class="hp-hexes" lang="en" dir="ltr">
		{#each t.options as option, i (option)}
			<span class="hp-hex" class:hp-right={i === 0}>
				{option}
				{#if i === 0}<span class="hp-tap"></span>{/if}
			</span>
		{/each}
	</div>
	<div class="hp-verdict">
		<span class="hp-tick">
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="3.2"
				stroke-linecap="round"
				stroke-linejoin="round"><path d="M5 12l5 5 9-10" /></svg
			>
		</span>
		{t.verdict}
	</div>
	<span class="hp-next">{t.next}</span>
</div>

<style>
	/* Always the light app screen (a lit phone), in both site themes. */
	.hp {
		--sage: #3f6b57;
		--sage-soft: #e7f0eb;
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75em;
		padding: 2.6em 1em 1.1em;
		background: #f7f7f6;
		color: #1f2937;
		font-size: 5.2cqw;
		line-height: 1.25;
		direction: rtl;
		overflow: hidden;
	}
	.hp::before {
		content: '';
		position: absolute;
		top: 0.7em;
		left: 50%;
		width: 26%;
		height: 1.1em;
		border-radius: 1em;
		background: #111;
		transform: translateX(-50%);
	}
	.hp-top {
		display: flex;
		align-items: center;
		gap: 0.5em;
		font-weight: 800;
	}
	.hp-title {
		flex: 1;
		font-size: 0.95em;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.hp-pill {
		padding: 0.2em 0.6em;
		border-radius: 1em;
		background: var(--sage-soft);
		color: var(--sage);
		font-size: 0.8em;
	}
	.hp-back {
		font-size: 1.3em;
		line-height: 1;
	}
	.hp-prog {
		display: flex;
		align-items: center;
		gap: 0.6em;
		font-size: 0.75em;
		color: #6b7280;
	}
	.hp-track {
		flex: 1;
		height: 0.55em;
		border-radius: 1em;
		background: #e5e7eb;
		overflow: hidden;
		display: flex;
		justify-content: flex-start;
	}
	.hp-fill {
		width: 55%;
		background: var(--sage);
		border-radius: 1em;
	}
	.hp-chip {
		align-self: flex-start;
		padding: 0.25em 0.7em;
		border-radius: 1em;
		background: var(--sage-soft);
		color: var(--sage);
		font-size: 0.75em;
		font-weight: 700;
	}
	.hp-q {
		margin: 0;
		font-weight: 700;
		text-align: left;
	}
	.hp-hexes {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.6em;
	}
	.hp-hex {
		position: relative;
		display: grid;
		place-items: center;
		height: 2.7em;
		background: #fff;
		font-weight: 700;
		font-size: 0.9em;
		clip-path: polygon(14% 0, 86% 0, 100% 50%, 86% 100%, 14% 100%, 0 50%);
	}
	.hp-right {
		animation: hp-right 6s ease-in-out infinite;
	}
	.hp-tap {
		position: absolute;
		inset: 30% 40%;
		border-radius: 50%;
		background: rgb(63 107 87 / 0.35);
		opacity: 0;
		animation: hp-tap 6s ease-out infinite;
	}
	.hp-verdict {
		margin-top: auto;
		display: flex;
		align-items: center;
		gap: 0.5em;
		padding: 0.6em 0.8em;
		border-radius: 0.8em;
		background: var(--sage-soft);
		color: var(--sage);
		font-weight: 800;
		animation: hp-verdict 6s cubic-bezier(0.2, 0.7, 0.2, 1) infinite;
	}
	.hp-tick {
		display: grid;
		place-items: center;
		width: 1.7em;
		height: 1.7em;
		border-radius: 50%;
		background: var(--sage);
		color: #fff;
	}
	.hp-tick svg {
		width: 60%;
	}
	.hp-next {
		padding: 0.65em;
		border-radius: 0.8em;
		background: var(--sage);
		color: #fff;
		text-align: center;
		font-weight: 800;
		animation: hp-next 6s ease-in-out infinite;
	}
	@keyframes hp-tap {
		0%,
		24% {
			opacity: 0;
			transform: scale(0.3);
		}
		28% {
			opacity: 1;
			transform: scale(1.4);
		}
		36%,
		100% {
			opacity: 0;
			transform: scale(2.6);
		}
	}
	@keyframes hp-right {
		0%,
		28% {
			background: #fff;
			color: #1f2937;
		}
		32%,
		86% {
			background: var(--sage);
			color: #fff;
		}
		92%,
		100% {
			background: #fff;
			color: #1f2937;
		}
	}
	@keyframes hp-verdict {
		0%,
		32% {
			opacity: 0;
			transform: translateY(60%);
		}
		40%,
		86% {
			opacity: 1;
			transform: none;
		}
		92%,
		100% {
			opacity: 0;
			transform: translateY(60%);
		}
	}
	@keyframes hp-next {
		0%,
		32% {
			opacity: 0.45;
		}
		40%,
		86% {
			opacity: 1;
		}
		92%,
		100% {
			opacity: 0.45;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.hp-right,
		.hp-tap,
		.hp-verdict,
		.hp-next {
			animation: none;
		}
		.hp-right {
			background: var(--sage);
			color: #fff;
		}
	}
</style>
