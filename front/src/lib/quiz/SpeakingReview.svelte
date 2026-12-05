<script lang="ts">
	// One COBE set in the exam report: its points per rubric criterion (the AI's bands, weighted by
	// level, with the official deductions: feedback/speaking.ts), what the AI heard and its tips.
	// The recording itself is deleted at submit.
	import { fly } from 'svelte/transition';
	import { cobeRubric } from '$lib/content/rubrics';
	import type { CobeLevel } from '$lib/feedback/speaking';
	import type { ExamGrade } from '$lib/feedback/types';
	import { i18n } from '$lib/i18n/index.svelte';
	import Md from '$lib/components/Md.svelte';

	let {
		label,
		prompt,
		points,
		level,
		grade
	}: {
		label: string;
		prompt: string;
		points: number;
		level: CobeLevel;
		grade?: ExamGrade;
	} = $props();

	const t = $derived(i18n.dict.cobeReview);
	const criteria = $derived(cobeRubric.levels[level]);
	const minSeconds = cobeRubric.deductions.minSeconds;
	const recorded = $derived(!!grade?.seconds);
	const tooShort = $derived(recorded && (grade?.seconds ?? 0) < minSeconds);
</script>

<li class="flex flex-col gap-3 py-4 first:pt-0 last:pb-0">
	<div class="flex items-baseline justify-between gap-3">
		<span class="text-sm font-bold">{label}</span>
		<span
			class="font-bold tabular {grade?.status === 'graded' ? 'text-ink' : 'text-muted'}"
			dir="ltr"
		>
			{grade?.status === 'graded' ? grade.earned : '-'}/{points}
		</span>
	</div>
	<div class="text-sm text-muted" dir="ltr"><Md block text={prompt} /></div>

	{#if !grade}
		<p class="text-sm font-semibold text-muted">{i18n.dict.quiz.grading}</p>
	{:else if grade.status === 'failed'}
		<p class="rounded-xl bg-line/50 px-3 py-2 text-sm font-semibold text-ink/70">
			{grade.limit ? t.limit : t.failed}
		</p>
	{:else if !recorded}
		<p class="text-sm font-semibold text-miss">{t.notRecorded}</p>
	{:else if tooShort}
		<p class="rounded-xl bg-miss-soft px-3 py-2 text-sm font-semibold text-miss">
			{t.tooShort(minSeconds)}
		</p>
	{:else}
		<div
			class="flex flex-col gap-1 rounded-xl bg-canvas px-3 py-2 text-xs"
			in:fly={{ y: 6, duration: 200 }}
		>
			<ul class="grid grid-cols-2 gap-x-4 gap-y-1">
				{#each criteria as c (c.id)}
					{@const band = grade.judgement?.bands[c.id]}
					<li class="flex justify-between gap-2">
						<span class="text-muted">{t.criterion[c.id]}{band ? ` · ${t.band[band]}` : ''}</span>
						<span class="font-semibold tabular" dir="ltr"
							>{grade.criteria?.[c.id] ?? 0}/{(points * c.weight) / 100}</span
						>
					</li>
				{/each}
			</ul>
			<p class="text-muted">{t.seconds(grade.seconds ?? 0)}</p>
			{#if grade.lengthPercentOff}
				<p class="font-semibold text-miss">{t.lengthOff(grade.lengthPercentOff)}</p>
			{/if}
			{#if grade.judgement && !grade.judgement.answeredAll}
				<p class="font-semibold text-miss">{t.setOff}</p>
			{/if}
		</div>

		{#if grade.ai}
			{#if grade.ai.strengths.length}
				<div>
					<h3 class="mb-1 text-xs font-bold text-brand-dark">{t.strengths}</h3>
					<ul class="list-disc ps-5 text-sm leading-relaxed">
						{#each grade.ai.strengths as line, i (i)}<li>{line}</li>{/each}
					</ul>
				</div>
			{/if}
			{#if grade.ai.tips.length}
				<div>
					<h3 class="mb-1 text-xs font-bold text-ink/70">{t.tips}</h3>
					<ul class="list-disc ps-5 text-sm leading-relaxed">
						{#each grade.ai.tips as line, i (i)}<li>{line}</li>{/each}
					</ul>
				</div>
			{/if}
			{#if grade.ai.deliveryHeard === false}
				<p class="text-xs text-muted">{t.deliveryFromText}</p>
			{/if}
			{#if grade.ai.transcript}
				<details class="rounded-xl bg-canvas px-3 py-2 text-sm">
					<summary class="cursor-pointer text-xs font-bold text-muted">{t.transcript}</summary>
					<p class="mt-2 leading-relaxed" dir="ltr">{grade.ai.transcript}</p>
				</details>
			{/if}
		{/if}
	{/if}
</li>
