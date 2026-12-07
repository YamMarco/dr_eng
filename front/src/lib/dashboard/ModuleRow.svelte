<script lang="ts">
	import { ChevronLeft } from '@lucide/svelte';
	import { moduleName, type CurriculumModule } from '$lib/curriculum';
	import { i18n } from '$lib/i18n/index.svelte';
	import type { ExamStats } from '$lib/quiz/stats';
	import type { HomeMeters, ModuleHook, Progress } from './data';
	import ExamNugget from './ExamNugget.svelte';
	import ProgressValue from './ProgressValue.svelte';

	// One Bagrut module on home, as concise as it gets: its exam nugget, a single
	// hook line - the reason to open the module page - and the same two bars for
	// every module: vocabulary, then the other lessons.
	type Props = {
		mod: CurriculumModule;
		exams: ExamStats;
		meters: HomeMeters;
		hook: ModuleHook;
		href: string;
		/** Nothing to study yet - shown muted, not a link. */
		comingSoon?: boolean;
	};

	let { mod, exams, meters, hook, href, comingSoon = false }: Props = $props();

	let t = $derived(i18n.dict.home);
	const ratio = (p: Progress) => (p.total ? p.done / p.total : 0);
</script>

{#snippet meter(label: string, p: Progress)}
	<span class="flex flex-col gap-1 text-xs lg:gap-1.5 lg:text-sm">
		<span class="flex items-center gap-2">
			<span class="me-auto truncate text-muted">{label}</span>
			<span class="shrink-0 font-bold tabular"><ProgressValue {p} /></span>
		</span>
		<span class="h-2 overflow-hidden rounded-full bg-line lg:h-2.5" aria-hidden="true">
			<span class="bar block h-full bg-brand" style="--r: {ratio(p)}"></span>
		</span>
	</span>
{/snippet}

{#snippet body()}
	<span
		class="flex h-11 min-w-11 shrink-0 items-center justify-center rounded-xl px-2 text-lg font-black lg:h-14 lg:min-w-14 lg:self-start lg:rounded-2xl lg:text-2xl {comingSoon
			? 'bg-line/60 text-muted'
			: 'bg-brand-soft text-brand-dark'}"
		dir="ltr"
	>
		{mod.letter}
	</span>
	<span class="flex min-w-0 flex-1 flex-col gap-1 lg:gap-2">
		<span class="flex items-center gap-2">
			<span class="me-auto font-bold lg:text-lg">{moduleName(mod, i18n.dict.unit)}</span>
			{#if !comingSoon}<span class="lg:absolute lg:inset-e-6 lg:top-6"><ExamNugget {exams} /></span
				>{/if}
		</span>
		{#if comingSoon}
			<span class="self-start rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-ink"
				>{i18n.dict.common.comingSoon}</span
			>
		{:else}
			<span
				class="truncate text-sm lg:whitespace-normal {hook.tone === 'go'
					? 'font-bold text-brand-dark'
					: 'text-muted'}"
			>
				{hook.text}
			</span>
			<span class="mt-1 flex flex-col gap-2 lg:mt-auto lg:gap-3 lg:pt-3">
				{#if meters.vocab}
					{@const { today } = meters.vocab}
					{@render meter(
						today === undefined
							? t.skills.vocab
							: today
								? t.hookWords(today)
								: `${t.skills.vocab} · ${t.wordsDone}`,
						meters.vocab
					)}
				{/if}
				{#if meters.lessons}{@render meter(t.meterLessons, meters.lessons)}{/if}
			</span>
		{/if}
	</span>
	{#if !comingSoon}<ChevronLeft
			size={18}
			class="shrink-0 text-muted lg:hidden"
			aria-hidden="true"
		/>{/if}
{/snippet}

<!-- href is a runtime-built module path, not a typed route -->
<!-- eslint-disable svelte/no-navigation-without-resolve -->
{#if comingSoon}
	<div
		class="relative flex items-center gap-3 rounded-3xl bg-surface/60 p-3 text-muted ring-1 ring-line/70 lg:flex-col lg:items-stretch lg:gap-4 lg:p-6"
	>
		{@render body()}
	</div>
{:else}
	<a
		{href}
		class="relative flex items-center gap-3 rounded-3xl bg-surface p-3 shadow-md ring-1 shadow-overlay/5 ring-line/70 transition hover:shadow-lg active:scale-[0.97] lg:flex-col lg:items-stretch lg:gap-4 lg:p-6 lg:hover:-translate-y-0.5"
	>
		{@render body()}
	</a>
{/if}

<!-- eslint-enable svelte/no-navigation-without-resolve -->

<style>
	/* Bars grow once from the start (right) side, then stay. Transform only. */
	.bar {
		transform-origin: right;
		transform: scaleX(var(--r));
		transition: transform 500ms cubic-bezier(0.2, 0.7, 0.2, 1);
		animation: bar-grow 900ms 300ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
	}
	:global([dir='ltr']) .bar {
		transform-origin: left;
	}
	@keyframes bar-grow {
		from {
			transform: scaleX(0);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.bar {
			animation: none;
			transition: none;
		}
	}
</style>
