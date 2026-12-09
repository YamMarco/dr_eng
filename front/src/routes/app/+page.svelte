<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { cobeVisible } from '$lib/flags';
	import { auth } from '$lib/auth.svelte';
	import { getUnitGroup, modules } from '$lib/curriculum';
	import { staggerDelay } from '$lib/motion';
	import { profile } from '$lib/profile.svelte';
	import { greeting } from '$lib/greeting';
	import { homeMeters, moduleHook, moduleRoute, resumeItem, startItem } from '$lib/dashboard/data';
	import { examStats } from '$lib/quiz/stats';
	import { getDecks } from '$lib/deck';
	import Onboarding from '$lib/dashboard/Onboarding.svelte';
	import ContinueBar from '$lib/dashboard/ContinueBar.svelte';
	import LiveLessonCard from '$lib/dashboard/LiveLessonCard.svelte';
	import ModuleRow from '$lib/dashboard/ModuleRow.svelte';
	import StatusChips from '$lib/dashboard/StatusChips.svelte';

	// Home = where the student stands, and a reason to go in: a way back to the
	// latest thing done, the weekly group lesson, and one concise row per Bagrut
	// module. Every action lives on the module's own page.

	let group = $derived(getUnitGroup(profile.unitGroupId)!);
	// Staff-only COBE (alpha): everyone else sees it as "coming soon".
	const locked = (id: string) => id === 'cobe' && !cobeVisible(auth.isAdmin);

	let rows = $derived(
		group.moduleIds.map((id) => {
			const route = moduleRoute(id);
			const exams = examStats(id);
			return {
				mod: modules[id],
				exams,
				meters: homeMeters(id, route),
				hook: moduleHook(id, route),
				href: `/app/unit/${group.id}/module/${id}`,
				comingSoon: locked(id) || (!route.length && !exams.total && !getDecks(id))
			};
		})
	);

	// All cards in one row on desktop, whatever the count; four wrap 2x2 below xl.
	const GRID_COLS = [
		'lg:grid-cols-1',
		'lg:grid-cols-1',
		'lg:grid-cols-2',
		'lg:grid-cols-3',
		'lg:grid-cols-2 xl:grid-cols-4'
	];
	let gridCols = $derived(GRID_COLS[Math.min(rows.length, 4)]);

	// Each module's letter badge in its own calm hue (the lesson-path chapter hues).
	const BADGES = [
		'bg-brand-soft text-brand-dark',
		'bg-sky-soft text-sky-ink',
		'bg-plum-soft text-plum-ink',
		'bg-clay-soft text-clay-ink',
		'bg-iris-soft text-iris-ink'
	];

	// Back into the latest thing done, in any module of this unit level; a new student
	// gets the first lesson instead, so home always has one obvious next step.
	let open = $derived(group.moduleIds.filter((id) => !locked(id)));
	let resume = $derived(resumeItem(open));
	let start = $derived(resume ? undefined : startItem(open));
</script>

{#if !profile.value}
	<Onboarding />
{:else}
	<main
		class="sage-scheme app-wide flex flex-1 flex-col gap-3 px-4 pt-3 pb-6 sm:pt-10 lg:gap-5 lg:pt-12"
	>
		<header class="flex flex-wrap items-center gap-2">
			<h1
				class="me-auto text-[1.75rem] leading-tight font-black tracking-tight text-balance sm:text-3xl lg:text-5xl"
			>
				{greeting()}
			</h1>
			<StatusChips class="lg:hidden" />
		</header>

		<!-- Hidden when it has neither: no lesson to start and no group lesson open. -->
		<div class="mb-4 flex flex-col gap-3 empty:hidden lg:gap-5">
			{#if resume}<ContinueBar item={resume} groupId={group.id} />{:else if start}<ContinueBar
					item={start}
					groupId={group.id}
					start
				/>{/if}<LiveLessonCard />
		</div>

		<div class="flex flex-col gap-3 lg:grid lg:gap-5 {gridCols}">
			{#each rows as row, i (row.mod.id)}
				<div
					class="lg:grid"
					in:fly={{ y: 12, duration: 300, delay: staggerDelay(i + 1), easing: cubicOut }}
				>
					<ModuleRow {...row} badge={BADGES[i % BADGES.length]} />
				</div>
			{/each}
		</div>
	</main>
{/if}
