<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { Video } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { apiFetch } from '$lib/api';
	import { i18n } from '$lib/i18n/index.svelte';
	import { joinOpen, lessonWhen, nextSlot, type LessonsInfo } from '$lib/liveLesson';

	// Home's group lesson card (/api/lessons): shown only while a lesson is open to join,
	// with the join button (to /app/lesson). Hidden otherwise; the lessons screen has the rest.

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
</script>

{#if next && live}
	<section
		aria-labelledby="live-lesson-title"
		in:fly={{ y: 8, duration: 250, easing: cubicOut }}
		class="flex items-center gap-3 rounded-3xl bg-surface p-3 shadow-md ring-2 shadow-overlay/5 ring-brand lg:p-5"
	>
		<span
			class="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-dark"
		>
			<Video size={20} aria-hidden="true" />
			<span class="absolute -end-0.5 -top-0.5 flex h-3 w-3" aria-hidden="true">
				<span
					class="absolute inline-flex h-full w-full rounded-full bg-brand opacity-75 motion-safe:animate-ping"
				></span>
				<span class="relative inline-flex h-3 w-3 rounded-full bg-brand ring-2 ring-surface"></span>
			</span>
		</span>

		<div class="min-w-0 flex-1">
			<h2 id="live-lesson-title" class="truncate leading-snug font-bold lg:text-lg">
				{t.liveTitle}
			</h2>
			<p class="truncate text-xs text-muted lg:text-sm">
				{lessonWhen(next.start, now, { today: t.today, tomorrow: t.tomorrow })}
			</p>
		</div>

		<a
			href={resolve('/app/lesson')}
			class="flex min-h-11 shrink-0 items-center gap-1.5 rounded-2xl bg-brand px-5 text-sm font-bold text-white transition duration-100 hover:bg-brand-hover active:scale-[0.97]"
			>{t.join}</a
		>
	</section>
{/if}
