<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { LoaderCircle } from '@lucide/svelte';
	import AppBar from '$lib/components/AppBar.svelte';
	import MonthCalendar from '$lib/components/MonthCalendar.svelte';
	import { apiFetch } from '$lib/api';
	import {
		dayKey,
		dayLabel,
		dayMark,
		israelDateTime,
		lessonOver,
		lessonsOn,
		lessonTimes,
		lessonWhen,
		parseDateTime,
		MINUTES_MAX,
		MINUTES_MIN,
		SERIES_MAX,
		type ScheduledLesson
	} from '$lib/liveLesson';

	// Staff schedule of the group lessons, in the lessons table (/api/lessons/schedule).
	// Pick a day on the calendar to add a lesson or a weekly series from it, or to move,
	// cancel or delete its lessons; the coming lessons are listed below. Israel time, d/m/yyyy
	// and 24h (text fields: a date picker follows the browser's locale).

	let lessons = $state<ScheduledLesson[]>([]);
	let loading = $state(true);
	let failed = $state<string | null>(null);
	let now = $state(Date.now());

	let today = $derived(dayKey(now));
	const startDay = dayKey(Date.now());
	let selected = $state(startDay);
	let year = $state(Number(startDay.slice(0, 4)));
	let month = $state(Number(startDay.slice(5, 7)));
	let dayLessons = $derived(lessonsOn(lessons, selected));

	let series = $state({ time: '', minutes: 60, weeks: 1 });
	let adding = $state(false);

	let editing = $state<string | null>(null);
	let draft = $state({ date: '', time: '', minutes: 60 });
	let deleting = $state<string | null>(null);

	const words = { today: 'היום', tomorrow: 'מחר' };
	let ahead = $derived(lessons.filter((l) => !lessonOver(l, now)));

	async function load() {
		const res = await apiFetch('/api/lessons/schedule').catch(() => null);
		if (res?.ok) lessons = await res.json();
		else failed = 'הטעינה נכשלה.';
		loading = false;
		now = Date.now();
	}

	onMount(load);

	async function send(path: string, method: string, body?: object): Promise<boolean> {
		failed = null;
		const res = await apiFetch(`/api/lessons/schedule${path}`, {
			method,
			headers: body ? { 'Content-Type': 'application/json' } : undefined,
			body: body ? JSON.stringify(body) : undefined
		}).catch(() => null);
		if (!res?.ok) failed = 'השמירה נכשלה. נסו שוב.';
		return !!res?.ok;
	}

	const badDate = 'תאריך או שעה לא תקינים. כותבים כך: 12/11/2026 ו-18:00.';

	async function addSeries(event: SubmitEvent) {
		event.preventDefault();
		const start = parseDateTime(dayLabel(selected), series.time);
		if (!start) {
			failed = badDate;
			return;
		}
		adding = true;
		if (await send('', 'POST', { start, minutes: series.minutes, weeks: series.weeks })) {
			series.time = '';
			series.weeks = 1;
			await load();
		}
		adding = false;
	}

	function edit(lesson: ScheduledLesson) {
		editing = lesson.id;
		deleting = null;
		draft = { ...israelDateTime(new Date(lesson.start).getTime()), minutes: lesson.minutes };
	}

	async function saveEdit(event: SubmitEvent, id: string) {
		event.preventDefault();
		const start = parseDateTime(draft.date, draft.time);
		if (!start) {
			failed = badDate;
			return;
		}
		if (await send(`/${id}`, 'PATCH', { start, minutes: draft.minutes })) {
			editing = null;
			await load();
		}
	}

	async function setCancelled(lesson: ScheduledLesson, cancelled: boolean) {
		if (await send(`/${lesson.id}`, 'PATCH', { cancelled })) await load();
	}

	async function remove(id: string) {
		deleting = null;
		if (await send(`/${id}`, 'DELETE')) await load();
	}

	const field =
		'rounded-2xl border-2 border-line bg-canvas px-3 py-2 focus:border-brand focus:outline-none';
	const small =
		'min-h-11 rounded-full px-3 text-sm font-bold transition duration-100 hover:bg-line/60 active:scale-[0.97]';
	const panel = 'rounded-3xl bg-surface p-4 shadow-md ring-1 shadow-overlay/5 ring-line/70 lg:p-5';
</script>

{#snippet textInput(
	target: Record<string, string | number>,
	key: string,
	placeholder: string,
	width: string
)}
	<input
		type="text"
		inputmode="numeric"
		required
		dir="ltr"
		{placeholder}
		maxlength={placeholder.length}
		bind:value={target[key]}
		class="{field} {width} text-end tabular-nums"
	/>
{/snippet}

<!-- Digits only, the colon comes by itself: 1945 -> 19:45; 945 -> 9:45 on leaving the field. -->
{#snippet timeInput(target: { time: string })}
	<input
		type="text"
		inputmode="numeric"
		required
		dir="ltr"
		placeholder="18:00"
		maxlength={5}
		value={target.time}
		oninput={(event) => {
			const digits = event.currentTarget.value.replace(/\D/g, '').slice(0, 4);
			target.time = digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits;
			event.currentTarget.value = target.time;
		}}
		onblur={(event) => {
			const digits = target.time.replace(/\D/g, '');
			if (digits.length === 3) target.time = `${digits[0]}:${digits.slice(1)}`;
			event.currentTarget.value = target.time;
		}}
		class="{field} w-20 text-end tabular-nums"
	/>
{/snippet}

{#snippet minutesInput(target: { minutes: number })}
	<input
		type="number"
		required
		min={MINUTES_MIN}
		max={MINUTES_MAX}
		bind:value={target.minutes}
		class="{field} w-20 tabular-nums"
	/>
{/snippet}

{#snippet row(lesson: ScheduledLesson, label: string)}
	{#if editing === lesson.id}
		<form onsubmit={(event) => saveEdit(event, lesson.id)} class="flex flex-wrap items-end gap-2">
			<label class="flex flex-col gap-1 text-sm font-semibold">
				תאריך
				{@render textInput(draft, 'date', '12/11/2026', 'w-32')}
			</label>
			<label class="flex flex-col gap-1 text-sm font-semibold">
				שעה
				{@render timeInput(draft)}
			</label>
			<label class="flex flex-col gap-1 text-sm font-semibold">
				דקות
				{@render minutesInput(draft)}
			</label>
			<button type="submit" class="{small} bg-brand text-white hover:bg-brand-dark">שמירה</button>
			<button type="button" class="{small} text-muted" onclick={() => (editing = null)}>
				ביטול
			</button>
		</form>
	{:else}
		<div class="flex flex-wrap items-center justify-between gap-x-2">
			<span class="min-w-0" class:text-muted={lesson.cancelled}>
				<span class="font-semibold tabular-nums" class:line-through={lesson.cancelled}>
					{label}
				</span>
				<span class="text-sm text-muted tabular-nums">· {lesson.minutes} דק׳</span>
				{#if lesson.cancelled}
					<span class="ms-1 rounded-full bg-line px-2 py-0.5 text-xs font-bold">בוטל</span>
				{:else if lesson.ended}
					<span class="ms-1 rounded-full bg-line px-2 py-0.5 text-xs font-bold">הסתיים</span>
				{/if}
			</span>
			<span class="flex flex-wrap items-center">
				<button type="button" class={small} onclick={() => edit(lesson)}>עריכה</button>
				<button type="button" class={small} onclick={() => setCancelled(lesson, !lesson.cancelled)}>
					{lesson.cancelled ? 'החזרה' : 'ביטול השיעור'}
				</button>
				{#if deleting === lesson.id}
					<button
						type="button"
						class="{small} bg-danger-soft text-danger"
						onclick={() => remove(lesson.id)}
					>
						למחוק?
					</button>
				{:else}
					<button type="button" class="{small} text-danger" onclick={() => (deleting = lesson.id)}>
						מחיקה
					</button>
				{/if}
			</span>
		</div>
	{/if}
{/snippet}

<svelte:head><title>לוח שיעורים</title></svelte:head>

<AppBar title="לוח שיעורים" back="/app/settings" />

<main class="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-28">
	{#if failed}
		<p
			role="alert"
			class="mb-4 rounded-xl bg-danger-soft px-4 py-3 text-sm font-semibold text-danger"
		>
			{failed}
		</p>
	{/if}

	{#if loading}
		<p role="status" class="flex items-center justify-center gap-2 py-16 font-semibold text-muted">
			<LoaderCircle size={18} class="motion-safe:animate-spin" aria-hidden="true" />
			טוען...
		</p>
	{:else}
		<div class="grid gap-4 lg:grid-cols-[3fr_2fr]">
			<MonthCalendar
				bind:year
				bind:month
				{today}
				{selected}
				mark={(day) => dayMark(lessonsOn(lessons, day), now)}
				onselect={(day) => {
					selected = day;
					editing = deleting = null;
				}}
			/>

			<section aria-labelledby="day-title" class={panel}>
				<h2 id="day-title" class="mb-2 text-lg font-bold tabular-nums" aria-live="polite">
					{selected === today ? 'היום · ' : ''}{dayLabel(selected)}
				</h2>
				{#each dayLessons as lesson (lesson.id)}
					<div class="border-b border-line/70 py-2" in:fly={{ y: 6, duration: 200 }}>
						{@render row(lesson, lessonTimes(lesson))}
					</div>
				{:else}
					<p class="text-muted">אין שיעור ביום הזה.</p>
				{/each}

				<form onsubmit={addSeries} class="mt-4 flex flex-col gap-3">
					<h3 class="font-bold">הוספת שיעור ביום הזה</h3>
					<div class="flex flex-wrap items-end gap-2">
						<label class="flex flex-col gap-1 text-sm font-semibold">
							שעה
							{@render timeInput(series)}
						</label>
						<label class="flex flex-col gap-1 text-sm font-semibold">
							דקות
							{@render minutesInput(series)}
						</label>
						<label class="flex flex-col gap-1 text-sm font-semibold">
							שבועות
							<input
								type="number"
								required
								min="1"
								max={SERIES_MAX}
								bind:value={series.weeks}
								aria-describedby="weeks-hint"
								class="{field} w-20 tabular-nums"
							/>
						</label>
						<button
							type="submit"
							disabled={adding}
							aria-busy={adding}
							class="flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 font-bold text-white transition duration-100 hover:bg-brand-dark active:scale-[0.97]"
						>
							{#if adding}<LoaderCircle
									size={16}
									class="motion-safe:animate-spin"
									aria-hidden="true"
								/>{/if}
							הוספה
						</button>
					</div>
					<p id="weeks-hint" class="text-sm text-muted">
						1 = שיעור אחד. יותר = אותו יום ושעה בכל שבוע (שעון ישראל).
					</p>
				</form>
			</section>
		</div>

		<h2 class="mt-10 mb-3 text-lg font-bold">שיעורים קרובים</h2>
		<ul
			class="flex flex-col divide-y divide-line/70 rounded-3xl bg-surface shadow-md ring-1 shadow-overlay/5 ring-line/70"
		>
			{#each ahead as lesson (lesson.id)}
				<li class="px-5 py-2">
					{@render row(lesson, lessonWhen(lesson.start, now, words))}
				</li>
			{:else}
				<li class="px-5 py-4 text-muted">אין שיעורים קרובים. בחרו יום בלוח והוסיפו שיעור.</li>
			{/each}
		</ul>

		<p class="mt-6 text-sm text-muted">
			ביטול: השיעור לא מתקיים ונשאר בלוח, מסומן. מחיקה: לשיעור שנוסף בטעות.
		</p>
	{/if}
</main>
