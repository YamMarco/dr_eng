<script lang="ts">
	// Before a COBE exam starts: a 3-second test recording, played back. `ok` turns true once the
	// microphone gave audio, so the exam's clock never starts on a blocked microphone.
	import { onDestroy } from 'svelte';
	import { fly } from 'svelte/transition';
	import { Mic } from '@lucide/svelte';
	import { Recorder } from '$lib/recorder.svelte';
	import { i18n } from '$lib/i18n/index.svelte';

	let { ok = $bindable(false) }: { ok?: boolean } = $props();

	const t = $derived(i18n.dict.cobeExam);
	const recorder = new Recorder({ maxSeconds: 3, onLimit: done });
	onDestroy(() => recorder.destroy());
	let audio = $state<HTMLAudioElement>();

	function done() {
		ok = !!recorder.blob?.size;
		if (ok) queueMicrotask(() => audio?.play().catch(() => {}));
	}

	function test() {
		ok = false;
		void recorder.start();
	}
</script>

<section class="rounded-2xl bg-accent-soft p-4">
	<h3 class="text-sm font-bold">{t.micTitle}</h3>
	<p class="mt-1 text-sm leading-relaxed text-ink/80">{t.micNote}</p>
	<div class="mt-3 flex flex-wrap items-center gap-3">
		<button
			type="button"
			onclick={test}
			disabled={recorder.state === 'starting' || recorder.state === 'recording'}
			class="flex min-h-11 items-center gap-2 rounded-full bg-surface px-4 text-sm font-bold text-brand-dark ring-2 ring-brand/40 transition active:scale-95 disabled:opacity-70"
		>
			<Mic size={18} aria-hidden="true" />
			{recorder.state === 'recording' ? t.micRecording : ok ? t.micAgain : t.micStart}
		</button>
		{#if recorder.audioUrl}
			<audio bind:this={audio} controls src={recorder.audioUrl} class="h-10 min-w-0 flex-1"></audio>
		{/if}
	</div>
	<p aria-live="polite" class="mt-2 min-h-5 text-sm font-semibold">
		{#if ok}
			<span class="text-brand-dark" in:fly={{ y: 4, duration: 200 }}>{t.micOk}</span>
		{:else if !recorder.micAvailable}
			<span class="text-miss">{t.micBlocked}</span>
		{/if}
	</p>
</section>
