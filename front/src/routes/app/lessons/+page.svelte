<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { CalendarCog, CalendarPlus, ChevronLeft, PlayCircle } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import AppBar from '$lib/components/AppBar.svelte';
	import Loader from '$lib/components/Loader.svelte';
	import MonthCalendar from '$lib/components/MonthCalendar.svelte';
	import { apiFetch } from '$lib/api';
	import { auth } from '$lib/auth.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { downloadLessonCalendar, openLatestRecording } from '$lib/lessonActions';
	import { staggerDelay } from '$lib/motion';
	import { MOBILE_BUILD } from '$lib/platform';
	import {
		dayKey,
		dayLabel,
		dayMark,
		joinOpen,
		lessonOver,
		lessonsOn,
		lessonTimes,
		lessonWhen,
		nextSlot,
		type CalendarLesson,
		type LessonsInfo
	} from '$lib/liveLesson';

	// The group lessons screen (nav tab): the next lesson with its join button or countdown,
	// a month calendar of the lessons (cancelled ones crossed out), the chosen day's lessons
	// and the latest recording. A plan without lessons gets the offer (plans link on web only).
	// Hosts (staff, teachers) also get the link to the schedule they edit (web only).

	let t = $derived(i18n.dict.lessonsPage);
	let card = $derived(i18n.dict.liveLesson);

	let info = $state<LessonsInfo | null>(null);
	let loading = $state(true);
	let now = $state(Date.now());

	let lessons = $derived<CalendarLesson[]>(info?.status === 'open' ? info.lessons : []);
	let next = $derived(
		nextSlot(
			lessons.filter((lesson) => !lesson.cancelled),
			now
		)
	);
	let live = $derived(!!next && joinOpen(next, now));
	let today = $derived(dayKey(now));

	let picked = $state<string | null>(null);
	let selected = $derived(picked ?? (next ? dayKey(new Date(next.start).getTime()) : today));
	let dayLessons = $derived(lessonsOn(lessons, selected));

	/** The calendar's month: today's at first, then the next lesson's once loaded. */
	let year = $state(Number(dayKey(Date.now()).slice(0, 4)));
	let month = $state(Number(dayKey(Date.now()).slice(5, 7)));

	let opening = $state(false);
	let recordingFailed = $state(false);

	onMount(() => {
		(async () => {
			const response = await apiFetch('/api/lessons').catch(() => null);
			if (response?.ok) info = await response.json();
			loading = false;
			if (next) {
				const day = dayKey(new Date(next.start).getTime());
				year = Number(day.slice(0, 4));
				month = Number(day.slice(5, 7));
			}
		})();
		const timer = setInterval(() => (now = Date.now()), 30_000);
		return () => clearInterval(timer);
	});

	/** "בעוד 25 דקות" / "בעוד 3 שעות" within a day; else nothing (the date says it). */
	function countdown(start: string): string | null {
		const left = new Date(start).getTime() - now;
		if (left <= 0 || left >= 86_400_000) return null;
		if (left < 3_600_000) return t.inMinutes(Math.ceil(left / 60_000));
		return t.inHours(Math.floor(left / 3_600_000));
	}

	function status(lesson: CalendarLesson): string | null {
		if (lesson.cancelled) return t.status.cancelled;
		if (joinOpen(lesson, now)) return t.status.live;
		if (lessonOver(lesson, now)) return t.status.over;
		return null;
	}

	async function watch() {
		opening = true;
		recordingFailed = false;
		recordingFailed = !(await openLatestRecording());
		opening = false;
	}

	const words = $derived({ today: card.today, tomorrow: card.tomorrow });
	const pill =
		'flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-bold transition duration-100 active:scale-[0.97]';
	const primary = `${pill} bg-brand text-white hover:bg-brand-hover`;
	const secondary = `${pill} bg-brand-soft text-brand-dark hover:bg-brand-soft/70`;
	const panel = 'rounded-3xl bg-surface p-4 shadow-sm ring-1 shadow-overlay/5 ring-line/70 lg:p-5';
</script>

<AppBar title={t.title} />

<main class="app-col flex flex-1 flex-col gap-4 px-4 pt-4 pb-28 lg:pt-6">
	{#if loading}
		<div class="flex justify-center py-16"><Loader /></div>
	{:else if !info}
		<p class="rounded-2xl bg-miss-soft px-4 py-3 font-semibold text-miss" role="alert">
			{t.unavailable}
		</p>
	{:else if info.status === 'locked'}
		<section class={panel} in:fly={{ y: 8, duration: 250, easing: cubicOut }}>
			<h2 class="text-lg font-black">{card.upsellTitle}</h2>
			<p class="mt-1 text-muted">{t.lockedSub}</p>
			{#if !MOBILE_BUILD}
				<a href={resolve('/plans')} class="{secondary} mt-4 w-fit">
					{card.upsellCta}
					<ChevronLeft size={16} aria-hidden="true" />
				</a>
			{/if}
		</section>
	{:else}
		<section
			aria-labelledby="next-lesson-title"
			class="{panel} {live ? 'ring-2 ring-brand' : ''}"
			in:fly={{ y: 8, duration: 250, easing: cubicOut }}
		>
			{#if next}
				<div class="flex items-start gap-3">
					<span class="relative flex h-14 w-14 shrink-0">
						<img
							src="/home/emil.webp"
							alt=""
							width="56"
							height="56"
							class="size-full rounded-full object-cover ring-2 ring-brand/30"
						/>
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
						<p id="next-lesson-title" class="text-sm font-semibold text-muted">
							{live ? t.live : t.next}
						</p>
						<p class="text-xl font-bold lg:text-2xl">{lessonWhen(next.start, now, words)}</p>
						<p class="text-sm text-muted tabular-nums">
							{lessonTimes(next)}{#if countdown(next.start)}
								· {countdown(next.start)}{/if}
						</p>
						<p class="text-sm text-muted">{t.with}</p>
					</div>
				</div>
				<div class="mt-4 flex flex-wrap items-center gap-2">
					{#if live}
						<a href={resolve('/app/lesson')} class="{primary} flex-1 sm:flex-none">{card.join}</a>
					{:else}
						<button
							type="button"
							class={secondary}
							onclick={() =>
								downloadLessonCalendar(next!, {
									title: card.calendarTitle,
									note: card.calendarNote
								})}
							aria-label={card.calendarLabel}
						>
							<CalendarPlus size={16} aria-hidden="true" />
							{card.calendar}
						</button>
						<p class="text-sm text-muted">{t.joinHint}</p>
					{/if}
				</div>
			{:else}
				<p id="next-lesson-title" class="font-semibold text-muted">{t.empty}</p>
			{/if}
		</section>

		{#if auth.isHost && !MOBILE_BUILD}
			<a href={resolve('/lessons')} data-sveltekit-preload-data="off" class="{secondary} w-fit">
				<CalendarCog size={16} aria-hidden="true" />
				{t.manage}
			</a>
		{/if}

		<div class="grid gap-4 lg:grid-cols-[3fr_2fr]">
			<div in:fly={{ y: 8, duration: 250, delay: staggerDelay(1), easing: cubicOut }}>
				<MonthCalendar
					bind:year
					bind:month
					{today}
					{selected}
					mark={(day) => dayMark(lessonsOn(lessons, day), now)}
					onselect={(day) => (picked = day)}
				/>
			</div>

			<div class="flex flex-col gap-4">
				<section
					aria-labelledby="day-title"
					class={panel}
					in:fly={{ y: 8, duration: 250, delay: staggerDelay(2), easing: cubicOut }}
				>
					<h2 id="day-title" class="mb-2 font-bold tabular-nums" aria-live="polite">
						{selected === today ? `${card.today} · ` : ''}{dayLabel(selected)}
					</h2>
					{#each dayLessons as lesson, i (lesson.start)}
						{@const label = status(lesson)}
						<div
							class="flex min-h-11 items-center justify-between gap-2 border-t border-line/70 py-2 first-of-type:border-t-0"
							in:fly={{ y: 6, duration: 200, delay: staggerDelay(i, 0) }}
						>
							<span
								class="font-semibold tabular-nums {lesson.cancelled
									? 'text-muted line-through'
									: ''}"
							>
								{lessonTimes(lesson)}
							</span>
							{#if joinOpen(lesson, now) && !lesson.cancelled}
								<a href={resolve('/app/lesson')} class="{primary} min-h-10 px-4">{card.join}</a>
							{:else if label}
								<span class="rounded-full bg-line/70 px-2.5 py-0.5 text-xs font-bold text-muted">
									{label}
								</span>
							{/if}
						</div>
					{:else}
						<p class="text-muted">{t.dayEmpty}</p>
					{/each}
				</section>

				{#if info.recording}
					<section
						class={panel}
						in:fly={{ y: 8, duration: 250, delay: staggerDelay(3), easing: cubicOut }}
					>
						<button
							type="button"
							onclick={watch}
							disabled={opening}
							aria-busy={opening}
							class="-ms-2 flex min-h-11 items-center gap-1.5 rounded-xl px-2 font-semibold text-brand-dark transition duration-100 hover:bg-line/40 active:scale-[0.98]"
						>
							{#if opening}<Loader size="sm" inherit />{:else}<PlayCircle
									size={18}
									aria-hidden="true"
								/>{/if}
							{card.recording}
							<span class="sr-only">{card.opensTab}</span>
						</button>
						{#if recordingFailed}
							<p
								class="mt-2 rounded-xl bg-miss-soft px-3 py-2 text-sm font-semibold text-miss"
								role="alert"
							>
								{card.recordingFailed}
							</p>
						{/if}
					</section>
				{/if}
			</div>
		</div>
	{/if}
</main>
