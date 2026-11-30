<script lang="ts">
	import { fly } from 'svelte/transition';
	import AppBar from '$lib/components/AppBar.svelte';
	import Loader from '$lib/components/Loader.svelte';
	import { apiFetch } from '$lib/api';
	import { i18n } from '$lib/i18n/index.svelte';
	import { profile } from '$lib/profile.svelte';
	import { NAME_MAX, NAME_MIN, NAME_PATTERN, type LessonJoin } from '$lib/liveLesson';

	// The group lesson screen: the name the teacher will see, then the Daily call (Prebuilt)
	// embedded here. The server checks the plan and gives a short-lived token on each join
	// (/api/lessons/join). The name is remembered on this device only.

	let t = $derived(i18n.dict.lessonRoom);

	const NAME_STORE = 'lesson-name';
	let name = $state(storedName() ?? profile.name ?? '');
	let busy = $state(false);
	let failed = $state<string | null>(null);
	let call = $state<string | null>(null);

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
				409: t.errors.closed
			};
			failed = errors[response?.status ?? 0] ?? t.errors.failed;
			return;
		}
		try {
			localStorage.setItem(NAME_STORE, value);
		} catch {
			// not remembered, still joins
		}
		const { url, token } = (await response.json()) as LessonJoin;
		call = `${url}?t=${encodeURIComponent(token)}`;
	}
</script>

<svelte:head><title>{t.title}</title></svelte:head>

<AppBar title={t.title} back="/app/lessons" />

{#if call}
	<iframe
		src={call}
		title={t.frameTitle}
		allow="camera; microphone; fullscreen; display-capture; autoplay"
		class="block h-[calc(100dvh-4rem)] w-full border-0 bg-ink"
	></iframe>
{:else}
	<main class="mx-auto w-full max-w-md flex-1 px-4 pt-8 pb-16">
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
				class="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-bold text-white transition duration-100 hover:bg-brand-dark active:scale-[0.98]"
			>
				{#if busy}<Loader size="sm" inherit />{t.joining}{:else}{t.join}{/if}
			</button>
			<p class="mt-2 text-center text-sm text-muted">{t.devices}</p>
		</form>
	</main>
{/if}
