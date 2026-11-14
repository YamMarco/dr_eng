<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { reducedMotion } from '$lib/motion';
	import { dayLabel, monthGrid, type DayMark } from '$lib/liveLesson';

	// A month of days, Sunday first, for the lessons screens: a dot under a day with a lesson
	// (muted once over, hollow and struck through when only cancelled ones). Every day says
	// what it holds in words too (aria-label), never by color alone.

	type Props = {
		/** The shown month; `month` is 1-12. */
		year: number;
		month: number;
		/** Day keys (2026-11-12). */
		today: string;
		selected: string | null;
		mark: (day: string) => DayMark;
		onselect: (day: string) => void;
	};

	let {
		year = $bindable(),
		month = $bindable(),
		today,
		selected,
		mark,
		onselect
	}: Props = $props();

	let t = $derived(i18n.dict.monthCalendar);
	let weekDays = $derived(i18n.dict.streak.weekDays);
	let grid = $derived(monthGrid(year, month));
	let title = $derived(
		new Intl.DateTimeFormat('he-IL', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
			Date.UTC(year, month - 1, 1)
		)
	);

	/** +1 = later month (slides in from the start edge, RTL), -1 = earlier. */
	let direction = $state(1);

	function shift(by: number) {
		direction = by;
		const index = year * 12 + (month - 1) + by;
		year = Math.floor(index / 12);
		month = (index % 12) + 1;
	}

	function label(day: string): string {
		const kind = mark(day);
		const parts = [dayLabel(day)];
		if (day === today) parts.unshift(t.today);
		if (kind) parts.push(t.marks[kind]);
		return parts.join(', ');
	}

	const dot: Record<Exclude<DayMark, null>, string> = {
		lesson: 'bg-brand',
		past: 'bg-muted/60',
		cancelled: 'border border-muted bg-transparent'
	};
</script>

<div class="rounded-3xl bg-surface p-3 shadow-md ring-1 shadow-overlay/5 ring-line/70 lg:p-5">
	<div class="mb-2 flex items-center justify-between gap-2">
		<button
			type="button"
			onclick={() => shift(-1)}
			aria-label={t.prev}
			class="flex h-11 w-11 items-center justify-center rounded-full transition duration-100 hover:bg-line/60 active:scale-95"
		>
			<ChevronRight size={20} aria-hidden="true" />
		</button>
		<h2 class="font-bold lg:text-lg" aria-live="polite">{title}</h2>
		<button
			type="button"
			onclick={() => shift(1)}
			aria-label={t.next}
			class="flex h-11 w-11 items-center justify-center rounded-full transition duration-100 hover:bg-line/60 active:scale-95"
		>
			<ChevronLeft size={20} aria-hidden="true" />
		</button>
	</div>

	<div class="grid grid-cols-7 text-center text-xs font-semibold text-muted" aria-hidden="true">
		{#each weekDays as day (day)}
			<span class="py-1">{day}</span>
		{/each}
	</div>

	<div class="overflow-hidden">
		{#key `${year}-${month}`}
			<div
				class="grid grid-cols-7 gap-y-1"
				role="group"
				aria-label={title}
				in:fly={{ x: reducedMotion ? 0 : -24 * direction, duration: 220, easing: cubicOut }}
			>
				{#each grid as day, i (day ?? `blank-${i}`)}
					{#if day}
						{@const kind = mark(day)}
						{@const chosen = day === selected}
						<button
							type="button"
							onclick={() => onselect(day)}
							aria-pressed={chosen}
							aria-label={label(day)}
							class="mx-auto flex h-11 w-11 flex-col items-center justify-center gap-0.5 rounded-full text-sm tabular-nums transition duration-100 active:scale-90 {chosen
								? 'bg-brand font-bold text-white'
								: day === today
									? 'font-bold text-brand-dark ring-2 ring-brand/40 hover:bg-brand-soft'
									: 'hover:bg-line/60'}"
						>
							<span class:line-through={kind === 'cancelled'}>{Number(day.slice(8))}</span>
							<span
								class="h-1.5 w-1.5 rounded-full {kind
									? chosen
										? 'bg-white'
										: dot[kind]
									: 'bg-transparent'}"
								aria-hidden="true"
							></span>
						</button>
					{:else}
						<span aria-hidden="true"></span>
					{/if}
				{/each}
			</div>
		{/key}
	</div>
</div>
