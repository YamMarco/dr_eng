<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import { BookOpen, ClipboardCheck, Languages } from '@lucide/svelte';
	import { modules, moduleName } from '$lib/curriculum';
	import { moduleDeckToday } from '$lib/deck';
	import { roundsCompleted } from '$lib/lessonPath';
	import { i18n } from '$lib/i18n/index.svelte';
	import { continueHref, lessonSubtitle, type ContinueItem } from './data';
	import NextStepHero from './NextStepHero.svelte';

	// Home's way back into whatever the student did last, in any module - or, for a new
	// student (`start`), into the first lesson.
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

<NextStepHero
	title={view.title}
	sub="{moduleLabel} · {start ? t.todayStart : view.sub}"
	subIcon={view.icon}
	cta={start ? t.todayStart : t.continueCta}
	href={continueHref(item, groupId)}
	{filled}
/>
