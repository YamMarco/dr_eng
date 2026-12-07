<script lang="ts">
	// A Part C clip as a file (exam editor): upload to the private bucket, its captions (.vtt,
	// optional for now: upload one or make it from the clip's audio). Detachable — part of
	// src/lib/content-edit/.
	import { isStoredClip, MAX_CLIP_BYTES } from '$lib/cobe/clips';
	import { clipLinks, makeCaptions, uploadClipFile } from './clipUpload';

	let {
		src,
		captions,
		onSrc,
		onCaptions
	}: {
		src?: string;
		captions?: string;
		onSrc: (path: string | undefined) => void;
		onCaptions: (path: string | undefined) => void;
	} = $props();

	let busy = $state<'' | 'video' | 'captions' | 'make'>('');
	let progress = $state(0);
	let message = $state('');

	async function work(kind: typeof busy, job: () => Promise<void>) {
		busy = kind;
		progress = 0;
		message = '';
		try {
			await job();
		} catch (e) {
			message = e instanceof Error ? e.message : String(e);
		} finally {
			busy = '';
		}
	}

	function pickVideo(e: Event & { currentTarget: HTMLInputElement }) {
		const file = e.currentTarget.files?.[0];
		e.currentTarget.value = '';
		if (!file) return;
		if (file.size > MAX_CLIP_BYTES) {
			message = `הקובץ ${Math.round(file.size / 1024 / 1024)}MB, המקסימום 50MB`;
			return;
		}
		void work('video', async () => {
			onSrc(await uploadClipFile(file, 'video', (f) => (progress = f)));
			// New clip: the old captions belong to the old one.
			onCaptions(undefined);
		});
	}

	function pickCaptions(e: Event & { currentTarget: HTMLInputElement }) {
		const file = e.currentTarget.files?.[0];
		e.currentTarget.value = '';
		if (!file) return;
		void work('captions', async () =>
			onCaptions(await uploadClipFile(new Blob([file], { type: 'text/vtt' }), 'captions'))
		);
	}

	function make() {
		if (!src) return;
		void work('make', async () => onCaptions(await makeCaptions(src)));
	}

	async function watch(path: string) {
		const tab = window.open('', '_blank');
		try {
			const url = (await clipLinks([path]))[path];
			if (tab && url) tab.location.href = url;
			else tab?.close();
		} catch (e) {
			tab?.close();
			message = e instanceof Error ? e.message : String(e);
		}
	}

	const btn =
		'rounded-lg border border-line px-2.5 py-1 text-xs font-bold hover:bg-line/60 disabled:opacity-40';
</script>

<div class="flex flex-col gap-2 rounded-xl border-2 border-line bg-surface p-3 text-sm">
	<p class="text-xs font-bold text-muted">קובץ הקליפ (mp4 / webm, עד 50MB)</p>
	{#if isStoredClip(src)}
		<div class="flex flex-wrap items-center gap-2">
			<span class="text-xs text-emerald-700">✓ הועלה</span>
			<button type="button" class={btn} onclick={() => watch(src)}>▶ צפייה</button>
			<label class="{btn} cursor-pointer">
				החלפה
				<input
					type="file"
					accept="video/mp4,video/webm"
					class="sr-only"
					disabled={!!busy}
					onchange={pickVideo}
				/>
			</label>
			<button
				type="button"
				class="{btn} text-danger"
				disabled={!!busy}
				onclick={() => {
					onSrc(undefined);
					onCaptions(undefined);
				}}>הסרה</button
			>
		</div>
	{:else}
		<label class="{btn} cursor-pointer self-start">
			⬆ העלאת קובץ וידאו
			<input
				type="file"
				accept="video/mp4,video/webm"
				class="sr-only"
				disabled={!!busy}
				onchange={pickVideo}
			/>
		</label>
	{/if}
	{#if busy === 'video'}
		<progress class="w-full" value={progress} max="1" aria-label="התקדמות ההעלאה"></progress>
	{/if}

	<p class="mt-1 text-xs font-bold text-muted">כתוביות באנגלית (‎.vtt, לא חובה כרגע)</p>
	<div class="flex flex-wrap items-center gap-2">
		{#if isStoredClip(captions)}
			<span class="text-xs text-emerald-700">✓ יש כתוביות</span>
			<button type="button" class={btn} onclick={() => watch(captions)}>צפייה</button>
			<button
				type="button"
				class="{btn} text-danger"
				disabled={!!busy}
				onclick={() => onCaptions(undefined)}>הסרה</button
			>
		{/if}
		<label class="{btn} cursor-pointer">
			⬆ {captions ? 'החלפה בקובץ' : 'העלאת קובץ ‎.vtt'}
			<input
				type="file"
				accept=".vtt,text/vtt"
				class="sr-only"
				disabled={!!busy}
				onchange={pickCaptions}
			/>
		</label>
		<button type="button" class={btn} disabled={!!busy || !isStoredClip(src)} onclick={make}>
			✨ יצירה מהשמע (כסנט לקליפ)
		</button>
	</div>
	{#if busy === 'make'}
		<p class="text-xs text-muted" role="status">יוצר כתוביות… (עד דקה או שתיים)</p>
	{:else if busy === 'captions'}
		<p class="text-xs text-muted" role="status">מעלה…</p>
	{/if}
	{#if message}
		<p class="text-xs font-bold text-rose-600" role="alert">{message}</p>
	{/if}
</div>
