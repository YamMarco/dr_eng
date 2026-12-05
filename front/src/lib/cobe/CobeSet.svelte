<script lang="ts">
	// One COBE set: its two questions, the record button and every recording so far, each playable.
	// A take auto-stops at MAX_TAKE_SECONDS. Recording again never deletes: the student picks one
	// at submit.
	import { onDestroy } from 'svelte';
	import { fly } from 'svelte/transition';
	import { Mic, Square } from '@lucide/svelte';
	import Md from '$lib/components/Md.svelte';
	import SpeakButtons from '$lib/lesson-screens/SpeakButtons.svelte';
	import { Recorder } from '$lib/recorder.svelte';
	import { cobeRubric } from '$lib/content/rubrics';
	import { i18n } from '$lib/i18n/index.svelte';
	import { MAX_TAKE_SECONDS } from './exam';
	import type { RunTake } from './run.svelte';
	import type { CobeSet } from './types';

	let {
		set,
		takes = [],
		saving = false,
		onTake
	}: {
		set: CobeSet;
		takes?: RunTake[];
		/** An upload of this set is running. */
		saving?: boolean;
		onTake: (blob: Blob, seconds: number) => void;
	} = $props();

	const t = $derived(i18n.dict.cobeExam);
	const minSeconds = cobeRubric.deductions.minSeconds;
	// Part B has a one-minute minimum (rubric deduction table); elsewhere the 20-second rule.
	const markSeconds = $derived(set.part === 'B' ? 60 : minSeconds);
	let autoStopped = $state(false);
	const recorder = new Recorder({
		maxSeconds: MAX_TAKE_SECONDS,
		onLimit: () => {
			autoStopped = true;
			finish();
		}
	});
	onDestroy(() => recorder.destroy());

	// The bar runs during a take; between takes it's empty (the take is in the list below).
	const live = $derived(recorder.state === 'recording' ? recorder.elapsedMs : 0);
	const seconds = $derived(Math.floor(live / 1000));
	const share = $derived(Math.min(live / (MAX_TAKE_SECONDS * 1000), 1));
	const clock = (s: number) => {
		const r = Math.round(s);
		return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
	};

	function finish() {
		if (recorder.blob) onTake(recorder.blob, recorder.elapsedMs / 1000);
	}

	/** Time's up: a take in progress is stopped and kept. */
	export async function flush() {
		if (recorder.state !== 'recording') return;
		await recorder.stop();
		finish();
	}

	async function toggle() {
		if (recorder.state === 'recording') {
			await recorder.stop();
			finish();
		} else if (recorder.state === 'idle' || recorder.state === 'done') {
			autoStopped = false;
			await recorder.start();
		}
	}
</script>

<div class="flex items-start gap-3 rounded-2xl bg-accent-soft p-3">
	<div class="min-w-0 flex-1 text-lg leading-relaxed font-semibold" dir="ltr">
		<Md block text={set.prompt} />
	</div>
	<SpeakButtons text={set.prompt} disabled={recorder.state === 'recording'} />
</div>

<div class="mt-5 flex flex-col items-center gap-3">
	<button
		type="button"
		onclick={toggle}
		disabled={recorder.state === 'starting'}
		aria-label={recorder.state === 'recording' ? t.stop : t.record}
		aria-pressed={recorder.state === 'recording'}
		class="relative flex h-16 w-16 items-center justify-center rounded-full transition duration-200 active:scale-95 {recorder.state ===
		'recording'
			? 'bg-brand text-white'
			: 'bg-surface text-ink/60 ring-2 ring-line hover:text-brand hover:ring-brand'}"
	>
		{#if recorder.state === 'recording'}
			<span class="absolute inset-0 rounded-full bg-brand/40 motion-safe:animate-ping"></span>
			<Square size={24} aria-hidden="true" class="relative" fill="currentColor" />
		{:else}
			<Mic size={28} aria-hidden="true" class="relative" />
		{/if}
	</button>
	<p class="text-sm font-bold">{recorder.state === 'recording' ? t.stop : t.record}</p>

	<div class="w-full max-w-sm">
		<div class="relative h-3 overflow-hidden rounded-full bg-line/60">
			<div
				class="h-full rounded-full transition-[width] duration-200 ease-linear {seconds >=
				markSeconds
					? 'bg-brand'
					: 'bg-brand/50'}"
				style="width: {share * 100}%"
			></div>
			<span
				class="absolute inset-y-0 w-0.5 bg-ink/30"
				style="inset-inline-start: {(markSeconds / MAX_TAKE_SECONDS) * 100}%"
				aria-hidden="true"
			></span>
		</div>
		<div class="mt-1 flex justify-between text-xs font-semibold text-ink/70 tabular">
			<span dir="ltr">{clock(seconds)}</span>
			<span>{t.minMark(clock(markSeconds))}</span>
			<span dir="ltr">{clock(MAX_TAKE_SECONDS)}</span>
		</div>
	</div>

	<div aria-live="polite" class="min-h-5 text-center text-sm font-semibold">
		{#if recorder.state === 'recording'}
			<span class="text-brand-dark">{recorder.micAvailable ? t.recording : t.noMic}</span>
		{:else if autoStopped}
			<span class="text-ink/70">{t.autoStopped}</span>
		{:else if !recorder.micAvailable}
			<span class="text-miss">{t.noMic}</span>
		{:else}
			<span class="font-normal text-muted">{t.maxNote(clock(MAX_TAKE_SECONDS))}</span>
		{/if}
	</div>
</div>

{#if takes.length}
	<section class="mt-4" in:fly={{ y: 8, duration: 200 }}>
		<div class="mb-2 flex items-center justify-between gap-2">
			<h3 class="text-sm font-bold">{t.takesTitle}</h3>
			{#if saving}<span class="text-xs text-muted" role="status">{t.saving}</span>{/if}
		</div>
		<ol class="flex flex-col gap-2">
			{#each takes as take, i (take.id)}
				<li class="rounded-2xl bg-surface p-3 ring-1 ring-line/70" in:fly={{ y: 6, duration: 200 }}>
					<div class="mb-1.5 flex items-center justify-between gap-2 text-sm">
						<span class="font-semibold">{take.local ? t.take(i + 1) : t.cloudTake}</span>
						<span class="flex items-center gap-2">
							{#if take.seconds < minSeconds}
								<span class="rounded-full bg-miss-soft px-2 py-0.5 text-xs font-semibold text-miss"
									>{t.tooShortTag}</span
								>
							{/if}
							<span class="font-semibold text-ink/70 tabular" dir="ltr">{clock(take.seconds)}</span>
						</span>
					</div>
					{#if take.url}<audio controls preload="none" src={take.url} class="w-full"></audio>{/if}
				</li>
			{/each}
		</ol>
	</section>
{/if}
