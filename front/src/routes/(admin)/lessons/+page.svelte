<script lang="ts">
	import { onMount } from 'svelte';
	import { LoaderCircle } from '@lucide/svelte';
	import AppBar from '$lib/components/AppBar.svelte';
	import { apiFetch } from '$lib/api';
	import {
		israelDateTime,
		lessonWhen,
		parseDateTime,
		MINUTES_MAX,
		MINUTES_MIN,
		SERIES_MAX,
		type ScheduledLesson
	} from '$lib/liveLesson';

	// Staff schedule of the group lessons, in the lessons table (/api/lessons/schedule).
	// Add a weekly series, then move, cancel or delete single lessons. Times are Israel time,
	// typed as d/m/yyyy and 24h (text fields: a date picker follows the browser's locale).
	// Students see the next lesson on home and join it from 10 minutes before.

	let lessons = $state<ScheduledLesson[]>([]);
	let loading = $state(true);
	let failed = $state<string | null>(null);
	let now = $state(Date.now());

	let series = $state({ date: '', time: '', minutes: 60, weeks: 12 });
	let adding = $state(false);

	let editing = $state<string | null>(null);
	let draft = $state({ date: '', time: '', minutes: 60 });
	let deleting = $state<string | null>(null);

	const words = { today: 'היום', tomorrow: 'מחר' };
	const endOf = (lesson: ScheduledLesson) =>
		new Date(lesson.start).getTime() + lesson.minutes * 60_000;
	let ahead = $derived(lessons.filter((l) => endOf(l) >= now));
	let past = $derived(lessons.filter((l) => endOf(l) < now).reverse());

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
		const start = parseDateTime(series.date, series.time);
		if (!start) {
			failed = badDate;
			return;
		}
		adding = true;
		if (await send('', 'POST', { start, minutes: series.minutes, weeks: series.weeks })) {
			series.date = series.time = '';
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
</script>

<svelte:head><title>לוח שיעורים</title></svelte:head>

<AppBar title="לוח שיעורים" back="/app/settings" />

{#snippet dateInput(target: { date: string; time: string }, key: 'date' | 'time')}
	<input
		type="text"
		inputmode="numeric"
		required
		dir="ltr"
		placeholder={key === 'date' ? '12/11/2026' : '18:00'}
		maxlength={key === 'date' ? 10 : 5}
		bind:value={target[key]}
		class="{field} {key === 'date' ? 'w-32' : 'w-20'} text-end tabular-nums"
	/>
{/snippet}

<main class="mx-auto w-full max-w-3xl flex-1 px-4 pt-6 pb-28">
	<form
		onsubmit={addSeries}
		class="mb-8 rounded-3xl bg-surface p-5 shadow-md ring-1 shadow-overlay/5 ring-line/70"
	>
		<h2 class="mb-3 text-lg font-bold">סדרה שבועית חדשה</h2>
		<div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
			<label class="flex flex-col gap-1 text-sm font-semibold">
				שיעור ראשון
				{@render dateInput(series, 'date')}
			</label>
			<label class="flex flex-col gap-1 text-sm font-semibold">
				שעה (שעון ישראל)
				{@render dateInput(series, 'time')}
			</label>
			<label class="flex flex-col gap-1 text-sm font-semibold">
				דקות
				<input
					type="number"
					required
					min={MINUTES_MIN}
					max={MINUTES_MAX}
					bind:value={series.minutes}
					class="{field} tabular-nums"
				/>
			</label>
			<label class="flex flex-col gap-1 text-sm font-semibold">
				שבועות
				<input
					type="number"
					required
					min="1"
					max={SERIES_MAX}
					bind:value={series.weeks}
					class="{field} tabular-nums"
				/>
			</label>
		</div>
		<button
			type="submit"
			disabled={adding}
			aria-busy={adding}
			class="mt-4 flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 font-bold text-white transition duration-100 hover:bg-brand-dark active:scale-[0.97]"
		>
			{#if adding}<LoaderCircle
					size={16}
					class="motion-safe:animate-spin"
					aria-hidden="true"
				/>{/if}
			הוספה
		</button>
	</form>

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
		{#snippet list(items: ScheduledLesson[], empty: string)}
			<ul
				class="flex flex-col divide-y divide-line/70 rounded-3xl bg-surface shadow-md ring-1 shadow-overlay/5 ring-line/70"
			>
				{#each items as lesson (lesson.id)}
					<li class="px-5 py-3">
						{#if editing === lesson.id}
							<form
								onsubmit={(event) => saveEdit(event, lesson.id)}
								class="flex flex-wrap items-end gap-2"
							>
								<label class="flex flex-col gap-1 text-sm font-semibold">
									תאריך
									{@render dateInput(draft, 'date')}
								</label>
								<label class="flex flex-col gap-1 text-sm font-semibold">
									שעה
									{@render dateInput(draft, 'time')}
								</label>
								<label class="flex flex-col gap-1 text-sm font-semibold">
									דקות
									<input
										type="number"
										required
										min={MINUTES_MIN}
										max={MINUTES_MAX}
										bind:value={draft.minutes}
										class="{field} w-24 tabular-nums"
									/>
								</label>
								<button type="submit" class="{small} bg-brand text-white hover:bg-brand-dark">
									שמירה
								</button>
								<button type="button" class="{small} text-muted" onclick={() => (editing = null)}>
									ביטול
								</button>
							</form>
						{:else}
							<div class="flex flex-wrap items-center justify-between gap-2">
								<span class="min-w-0" class:text-muted={lesson.cancelled}>
									<span class="font-semibold" class:line-through={lesson.cancelled}>
										{lessonWhen(lesson.start, now, words)}
									</span>
									<span class="text-sm text-muted tabular-nums">· {lesson.minutes} דק׳</span>
									{#if lesson.cancelled}
										<span class="ms-1 rounded-full bg-line px-2 py-0.5 text-xs font-bold">בוטל</span
										>
									{/if}
								</span>
								<span class="flex flex-wrap items-center">
									<button type="button" class={small} onclick={() => edit(lesson)}>עריכה</button>
									<button
										type="button"
										class={small}
										onclick={() => setCancelled(lesson, !lesson.cancelled)}
									>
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
										<button
											type="button"
											class="{small} text-danger"
											onclick={() => (deleting = lesson.id)}
										>
											מחיקה
										</button>
									{/if}
								</span>
							</div>
						{/if}
					</li>
				{:else}
					<li class="px-5 py-4 text-muted">{empty}</li>
				{/each}
			</ul>
		{/snippet}

		<h2 class="mb-3 text-lg font-bold">שיעורים קרובים</h2>
		{@render list(ahead, 'אין שיעורים קרובים. הוסיפו סדרה למעלה.')}

		{#if past.length}
			<h2 class="mt-10 mb-3 text-lg font-bold">שבועיים אחרונים</h2>
			{@render list(past, '')}
		{/if}

		<p class="mt-6 text-sm text-muted">
			ביטול: השיעור לא מתקיים ונשאר ברשימה. מחיקה: לשיעור שנוסף בטעות.
		</p>
	{/if}
</main>
