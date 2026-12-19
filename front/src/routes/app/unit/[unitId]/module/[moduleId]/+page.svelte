<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { MediaQuery } from 'svelte/reactivity';
	import { staggerDelay } from '$lib/motion';
	import {
		BookOpen,
		ClipboardCheck,
		Feather,
		Film,
		FolderOpen,
		Languages,
		Route,
		MessagesSquare,
		Mic,
		PenLine,
		User
	} from '@lucide/svelte';
	import type { Component } from 'svelte';
	import AppBar from '$lib/components/AppBar.svelte';
	import { resolve } from '$app/paths';
	import type { Skill } from '$lib/content/meta';
	import { moduleName } from '$lib/curriculum';
	import { moduleDeckToday } from '$lib/deck';
	import { roundsCompleted } from '$lib/lessonPath';
	import { i18n } from '$lib/i18n/index.svelte';
	import { examStats } from '$lib/quiz/stats';
	import {
		examAdvice,
		lessonSubtitle,
		moduleRoute,
		moduleSkills,
		todayLesson
	} from '$lib/dashboard/data';
	import ExamNugget from '$lib/dashboard/ExamNugget.svelte';
	import HubRow from '$lib/dashboard/HubRow.svelte';
	import ProgressValue from '$lib/dashboard/ProgressValue.svelte';
	import { speakingSummary } from '$lib/takeHistory';
	import { chatCount } from '$lib/feedback/chatAi';
	import NextStepHero from '$lib/dashboard/NextStepHero.svelte';
	import PlanPill from '$lib/components/PlanPill.svelte';
	import UpgradeSheet from '$lib/components/UpgradeSheet.svelte';
	import { isFreeUser } from '$lib/free';
	import type { PageProps } from './$types';

	// A module's page: everything about one Bagrut module, in the same order for
	// every module - the next step, then exams, vocabulary, reading, writing, speaking.
	let { data }: PageProps = $props();

	let mod = $derived(data.mod);
	let base = $derived(`/app/unit/${data.group.id}/module/${mod.id}`);
	let t = $derived(i18n.dict.home);
	// Touch-first device: writing is better on a computer.
	const phone = new MediaQuery('pointer: coarse');

	let route = $derived(moduleRoute(mod.id));
	let exams = $derived(examStats(mod.id));
	let advice = $derived(examAdvice(mod.id));
	let lesson = $derived(todayLesson(mod.id));
	let skills = $derived(moduleSkills(mod.id, route));
	const chats = chatCount();
	const speaking = speakingSummary();
	// COBE: a row per exam part (its lesson section), in path order.
	const partIcons = [User, FolderOpen, Film];

	// The one big card: an exam worth taking now, else the next lesson.
	let hero = $derived.by(() => {
		if (advice && exams.next)
			return {
				subIcon: ClipboardCheck,
				title: i18n.title(exams.next.id),
				sub: t.examReason[advice],
				cta:
					advice === 'resume'
						? i18n.dict.quizzes.resumeButton
						: exams.taken
							? t.examsNext
							: t.examsFirst,
				href: `${base}/exam/${exams.next.id}`
			};
		if (lesson) {
			const done = roundsCompleted(lesson.id);
			return {
				subIcon: BookOpen,
				title: i18n.title(lesson.id),
				sub: lessonSubtitle(lesson, phone.current),
				cta: done ? t.continueCta : t.todayStart,
				href: `${base}/lessons?lesson=${lesson.id}`,
				filled: lesson.rounds > 1 ? Math.min(done / lesson.rounds, 1) : 0
			};
		}
		return undefined;
	});

	// The free version: locked rows and the top card open the upgrade sheet instead.
	let free = $derived(isFreeUser() && mod.id !== 'cobe');
	let upgradeOpen = $state(false);
	const openUpgrade = () => (upgradeOpen = true);

	const card = 'flex flex-col rounded-3xl bg-surface p-1.5 shadow-card ring-1 ring-line/70';
	const heading = 'px-2.5 pt-2 pb-0.5 text-sm font-bold text-muted';

	const skillIcon: Record<Skill, Component> = {
		vocab: Languages,
		reading: BookOpen,
		writing: PenLine,
		speaking: Mic,
		literature: Feather
	};

	function skillSub(skill: Skill, kind: 'engine' | 'path'): string | undefined {
		if (kind === 'engine') {
			const today = moduleDeckToday(mod.id);
			return today.reviews + today.fresh
				? i18n.dict.deck.sessionSize(today.reviews, today.fresh)
				: t.wordsDone;
		}
		return skill === 'writing' && phone.current ? t.desktopNote : undefined;
	}
</script>

<AppBar
	title={moduleName(mod, i18n.dict.unit)}
	back="/app"
	width={mod.id === 'cobe' ? '' : 'lg:max-w-5xl'}
/>

<!-- COBE goes two columns from tablet width: lessons | exams and speaking. -->
<main
	class="{mod.id === 'cobe'
		? 'app-wide'
		: 'app-col lg:max-w-5xl'} flex flex-1 flex-col gap-3 px-4 pt-3 pb-6 sm:pt-4 lg:gap-4 lg:pb-8"
>
	{#if hero}
		<NextStepHero {...hero} />
	{:else if free}
		<!-- Nothing free left here: the same big card, so every module page keeps its shape. -->
		<NextStepHero
			title={i18n.dict.paywall.heroTitle(moduleName(mod, i18n.dict.unit))}
			sub={i18n.dict.paywall.heroSub}
			cta={i18n.dict.paywall.heroCta}
			onclick={openUpgrade}
		/>
	{/if}

	{#if mod.id === 'cobe'}
		<!-- Phone order: exams, lessons by exam part, then speaking practice (AI chat, recordings). -->
		<div
			in:fly={{ y: 12, duration: 300, delay: staggerDelay(1), easing: cubicOut }}
			class="grid gap-2.5 sm:gap-3 md:grid-cols-2 md:items-start"
		>
			<div class="md:col-start-2">{@render examsCard()}</div>
			<section
				class="{card} md:col-start-1 md:row-span-2 md:row-start-1"
				aria-labelledby="cobe-parts"
			>
				<h2 id="cobe-parts" class={heading}>{t.cobeParts}</h2>
				{#each route as part, i (part.id)}
					<HubRow
						icon={partIcons[i] ?? Mic}
						title={i18n.title(part.id, mod.id)}
						progress={part.total ? part.done / part.total : 0}
						href="{base}/lessons?section={part.id}"
					>
						{#snippet trailing()}
							<span class="shrink-0 text-end text-sm font-bold tabular"
								><ProgressValue p={part} /></span
							>
						{/snippet}
					</HubRow>
				{/each}
			</section>
			<section class="{card} md:col-start-2" aria-labelledby="cobe-speaking">
				<h2 id="cobe-speaking" class={heading}>{t.cobeSpeaking}</h2>
				<HubRow
					icon={MessagesSquare}
					title={i18n.dict.chat.title}
					sub={chats ? i18n.dict.chat.rowCount(chats) : i18n.dict.chat.rowSub}
					href="{base}/chat"
				/>
				{#if speaking.questions}
					<HubRow
						icon={Mic}
						title={t.skills.speaking}
						sub={i18n.dict.cobeReview.practiced(speaking.questions, speaking.reachedPercent)}
						href="{base}/lessons"
					/>
				{/if}
			</section>
		</div>
		{@render pathLink()}
	{:else}
		<!-- Desktop: exams | skills side by side. -->
		<div class="flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:items-start lg:gap-4">
			<div in:fly={{ y: 12, duration: 300, delay: staggerDelay(1), easing: cubicOut }}>
				{@render examsCard()}
			</div>
			<section
				in:fly={{ y: 12, duration: 300, delay: staggerDelay(2), easing: cubicOut }}
				class={card}
			>
				{#each skills as row (row.skill)}
					{@const { done, total } = row.progress}
					<HubRow
						icon={skillIcon[row.skill]}
						title={t.skills[row.skill]}
						sub={skillSub(row.skill, row.kind)}
						progress={total ? done / total : 0}
						href={row.kind === 'engine'
							? `${base}/words`
							: `${base}/lessons?section=${row.section}`}
						onclick={row.locked ? openUpgrade : undefined}
					>
						{#snippet trailing()}
							{#if row.locked}
								<PlanPill />
							{:else}
								<span class="shrink-0 text-end text-sm font-bold tabular"
									><ProgressValue p={row.progress} /></span
								>
							{/if}
						{/snippet}
					</HubRow>
				{/each}
			</section>
		</div>
		{@render pathLink()}
	{/if}
</main>

<UpgradeSheet bind:open={upgradeOpen} />

{#snippet examsCard()}
	<section class={card}>
		<HubRow
			icon={ClipboardCheck}
			title={t.examsTitle}
			sub={exams.total
				? exams.taken
					? t.examsSummary(exams.taken, exams.total, exams.best!)
					: t.examsOpen(exams.total)
				: t.examsSoonDesc}
			href={exams.total ? `${base}/exam` : undefined}
			onclick={free && exams.total ? openUpgrade : undefined}
		>
			{#snippet trailing()}
				{#if free && exams.total}<PlanPill />{:else}<ExamNugget {exams} />{/if}
			{/snippet}
		</HubRow>
	</section>
{/snippet}

{#snippet pathLink()}
	{#if route.length}
		<a
			href={resolve('/app/unit/[unitId]/module/[moduleId]/lessons', {
				unitId: data.group.id,
				moduleId: mod.id
			})}
			class="flex min-h-12 items-center justify-center gap-2 rounded-2xl font-bold text-brand-dark ring-1 ring-line transition hover:bg-brand-soft/50 active:scale-[0.97] lg:w-fit lg:self-center lg:px-8"
		>
			<Route size={18} aria-hidden="true" />
			{t.toPath}
		</a>
	{/if}
{/snippet}
