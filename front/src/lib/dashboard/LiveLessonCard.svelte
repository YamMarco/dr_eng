<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { CalendarPlus, ChevronLeft, PlayCircle, Video } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { apiFetch } from '$lib/api';
	import Loader from '$lib/components/Loader.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { MOBILE_BUILD } from '$lib/platform';
	import {
		joinOpen,
		lessonCalendar,
		lessonWhen,
		type LessonSlot,
		type LessonsInfo
	} from '$lib/liveLesson';

	// Home's weekly group lesson (/api/lessons): when it is, the join button around lesson time
	// (to the lesson screen, /app/lesson), and the latest recording. Hidden while lessons are
	// off or the server can't be reached; a plan without lessons gets a link to the plans
	// (web only).

	let t = $derived(i18n.dict.liveLesson);
	let info = $state<LessonsInfo | null>(null);
	let now = $state(Date.now());
	let opening = $state(false);
	let failed = $state(false);

	async function load() {
		const response = await apiFetch('/api/lessons').catch(() => null);
		if (response?.ok) info = await response.json();
	}

	onMount(() => {
		load();
		const timer = setInterval(() => (now = Date.now()), 30_000);
		return () => clearInterval(timer);
	});

	let next = $derived(info?.status === 'open' ? info.next : null);
	let live = $derived(!!next && joinOpen(next, now));
	let recording = $derived(info?.status === 'open' ? info.recording : null);
	let words = $derived({ today: t.today, tomorrow: t.tomorrow });

	let locked = $derived(info?.status === 'locked');
	let heading = $derived(locked ? t.upsellTitle : live ? t.liveTitle : t.title);
	let sub = $derived(locked ? t.upsellSub : next ? lessonWhen(next.start, now, words) : t.noDate);

	/** The recording link is short-lived, so it's asked on click. The tab opens first, inside
	 *  the click, so it isn't blocked as a popup. */
	async function openRecording() {
		const tab = window.open('', '_blank');
		if (tab) tab.opener = null;
		opening = true;
		failed = false;
		const response = await apiFetch('/api/lessons/recording').catch(() => null);
		opening = false;
		const url = response?.ok ? ((await response.json()) as { url: string }).url : null;
		if (url && tab) tab.location.href = url;
		else {
			tab?.close();
			failed = true;
		}
	}

	/** A weekly event in the student's calendar, linking back to the app. */
	function addToCalendar(slot: LessonSlot) {
		const appUrl = `${import.meta.env.VITE_API_BASE || location.origin}/app`;
		const text = lessonCalendar(slot, { title: t.calendarTitle, note: t.calendarNote }, appUrl);
		const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar' }));
		const link = document.createElement('a');
		link.href = url;
		link.download = 'engup-lesson.ics';
		link.click();
		setTimeout(() => URL.revokeObjectURL(url), 1000);
	}

	const pill =
		'flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-bold transition duration-100 active:scale-[0.97]';
	const primary = `${pill} bg-brand text-white hover:bg-brand-dark`;
	const secondary = `${pill} bg-brand-soft text-brand-dark hover:bg-brand-soft/70`;
</script>

{#if info && (info.status !== 'locked' || !MOBILE_BUILD)}
	<section
		aria-labelledby="live-lesson-title"
		in:fly={{ y: 8, duration: 250, easing: cubicOut }}
		class="rounded-3xl bg-surface p-3 shadow-md shadow-overlay/5 lg:p-5 {live
			? 'ring-2 ring-brand'
			: 'ring-1 ring-line/70'}"
	>
		<div class="flex items-center gap-3">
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

			{#if info.status === 'locked'}
				<a href={resolve('/plans')} class={secondary}>
					{t.upsellCta}
					<ChevronLeft size={16} aria-hidden="true" />
				</a>
			{:else if live}
				<a href={resolve('/app/lesson')} class={primary}>{t.join}</a>
			{:else if next}
				<button
					type="button"
					class={secondary}
					onclick={() => addToCalendar(next!)}
					aria-label={t.calendarLabel}
				>
					<CalendarPlus size={16} aria-hidden="true" />
					{t.calendar}
				</button>
			{/if}
		</div>

		{#if recording}
			<div class="mt-2 border-t border-line/70 pt-2 text-sm">
				<button
					type="button"
					onclick={openRecording}
					disabled={opening}
					aria-busy={opening}
					class="-ms-2 flex min-h-11 items-center gap-1.5 rounded-xl px-2 font-semibold text-brand-dark transition duration-100 hover:bg-line/40 active:scale-[0.98]"
				>
					{#if opening}
						<Loader size="sm" inherit />
					{:else}
						<PlayCircle size={16} aria-hidden="true" />
					{/if}
					{t.recording}
					<span class="sr-only">{t.opensTab}</span>
				</button>
				{#if failed}
					<p
						class="rounded-xl bg-miss-soft px-3 py-2 font-semibold text-miss"
						role="alert"
						in:fly={{ y: 6, duration: 200 }}
					>
						{t.recordingFailed}
					</p>
				{/if}
			</div>
		{/if}
	</section>
{/if}
