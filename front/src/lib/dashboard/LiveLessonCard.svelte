<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { ChevronLeft, Video } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { apiFetch } from '$lib/api';
	import { i18n } from '$lib/i18n/index.svelte';
	import { MOBILE_BUILD } from '$lib/platform';
	import { joinOpen, lessonWhen, nextSlot, type LessonsInfo } from '$lib/liveLesson';

	// Home's group lesson card (/api/lessons): when the next lesson is, and the join button
	// while it's open (to /app/lesson). Everything else (calendar, recording, "ליומן") is on
	// the lessons screen, which the card opens. Hidden while lessons are off or the server
	// can't be reached; a plan without lessons gets a link to the plans (web only).

	let t = $derived(i18n.dict.liveLesson);
	let info = $state<LessonsInfo | null>(null);
	let now = $state(Date.now());

	onMount(() => {
		(async () => {
			const response = await apiFetch('/api/lessons').catch(() => null);
			if (response?.ok) info = await response.json();
		})();
		const timer = setInterval(() => (now = Date.now()), 30_000);
		return () => clearInterval(timer);
	});

	let next = $derived(
		info?.status === 'open'
			? nextSlot(
					info.lessons.filter((lesson) => !lesson.cancelled),
					now
				)
			: null
	);
	let live = $derived(!!next && joinOpen(next, now));
	let words = $derived({ today: t.today, tomorrow: t.tomorrow });

	let locked = $derived(info?.status === 'locked');
	let heading = $derived(locked ? t.upsellTitle : live ? t.liveTitle : t.title);
	let sub = $derived(locked ? t.upsellSub : next ? lessonWhen(next.start, now, words) : t.noDate);

	const pill =
		'flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-bold transition duration-100 active:scale-[0.97]';
	const primary = `${pill} bg-brand text-white hover:bg-brand-dark`;
	const secondary = `${pill} bg-brand-soft text-brand-dark hover:bg-brand-soft/70`;
</script>

{#if info && (info.status !== 'locked' || !MOBILE_BUILD)}
	<section
		aria-labelledby="live-lesson-title"
		in:fly={{ y: 8, duration: 250, easing: cubicOut }}
		class="flex items-center gap-3 rounded-3xl bg-surface p-3 shadow-md shadow-overlay/5 lg:p-5 {live
			? 'ring-2 ring-brand'
			: 'ring-1 ring-line/70'}"
	>
		<span
			class="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-dark"
		>
			<Video size={20} aria-hidden="true" />
			{#if live}
				<span class="absolute -end-0.5 -top-0.5 flex h-3 w-3" aria-hidden="true">
					<span
						class="absolute inline-flex h-full w-full rounded-full bg-danger opacity-75 motion-safe:animate-ping"
					></span>
					<span class="relative inline-flex h-3 w-3 rounded-full bg-danger"></span>
				</span>
			{/if}
		</span>

		<div class="min-w-0 flex-1">
			<h2 id="live-lesson-title" class="truncate leading-snug font-bold lg:text-lg">
				{heading}
			</h2>
			<p class="truncate text-xs text-muted lg:text-sm">{sub}</p>
		</div>

		{#if locked}
			<a href={resolve('/plans')} class={secondary}>
				{t.upsellCta}
				<ChevronLeft size={16} aria-hidden="true" />
			</a>
		{:else if live}
			<a href={resolve('/app/lesson')} class={primary}>{t.join}</a>
		{:else}
			<a href={resolve('/app/lessons')} class={secondary}>
				{t.all}
				<ChevronLeft size={16} aria-hidden="true" />
			</a>
		{/if}
	</section>
{/if}
