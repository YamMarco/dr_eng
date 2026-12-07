<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { MediaQuery } from 'svelte/reactivity';
	import { BookOpen, ChevronLeft, ClipboardCheck, Languages, Play } from '@lucide/svelte';
	import { modules, moduleName } from '$lib/curriculum';
	import { moduleDeckToday } from '$lib/deck';
	import { roundsCompleted } from '$lib/lessonPath';
	import { i18n } from '$lib/i18n/index.svelte';
	import { continueHref, lessonSubtitle, type ContinueItem } from './data';

	// Home's one bold element: the way back into whatever the student did last, in any
	// module - or, for a new student (`start`), into the first lesson. Deep sage with white
	// text in both themes; a ring around the play button shows how far into a lesson they are.
	type Props = { item: ContinueItem; groupId: string; start?: boolean };

	let { item, groupId, start = false }: Props = $props();

	let t = $derived(i18n.dict.home);
	let moduleLabel = $derived(moduleName(modules[item.moduleId], i18n.dict.unit));
	const phone = new MediaQuery('pointer: coarse');

	let view = $derived.by(() => {
		if (item.kind === 'exam')
			return { icon: ClipboardCheck, title: i18n.title(item.quiz.id), sub: t.examMidway };
		if (item.kind === 'words') {
			const today = moduleDeckToday(item.moduleId);
			return {
				icon: Languages,
				title: i18n.dict.deck.title,
				sub: i18n.dict.deck.sessionSize(today.reviews, today.fresh)
			};
		}
		return {
			icon: BookOpen,
			title: i18n.title(item.lesson.id),
			sub: lessonSubtitle(item.lesson, phone.current)
		};
	});

	// Share of the lesson's rounds done (0 when not a lesson or not started).
	let filled = $derived(
		item.kind === 'lesson' && item.lesson.rounds > 1
			? Math.min(roundsCompleted(item.lesson.id) / item.lesson.rounds, 1)
			: 0
	);
</script>

<!-- hrefs are runtime-built paths and query strings into module pages, not typed routes -->
<!-- eslint-disable svelte/no-navigation-without-resolve -->
<a
	href={continueHref(item, groupId)}
	in:fly={{ y: 8, duration: 250, easing: cubicOut }}
	class="group flex items-center gap-3 rounded-3xl bg-brand-deep p-3 text-white shadow-lg shadow-overlay/10 transition hover:shadow-xl active:scale-[0.97] lg:gap-5 lg:p-6"
>
	<span class="relative flex h-14 w-14 shrink-0 items-center justify-center lg:h-16 lg:w-16">
		<svg viewBox="0 0 48 48" class="absolute inset-0 -rotate-90" aria-hidden="true">
			<circle cx="24" cy="24" r="22" fill="none" stroke-width="2.5" class="stroke-white/20" />
			{#if filled}
				<circle
					cx="24"
					cy="24"
					r="22"
					fill="none"
					stroke-width="2.5"
					stroke-linecap="round"
					pathLength="100"
					stroke-dasharray="100"
					stroke-dashoffset={100 - filled * 100}
					class="ring-fill stroke-white"
				/>
			{/if}
		</svg>
		<span
			class="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-deep transition group-hover:scale-105 lg:h-12 lg:w-12"
		>
			<Play size={20} fill="currentColor" aria-hidden="true" />
		</span>
	</span>
	<span class="flex min-w-0 flex-1 flex-col gap-0.5">
		<span
			dir="auto"
			class="truncate [text-align:match-parent] text-lg leading-snug font-bold lg:text-2xl lg:font-extrabold"
			>{view.title}</span
		>
		<span class="flex items-center gap-1.5 text-sm text-white/80">
			<view.icon size={14} class="shrink-0" aria-hidden="true" />
			<span class="truncate">{moduleLabel} · {start ? t.todayStart : view.sub}</span>
		</span>
	</span>
	<span
		class="hidden min-h-12 shrink-0 items-center gap-1 rounded-2xl bg-white ps-6 pe-4 font-bold text-brand-deep transition group-hover:bg-brand-soft lg:flex"
	>
		{start ? t.todayStart : t.continueCta}
		<ChevronLeft size={18} aria-hidden="true" />
	</span>
</a>

<!-- eslint-enable svelte/no-navigation-without-resolve -->

<style>
	/* The ring fills once on entry, from empty to where the student is. */
	.ring-fill {
		animation: ring-fill 900ms 250ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
	}
	@keyframes ring-fill {
		from {
			stroke-dashoffset: 100;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ring-fill {
			animation: none;
		}
	}
</style>
