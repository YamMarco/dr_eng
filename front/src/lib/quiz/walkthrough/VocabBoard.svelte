<script lang="ts">
	import type { LessonScreen } from '$lib/lesson-screens/types';

	// One vocabulary set as the exam prints it: six numbered words, three definitions.
	// step 0 shows the Hebrew of every word; step k (1-3) has solved definitions 1..k.
	let {
		set,
		setNumber,
		step
	}: {
		set: Extract<LessonScreen, { type: 'match-definitions' }>;
		setNumber: number;
		step: number;
	} = $props();

	let solved = $derived(set.definitions.slice(0, step).map((d) => d.itemIndex));
	let current = $derived(step > 0 ? set.definitions[step - 1].itemIndex : -1);
</script>

<div class="rounded-3xl bg-surface p-5 ring-1 shadow-card ring-line sm:p-6">
	<p class="text-sm font-bold text-muted">סט {setNumber}</p>
	<ol class="mt-3 grid gap-2 sm:grid-cols-2" lang="en" dir="ltr" aria-label="המילים">
		{#each set.items as word, i (i)}
			<li
				class="flex items-baseline gap-2.5 rounded-2xl px-3.5 py-2.5 transition-colors duration-300 {i ===
				current
					? 'bg-brand-soft ring-2 ring-brand'
					: solved.includes(i)
						? 'bg-brand-soft'
						: 'bg-canvas'}"
			>
				<span class="text-sm font-black text-muted tabular-nums">{i + 1}</span>
				<span class="min-w-0 flex-1">
					<span class="block text-[16px] font-bold">{word}</span>
					{#if step === 0 || solved.includes(i)}
						<span class="block text-[15px] text-muted" lang="he" dir="rtl"
							>{set.itemGlosses?.[i] ?? ''}</span
						>
					{/if}
				</span>
			</li>
		{/each}
	</ol>
	<ol class="mt-4 flex flex-col gap-2" lang="en" dir="ltr" aria-label="ההגדרות">
		{#each set.definitions as def, i (i)}
			<li
				class="flex items-baseline gap-3 rounded-2xl px-3.5 py-2.5 text-[16px] {i === step - 1
					? 'font-bold ring-2 ring-brand'
					: 'ring-1 ring-line'}"
			>
				<span
					class="grid size-7 shrink-0 place-items-center rounded-lg text-sm font-black tabular-nums {i <
					step
						? 'bg-brand text-white'
						: 'bg-canvas text-muted'}">{i < step ? def.itemIndex + 1 : '?'}</span
				>
				<span>{def.text}</span>
			</li>
		{/each}
	</ol>
</div>
