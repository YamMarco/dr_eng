<script lang="ts">
	import { resolve } from '$app/paths';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import AppBar from '$lib/components/AppBar.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { staggerDelay } from '$lib/motion';
	import StatTile from '$lib/components/StatTile.svelte';
	import { examRows, examStats, formatExamStats } from '$lib/quiz/stats';
	import { MOBILE_BUILD } from '$lib/platform';
	import { auth } from '$lib/auth.svelte';
	import HubRow from '$lib/dashboard/HubRow.svelte';
	import { ClipboardCheck } from '@lucide/svelte';
	import { getQuizNode } from '$lib/quiz';
	import { isLiterature } from '$lib/quiz/examParts';
	import { moduleSections } from '$lib/content/meta';
	import { themeForSectionIndex } from '$lib/sectionThemes';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let group = $derived(data.group);
	let mod = $derived(data.mod);
	let base = $derived(`/app/unit/${group.id}/module/${mod.id}`);
	let rows = $derived(examRows(mod.id));
	let t = $derived(i18n.dict.quizzes);

	const chip = 'shrink-0 rounded-full px-2.5 py-1 text-xs font-bold';

	// Literature (D, F): an exam on a work with lessons takes that section's lesson-path color;
	// one on a work without lessons stays neutral, so it never borrows another work's color.
	let sectionIds = $derived(moduleSections(mod.id).map((s) => s.id));
	function toneOf(quizId: string): string | undefined {
		const quiz = getQuizNode(quizId);
		if (!quiz || !isLiterature(quiz)) return undefined;
		const index = quiz.section ? sectionIds.indexOf(quiz.section) : -1;
		return index < 0
			? 'bg-canvas text-ink ring-1 ring-line'
			: `${themeForSectionIndex(index).node} shadow-sm`;
	}
</script>

<!-- Always visible, not gated by editStore.available — /edit-exam itself is
     password-gated on the deployed site, and that gate is the only way to
     ever unlock it there (see the equivalent bootstrap link on the lessons
     page). Gating this link too would mean nothing on the deployed site
     could ever reach the password screen. -->
<AppBar title="{i18n.dict.module.examTitle} - {mod.letter}" back={base}>
	{#snippet trailing()}
		{#if !MOBILE_BUILD && auth.isAdmin}
			<a
				href="{resolve('/edit-exam')}?module={mod.id}"
				title="עריכת מבחנים"
				class="inline-flex min-h-11 items-center rounded-lg border border-line px-3 text-xs font-bold hover:bg-line/60"
			>
				✎ ערוך
			</a>
		{/if}
	{/snippet}
</AppBar>

<main class="app-col flex-1 px-4 pt-6 pb-12">
	<section
		in:fly={{ y: 12, duration: 300, delay: staggerDelay(0), easing: cubicOut }}
		class="mb-6 grid grid-cols-3 gap-3"
	>
		{#each formatExamStats(examStats(mod.id)) as tile (tile.label)}
			<StatTile value={tile.value} label={tile.label} />
		{/each}
	</section>

	<section in:fly={{ y: 12, duration: 300, delay: staggerDelay(1), easing: cubicOut }}>
		<h2 class="mb-3 text-lg font-black">{t.assortedTitle}</h2>
		{#if rows.length}
			<ul class="flex flex-col rounded-3xl bg-surface p-1.5 ring-1 shadow-card ring-line/70">
				{#each rows as row (row.quiz.id)}
					<li>
						<HubRow
							icon={ClipboardCheck}
							tone={toneOf(row.quiz.id)}
							title={i18n.title(row.quiz.id)}
							href={resolve('/app/unit/[unitId]/module/[moduleId]/exam/[quizId]', {
								unitId: group.id,
								moduleId: mod.id,
								quizId: row.quiz.id
							})}
						>
							{#snippet trailing()}
								{#if row.inProgress}
									<span class="{chip} bg-brand text-white">{t.statusInProgress}</span>
								{:else if row.unfinished}
									<span class="{chip} bg-miss-soft text-miss">{t.statusUnfinished}</span>
								{:else if row.best !== undefined}
									<span class="{chip} bg-brand-soft text-brand-dark">{t.statusBest(row.best)}</span>
								{:else}
									<span class="{chip} bg-line/60 font-semibold text-muted">{t.statusNew}</span>
								{/if}
							{/snippet}
						</HubRow>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="text-sm text-muted">{i18n.dict.common.comingSoon}</p>
		{/if}
	</section>
</main>
