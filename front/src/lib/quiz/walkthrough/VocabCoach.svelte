<script lang="ts">
	import type { LessonScreen } from '$lib/lesson-screens/types';
	import { pieces } from './marks';
	import type { VocabSetScript } from './types';

	// The coach of one vocabulary set: step 0 the six words, steps 1-3 one definition each.
	let {
		set,
		script,
		setNumber,
		step
	}: {
		set: Extract<LessonScreen, { type: 'match-definitions' }>;
		script: VocabSetScript;
		setNumber: number;
		step: number;
	} = $props();

	let def = $derived(step > 0 ? set.definitions[step - 1] : null);
	let defScript = $derived(step > 0 ? script.defs[step - 1] : null);
</script>

{#if !def || !defScript}
	<p class="text-sm font-bold text-brand-dark">אוצר מילים · סט {setNumber}/5</p>
	<h3 class="mt-1 text-2xl font-black tracking-tight text-balance">שש מילים, שלוש הגדרות</h3>
	<p class="mt-2 text-[17px] leading-relaxed text-pretty">{script.note}</p>
	<ol class="mt-4 flex flex-col gap-2">
		{#each ['עוברים על שש המילים ואומרים בעברית כל מילה שמכירים.', 'כל הגדרה: מוצאים את מילות הליבה שלה ואומרים אותן בעברית.', 'מתחילים מההגדרה שבטוחים בה. את האחרונה פותרים בפסילה, ולא משאירים ריק.'] as line, i (i)}
			<li class="flex items-start gap-3 rounded-2xl bg-canvas p-3.5">
				<span
					class="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-black text-white tabular-nums"
					>{i + 1}</span
				>
				<span class="pt-0.5 text-[16px] leading-relaxed font-semibold">{line}</span>
			</li>
		{/each}
	</ol>
{:else}
	<p class="text-sm font-bold text-brand-dark">
		אוצר מילים · סט {setNumber}/5 · הגדרה {step}/3
	</p>
	<p
		class="mt-3 rounded-2xl bg-canvas p-4 text-[17px] leading-relaxed font-semibold"
		lang="en"
		dir="ltr"
	>
		{#each pieces(def.text, [{ text: defScript.clue, kind: 'clue' as const }]) as piece, j (j)}
			{#if piece.kind}<strong class="q-magnet">{piece.text}</strong>{:else}{piece.text}{/if}
		{/each}
	</p>
	<h3 class="mt-4 text-xl font-black tracking-tight">בעברית</h3>
	<p class="mt-1.5 text-[17px] leading-relaxed text-pretty">{defScript.he}</p>
	<div class="opt-in mt-4 rounded-2xl bg-brand-soft p-4 ring-2 ring-brand">
		<p class="text-sm font-bold text-brand-dark">המילה</p>
		<p class="mt-1 flex items-baseline gap-2.5">
			<span class="text-lg font-black tabular-nums">{def.itemIndex + 1}</span>
			<span class="text-lg font-black" lang="en" dir="ltr">{set.items[def.itemIndex]}</span>
			<span class="text-[16px] text-brand-dark">{set.itemGlosses?.[def.itemIndex] ?? ''}</span>
		</p>
	</div>
	{#if defScript.trap}
		<p
			class="mt-3 rounded-2xl bg-miss-soft p-3.5 text-[15px] leading-relaxed text-pretty text-miss"
		>
			<span class="font-bold">מלכודת: </span>{defScript.trap}
		</p>
	{/if}
{/if}

<style>
	.q-magnet {
		border-radius: 0.4em;
		padding: 0 0.2em;
		box-shadow: inset 0 0 0 2px var(--color-brand);
		color: var(--color-brand-dark);
	}
	.opt-in {
		animation: rise 360ms cubic-bezier(0.2, 0.8, 0.2, 1) 150ms both;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.opt-in {
			animation-duration: 1ms;
			animation-delay: 0ms;
		}
	}
</style>
