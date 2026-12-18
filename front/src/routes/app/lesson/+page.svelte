<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { resolve } from '$app/paths';
	import AppBar from '$lib/components/AppBar.svelte';
	import Loader from '$lib/components/Loader.svelte';
	import { apiFetch } from '$lib/api';
	import { auth } from '$lib/auth.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { profile } from '$lib/profile.svelte';
	import {
		NAME_MAX,
		NAME_MIN,
		NAME_PATTERN,
		type LessonJoin,
		type LessonsInfo
	} from '$lib/liveLesson';

	// The group lesson screen: the name others will see, then the Daily call (Prebuilt)
	// embedded here. The server checks the plan and gives a short-lived pass on each join
	// (/api/lessons/join); students wait to be let in, hosts (staff, teachers) go straight in.
	// A host can close the lesson for everyone (/api/lessons/end). While in the call the screen
	// checks every 15 seconds whether a host closed it, and then leaves the call.
	// The name is remembered on this device only.

	let t = $derived(i18n.dict.lessonRoom);

	const NAME_STORE = 'lesson-name';
	const CHECK_MS = 15_000;

	let name = $state(storedName() ?? profile.name ?? '');
	let busy = $state(false);
	let failed = $state<string | null>(null);
	let joined = $state<(LessonJoin & { call: string }) | null>(null);
	let ended = $state(false);

	let confirming = $state(false);
	let endButtonEl = $state<HTMLButtonElement>();
	let ending = $state(false);
	let endFailed = $state(false);

	function storedName(): string | null {
		try {
			return localStorage.getItem(NAME_STORE);
		} catch {
			return null;
		}
	}

	async function join(event: SubmitEvent) {
		event.preventDefault();
		const value = name.trim();
		if (value.length < NAME_MIN || value.length > NAME_MAX || !NAME_PATTERN.test(value)) {
			failed = t.errors.name;
			return;
		}
		busy = true;
		failed = null;
		const response = await apiFetch('/api/lessons/join', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ name: value })
		}).catch(() => null);
		busy = false;
		if (!response?.ok) {
			const errors: Record<number, string> = {
				400: t.errors.name,
				403: t.errors.locked,
				409: t.errors.closed,
				410: t.errors.ended
			};
			failed = errors[response?.status ?? 0] ?? t.errors.failed;
			return;
		}
		try {
			localStorage.setItem(NAME_STORE, value);
		} catch {
			// not remembered, still joins
		}
		const pass = (await response.json()) as LessonJoin;
		joined = { ...pass, call: `${pass.url}?t=${encodeURIComponent(pass.token)}` };
	}

	/** Leaves the call for the ended screen. */
	function leave() {
		joined = null;
		ended = true;
	}

	/** Closed by a host (this one or another)? A failed check changes nothing. */
	async function check() {
		if (!joined) return;
		const response = await apiFetch('/api/lessons').catch(() => null);
		if (!response?.ok || !joined) return;
		const info = (await response.json()) as LessonsInfo;
		const lesson =
			info.status === 'open' ? info.lessons.find((l) => l.start === joined!.start) : null;
		if (lesson?.ended) leave();
	}

	onMount(() => {
		const timer = setInterval(check, CHECK_MS);
		return () => clearInterval(timer);
	});

	async function endForAll() {
		ending = true;
		endFailed = false;
		const response = await apiFetch('/api/lessons/end', { method: 'POST' }).catch(() => null);
		ending = false;
		// 409: already closed (another host, or the time ran out).
		if (response?.ok || response?.status === 409) leave();
		else endFailed = true;
	}

	/** Keyboard focus follows what replaced the button that had it. */
	const focusOnMount = (node: HTMLElement) => node.focus();

	function cancelEnd() {
		confirming = false;
		endFailed = false;
		// Focus returns to the close button.
		endButtonEl?.focus();
	}

	/** Esc backs out of the close confirmation. */
	function cancelOnEscape(event: KeyboardEvent) {
		if (event.key === 'Escape' && confirming && !ending) cancelEnd();
	}
</script>

<!-- The close button, its confirmation dropping down over the call (the layout stays put). -->
{#snippet endButton()}
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="relative" onkeydown={cancelOnEscape}>
		<button
			type="button"
			bind:this={endButtonEl}
			aria-expanded={confirming}
			aria-controls="end-confirm"
			onclick={() => (confirming ? cancelEnd() : (confirming = true))}
			class="min-h-11 rounded-full bg-danger px-4 text-sm font-bold text-surface transition duration-100 hover:opacity-90 active:scale-[0.97]"
		>
			{t.end}
		</button>
		{#if confirming}
			<div
				id="end-confirm"
				class="absolute end-0 top-full z-40 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl bg-surface p-4 shadow-lg ring-1 ring-line/70"
				aria-live="polite"
				in:fly={{ y: -4, duration: 150 }}
			>
				<p class="text-sm font-semibold">{t.endConfirm}</p>
				{#if endFailed}
					<p class="mt-2 text-sm font-semibold text-miss" role="alert">{t.endFailed}</p>
				{/if}
				<div class="mt-3 flex justify-end gap-2">
					<button
						type="button"
						onclick={cancelEnd}
						disabled={ending}
						class="min-h-11 rounded-full bg-line/60 px-4 text-sm font-bold transition duration-100 hover:bg-line active:scale-[0.97]"
						{@attach focusOnMount}
					>
						{t.endNo}
					</button>
					<button
						type="button"
						onclick={endForAll}
						disabled={ending}
						aria-busy={ending}
						class="flex min-h-11 items-center gap-2 rounded-full bg-danger px-4 text-sm font-bold text-surface transition duration-100 hover:opacity-90 active:scale-[0.97]"
					>
						{#if ending}<Loader size="sm" inherit />{t.ending}{:else}{t.endYes}{/if}
					</button>
				</div>
			</div>
		{/if}
	</div>
{/snippet}

{#if joined}
	<!-- Fixed to the screen: the page never scrolls, so focus inside the call (its settings)
	     can't scroll it either. -->
	<div class="fixed inset-0 z-30 flex flex-col bg-canvas">
		<AppBar title={t.title} back="/app/lessons" trailing={joined.host ? endButton : undefined} />
		<iframe
			src={joined.call}
			title={t.frameTitle}
			allow="camera; microphone; fullscreen; display-capture; autoplay"
			class="block min-h-0 w-full flex-1 border-0"
		></iframe>
	</div>
{:else if ended}
	<AppBar title={t.title} back="/app/lessons" />
	<main
		class="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 pt-16 pb-16 text-center"
		in:fly={{ y: 8, duration: 250 }}
	>
		<h2 class="text-2xl font-bold outline-none" tabindex="-1" {@attach focusOnMount}>
			{t.ended}
		</h2>
		<p class="mt-2 text-muted">{t.endedSub}</p>
		<a
			href={resolve('/app/lessons')}
			class="mt-6 flex min-h-12 items-center justify-center rounded-full bg-brand px-6 font-bold text-white transition duration-100 hover:bg-brand-hover active:scale-[0.98]"
		>
			{t.back}
		</a>
	</main>
{:else}
	<AppBar title={t.title} back="/app/lessons" />
	<main class="mx-auto w-full max-w-md flex-1 px-4 pt-8 pb-16">
		<div class="mb-6 flex items-center gap-3">
			<img
				src="/home/emil.webp"
				alt=""
				width="56"
				height="56"
				class="size-14 shrink-0 rounded-full object-cover ring-2 ring-brand/30"
			/>
			<p class="font-semibold">{t.with}</p>
		</div>
		<form class="flex flex-col gap-1.5" onsubmit={join}>
			<label for="lesson-name" class="font-semibold">{t.nameLabel}</label>
			<input
				id="lesson-name"
				type="text"
				autocomplete="given-name"
				maxlength={NAME_MAX}
				bind:value={name}
				aria-describedby="lesson-name-hint"
				aria-invalid={failed === t.errors.name}
				class="rounded-2xl border-2 border-line bg-surface px-4 py-3 focus:border-brand focus:outline-none"
			/>
			<p id="lesson-name-hint" class="text-sm text-muted">{t.nameHint}</p>
			{#if failed}
				<p
					class="mt-2 rounded-xl bg-miss-soft px-3 py-2 text-sm font-semibold text-miss"
					role="alert"
					in:fly={{ y: 6, duration: 200 }}
				>
					{failed}
				</p>
			{/if}
			<button
				type="submit"
				disabled={busy}
				aria-busy={busy}
				class="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-bold text-white transition duration-100 hover:bg-brand-hover active:scale-[0.98]"
			>
				{#if busy}<Loader size="sm" inherit />{t.joining}{:else}{t.join}{/if}
			</button>
			<p class="mt-2 text-center text-sm text-muted">
				{auth.isHost ? '' : `${t.waitingHint} `}{t.devices}
			</p>
		</form>
	</main>
{/if}
