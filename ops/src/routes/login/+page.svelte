<script lang="ts">
	import { enhance } from '$app/forms';
	import { env } from '$env/dynamic/public';

	let { form } = $props();
	let busy = $state(false);
	const siteKey = env.PUBLIC_TURNSTILE_SITE_KEY;
</script>

<svelte:head>
	{#if siteKey}
		<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
	{/if}
</svelte:head>

<main class="grid min-h-dvh place-items-center p-4">
	<form
		method="POST"
		class="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-surface p-6 shadow-sm"
		use:enhance={() => {
			busy = true;
			return async ({ update }) => {
				await update();
				busy = false;
				// A Turnstile token works once: get a new one for the next try.
				(window as unknown as { turnstile?: { reset(): void } }).turnstile?.reset();
			};
		}}
	>
		<h1 class="text-xl font-bold">פאנל צוות EngUp</h1>
		<p class="text-sm text-muted">כניסה לצוות בלבד, עם החשבון של האפליקציה.</p>
		<label class="block space-y-1">
			<span class="text-sm font-medium">אימייל</span>
			<input
				name="email"
				type="email"
				dir="ltr"
				required
				autocomplete="username"
				value={form?.email ?? ''}
				class="w-full rounded-xl border border-line bg-canvas px-3 py-2.5"
			/>
		</label>
		<label class="block space-y-1">
			<span class="text-sm font-medium">סיסמה</span>
			<input
				name="password"
				type="password"
				dir="ltr"
				required
				autocomplete="current-password"
				class="w-full rounded-xl border border-line bg-canvas px-3 py-2.5"
			/>
		</label>
		{#if siteKey}
			<div class="cf-turnstile" data-sitekey={siteKey} data-language="he"></div>
		{/if}
		{#if form?.error}
			<p role="alert" class="text-sm font-medium text-clay">
				אימייל או סיסמה שגויים, או שאין לחשבון גישה.
			</p>
		{/if}
		<button
			disabled={busy}
			class="min-h-12 w-full rounded-xl bg-brand font-semibold text-canvas disabled:opacity-60"
		>
			{busy ? 'נכנסים…' : 'כניסה'}
		</button>
	</form>
</main>
