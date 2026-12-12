<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { ExternalLink } from '@lucide/svelte';
	import Toggle from '$lib/components/Toggle.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { debugStore } from '$lib/debug.svelte';
	import { staggerDelay } from '$lib/motion';

	// Staff only: settings imports this on demand, so students never download it.
	// The staff tools live on the ops panel (its own app and sign-in).
	const OPS_URL = 'https://ops.engup.co.il';
</script>

<section
	in:fly={{ y: 12, duration: 300, delay: staggerDelay(6), easing: cubicOut }}
	class="mt-6 rounded-3xl bg-surface shadow-sm ring-1 shadow-overlay/5 ring-line/70"
>
	<h2 class="px-5 pt-5 text-sm font-bold text-muted">{i18n.dict.settings.developerSection}</h2>
	<ul class="mt-2 flex flex-col divide-y divide-line/70">
		<li class="flex items-center justify-between gap-4 px-5 py-4">
			<span>
				<span class="block font-semibold">{i18n.dict.settings.debugTools}</span>
				<span class="block text-sm text-muted">{i18n.dict.settings.debugToolsDesc}</span>
			</span>
			<Toggle
				checked={debugStore.enabled}
				onchange={(value) => debugStore.setEnabled(value)}
				label={i18n.dict.settings.debugTools}
			/>
		</li>
		<li>
			<a
				href={OPS_URL}
				target="_blank"
				rel="noopener"
				class="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-brand-soft"
			>
				<span>
					<span class="block font-semibold">{i18n.dict.settings.opsPanel}</span>
					<span class="block text-sm text-muted">{i18n.dict.settings.opsPanelDesc}</span>
				</span>
				<ExternalLink size={18} class="shrink-0 text-muted" aria-hidden="true" />
			</a>
		</li>
	</ul>
</section>
