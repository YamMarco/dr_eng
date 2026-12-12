<script lang="ts">
	import { flatText, pieces } from './marks';
	import type { MarkKind, PassageMark, SkimSpot, SpotKind } from './types';

	let {
		title,
		paragraphs,
		focus,
		marks,
		spots = [],
		fresh = null,
		quiet
	}: {
		title: string;
		paragraphs: { id: string; text: string }[];
		/** 'title', paragraph id(s) joined by commas, 'all' (the whole text), or null (nothing in focus). */
		focus: string | null;
		marks: PassageMark[];
		/** Skim categories marked everywhere; the last one is drawn now, the rest already sit there. */
		spots?: SkimSpot[];
		/** The category drawn at this step (animated); the others are already in place. */
		fresh?: SpotKind | null;
		/** The "stop, read the question first" step: the text waits. */
		quiet: boolean;
	} = $props();

	const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
	const KIND_HE: Record<MarkKind | SpotKind, string> = {
		magnet: 'מגנט',
		evidence: 'תשובה',
		scan: 'נסרק',
		number: 'מספר',
		name: 'שם',
		negation: 'שלילה',
		limiter: 'הגבלה',
		contrast: 'ניגוד'
	};

	// Phone: only the paragraph in focus, unless the student opens the whole text.
	// Desktop (lg): always the whole text, the rest dimmed.
	let showAll = $state(false);
	let box = $state<HTMLElement | null>(null);

	$effect(() => {
		if (!focus || focus === 'all' || !box) return;
		const wide = window.matchMedia('(min-width: 1024px)').matches;
		if (!wide && !showAll) return;
		const el = box.querySelector<HTMLElement>(`[data-block="${focus.split(',')[0]}"]`);
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		el?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
	});

	let whole = $derived(focus === 'all');
	let focused = $derived(focus ? focus.split(',') : []);
	const inFocus = (id: string) => focused.includes(id);
	const dimmed = (id: string) => quiet || (!whole && focus !== null && !inFocus(id));
	// Hidden on a phone when it isn't the paragraph in focus and the whole text is closed.
	const phoneHidden = (id: string) => (!showAll && !whole && !inFocus(id) ? 'max-lg:hidden' : '');
</script>

<div
	bind:this={box}
	class="rounded-3xl bg-surface px-5 py-5 ring-1 shadow-card ring-line sm:px-7 lg:py-7"
>
	<div class="mb-3 flex items-center justify-between gap-3 lg:hidden">
		<p class="text-sm font-bold text-muted">
			{#if showAll || whole}כל הטקסט{:else if focus === 'title'}הכותרת{:else if focus}{focused.length >
				1
					? 'פסקאות'
					: 'פסקה'}
				{focused
					.map((id) => ROMAN[paragraphs.findIndex((p) => p.id === id)])
					.join(', ')}{:else}הטקסט{/if}
		</p>
		<button
			type="button"
			hidden={whole}
			onclick={() => (showAll = !showAll)}
			aria-expanded={showAll}
			class="min-h-11 rounded-full px-4 text-sm font-bold text-brand-dark ring-1 ring-line transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.97]"
		>
			{showAll ? 'רק הפסקה' : 'כל הטקסט'}
		</button>
	</div>

	{#if quiet && !showAll}
		<p class="py-3 text-[16px] text-muted lg:hidden">קודם מבינים את השאלה. לטקסט נגיע בצעד הבא.</p>
	{/if}

	<div lang="en" dir="ltr">
		<h2
			data-block="title"
			class="mb-4 text-center text-lg font-black tracking-tight text-balance transition-opacity duration-500 {phoneHidden(
				'title'
			)} {dimmed('title') ? 'lg:opacity-35' : ''} {focus === 'title' ? 'title-lit' : ''}"
		>
			{title}
		</h2>

		{#each paragraphs as p, i (p.id)}
			{@const own = marks.filter((m) => m.para === p.id)}
			<div
				data-block={p.id}
				class="mb-3 flex gap-3 rounded-2xl px-2 py-2 transition-[opacity,background-color] duration-500 last:mb-0 {phoneHidden(
					p.id
				)} {dimmed(p.id) ? 'opacity-40' : ''} {inFocus(p.id) && showAll
					? 'bg-brand-soft/60'
					: ''} {inFocus(p.id) ? 'lg:bg-brand-soft/60' : ''}"
			>
				<span
					class="w-6 shrink-0 pt-1 text-center text-sm font-bold text-muted tabular-nums"
					aria-hidden="true">{ROMAN[i]}</span
				>
				<p class="min-w-0 flex-1 text-[17px] leading-[1.75] text-pretty">
					<span class="sr-only">Paragraph {ROMAN[i]}. </span>
					{#key own.map((m) => m.kind + m.text).join('|') + spots.map((s) => s.kind).join('|')}
						{#each pieces(flatText(p.text), own, spots) as piece, j (j)}
							{#if piece.kind === 'magnet'}
								<strong class="magnet font-semibold"
									>{piece.text}<span class="sr-only" lang="he"> ({KIND_HE.magnet})</span></strong
								>
							{:else if piece.kind === 'negation'}
								<strong class="neg {fresh === 'negation' ? '' : 'settled'}"
									>{piece.text}<span class="sr-only" lang="he"> ({KIND_HE.negation})</span></strong
								>
							{:else if piece.kind}
								<mark
									class="hl hl-{piece.kind} {piece.kind === 'number' ||
									piece.kind === 'name' ||
									piece.kind === 'limiter' ||
									piece.kind === 'contrast'
										? fresh === piece.kind
											? ''
											: 'settled'
										: ''}"
									style="--d: {Math.min(j * 45, 700)}ms"
									>{piece.text}<span class="sr-only" lang="he"> ({KIND_HE[piece.kind]})</span></mark
								>
							{:else}{piece.text}{/if}
						{/each}
					{/key}
				</p>
			</div>
		{/each}
	</div>
</div>

<style>
	/* The highlighter: a marker stroke drawn left to right on every line of the mark. */
	.hl {
		color: var(--color-mark-ink);
		background-repeat: no-repeat;
		background-position: 0 85%;
		background-size: 0% 82%;
		background-color: transparent;
		box-decoration-break: clone;
		-webkit-box-decoration-break: clone;
		padding: 0 0.15em;
		margin: 0 -0.05em;
		border-radius: 0.3em;
		animation: draw 700ms cubic-bezier(0.3, 0.7, 0.2, 1) var(--d, 0ms) forwards;
	}
	.hl-evidence {
		background-image: linear-gradient(
			100deg,
			color-mix(in oklab, var(--color-mark-yellow) 85%, transparent),
			var(--color-mark-yellow) 8%,
			var(--color-mark-yellow) 92%,
			color-mix(in oklab, var(--color-mark-yellow) 70%, transparent)
		);
	}
	.hl-scan {
		background-image: linear-gradient(var(--color-brand-soft), var(--color-brand-soft));
		color: inherit;
		text-decoration: underline;
		text-decoration-color: var(--color-brand);
		text-decoration-thickness: 2px;
		text-underline-offset: 4px;
	}
	.hl-number {
		background-image: linear-gradient(var(--color-mark-blue), var(--color-mark-blue));
	}
	.hl-name {
		background-image: linear-gradient(var(--color-mark-pink), var(--color-mark-pink));
	}
	.hl-limiter {
		background-image: linear-gradient(var(--color-mark-green), var(--color-mark-green));
	}
	.hl-contrast {
		background-image: linear-gradient(var(--color-clay-soft), var(--color-clay-soft));
		color: var(--color-clay-ink);
		font-weight: 700;
	}
	.hl.settled {
		animation: none;
		background-size: 100% 82%;
	}

	/* Negation: bold with a wavy red underline - the word that flips the sentence. */
	.neg {
		font-weight: 800;
		text-decoration: underline wavy var(--color-danger);
		text-decoration-thickness: 1.5px;
		text-underline-offset: 4px;
		animation: neg-in 500ms ease-out var(--d, 0ms) both;
	}
	.neg.settled {
		animation: none;
	}
	@keyframes neg-in {
		from {
			text-decoration-color: transparent;
		}
	}

	@keyframes draw {
		to {
			background-size: 100% 82%;
		}
	}

	/* The magnet: the word that leads to the place, boxed like a circled word. */
	.magnet {
		border-radius: 0.4em;
		padding: 0 0.2em;
		box-shadow: inset 0 0 0 2px var(--color-brand);
		color: var(--color-brand-dark);
		box-decoration-break: clone;
		-webkit-box-decoration-break: clone;
		animation: snap 420ms cubic-bezier(0.3, 1.4, 0.5, 1) both;
	}
	@keyframes snap {
		from {
			box-shadow: inset 0 0 0 6px transparent;
		}
	}

	.title-lit {
		animation: lift 600ms ease-out both;
	}
	@keyframes lift {
		from {
			opacity: 0.4;
			transform: translateY(4px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hl,
		.neg,
		.magnet,
		.title-lit {
			animation-duration: 1ms;
			animation-delay: 0ms;
		}
	}
</style>
