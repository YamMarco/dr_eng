<script lang="ts">
	// Before submitting: every set's recordings, each playable; the student taps the one to send
	// (the newest is picked to start with). Warns about what the rubric will cost: a missing or
	// too-short recording, Part B under a minute, no Part C at all (no grade for the exam).
	import { Check } from '@lucide/svelte';
	import { cobeRubric } from '$lib/content/rubrics';
	import { i18n } from '$lib/i18n/index.svelte';
	import type { CobeRun } from './run.svelte';

	let {
		run,
		chosen = $bindable()
	}: {
		run: CobeRun;
		/** The picked take id, by set id. */
		chosen: Record<string, number>;
	} = $props();

	const t = $derived(i18n.dict.cobeExam);
	const minSeconds = cobeRubric.deductions.minSeconds;
	const clock = (s: number) => {
		const r = Math.round(s);
		return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
	};
	const partTitle = (index: number) => i18n.title(`${run.quiz.id}.${run.quiz.parts[index].id}`);
	const noPartC = $derived(
		run.answerSets.filter((s) => s.part === 'C').every((s) => !run.takes[s.id]?.length)
	);
</script>

<h2 class="text-lg font-bold">{t.chooseTitle}</h2>
<p class="mt-1 text-sm leading-relaxed text-muted">{t.chooseNote}</p>

{#if noPartC}
	<p role="alert" class="mt-3 rounded-xl bg-miss-soft px-3 py-2 text-sm font-semibold text-miss">
		{t.noPartC}
	</p>
{/if}

<div class="mt-4 flex flex-col gap-5">
	{#each run.answerSets as set (set.id)}
		{@const takes = run.takes[set.id] ?? []}
		{@const pick = takes.find((x) => x.id === chosen[set.id])}
		{@const inPart = run.setsOf(set.partIndex).filter((s) => s.partIndex !== 0)}
		<section>
			<h3 class="text-sm font-bold">
				{partTitle(set.partIndex)}{inPart.length > 1
					? ` · ${t.setTab(inPart.findIndex((s) => s.id === set.id) + 1)}`
					: ''}
			</h3>
			{#if !takes.length}
				<p class="mt-1 text-sm font-semibold text-miss">{t.missing}</p>
			{:else}
				<div
					role="radiogroup"
					aria-label={partTitle(set.partIndex)}
					class="mt-2 flex flex-col gap-2"
				>
					{#each takes as take, i (take.id)}
						{@const on = chosen[set.id] === take.id}
						<div
							class="rounded-2xl p-3 ring-2 transition {on
								? 'bg-brand-soft ring-brand'
								: 'bg-surface ring-line/70'}"
						>
							<button
								type="button"
								role="radio"
								aria-checked={on}
								onclick={() => (chosen[set.id] = take.id)}
								class="flex min-h-11 w-full items-center justify-between gap-2 text-start text-sm active:scale-[0.99]"
							>
								<span class="flex items-center gap-2 font-semibold">
									<span
										class="flex h-5 w-5 items-center justify-center rounded-full border-2 {on
											? 'border-brand bg-brand text-white'
											: 'border-line'}"
									>
										{#if on}<Check size={14} aria-hidden="true" />{/if}
									</span>
									{take.local ? t.take(i + 1) : t.cloudTake}
									{#if on}<span class="text-xs text-brand-dark">{t.chosen}</span>{/if}
								</span>
								<span class="flex items-center gap-2">
									{#if take.seconds < minSeconds}
										<span
											class="rounded-full bg-miss-soft px-2 py-0.5 text-xs font-semibold text-miss"
											>{t.tooShortTag}</span
										>
									{/if}
									<span class="font-semibold text-ink/70 tabular" dir="ltr"
										>{clock(take.seconds)}</span
									>
								</span>
							</button>
							{#if take.url}<audio controls preload="none" src={take.url} class="mt-1.5 w-full"
								></audio>{/if}
						</div>
					{/each}
				</div>
				{#if pick && set.part === 'B' && pick.seconds >= minSeconds && pick.seconds < 60}
					<p class="mt-1.5 text-xs font-semibold text-miss">{t.partBShort}</p>
				{/if}
			{/if}
		</section>
	{/each}
</div>
