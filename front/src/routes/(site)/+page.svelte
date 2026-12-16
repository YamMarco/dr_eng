<script lang="ts">
	import './landing.css';
	import { ArrowLeft, Check } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Button from '$lib/components/Button.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { staggerDelay } from '$lib/motion';
	import { GUARANTEE, TUTOR_HOUR, planById } from '$lib/plans';
	import { reveal } from '$lib/site/reveal';
	import AnywhereMap from '$lib/site/home/AnywhereMap.svelte';
	import CobeChat from '$lib/site/home/CobeChat.svelte';
	import ExamTrend from '$lib/site/home/ExamTrend.svelte';
	import MeetingPhoto from '$lib/site/home/MeetingPhoto.svelte';
	import HeroPhone from '$lib/site/home/HeroPhone.svelte';
	import ParentsFeed from '$lib/site/home/ParentsFeed.svelte';
	import ProgressCard from '$lib/site/home/ProgressCard.svelte';
	import ReadingArt from '$lib/site/home/ReadingArt.svelte';
	import ScanDemo from '$lib/site/home/ScanDemo.svelte';
	import TechniqueArt from '$lib/site/home/TechniqueArt.svelte';
	import WordMemory from '$lib/site/home/WordMemory.svelte';
	import { docExtras, docHome } from '$lib/site/home/docVersion';

	// Public front door: what EngUp is and why it works, one way in (a plan).
	// Temporary copy comparison: ?v=1 = the partner's document, default = hybrid.
	// Pre-rendered as the hybrid; the query string is read after hydration so the HTML matches.
	let mounted = $state(false);
	onMount(() => (mounted = true));
	let doc = $derived(mounted && page.url.searchParams.get('v') === '1');
	function pick(v1: boolean) {
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- resolve('/') plus a query string
		goto(`${resolve('/')}${v1 ? '?v=1' : ''}`, {
			replaceState: true,
			noScroll: true,
			keepFocus: true
		});
	}
	let t = $derived(doc ? docHome(i18n.dict.site.home) : i18n.dict.site.home);
	const plans = resolve('/plans');
	const about = resolve('/about');

	// Price anchor: a month of weekly private lessons against the group plan's month.
	const tutorMonth = (TUTOR_HOUR * 4) / 100;
	const groupMonth = planById('group-month')!.price / 100;
</script>

<svelte:head>
	<title>{t.metaTitle}</title>
	<meta name="description" content={t.metaDescription} />
	<meta property="og:title" content={t.metaTitle} />
	<meta property="og:description" content={t.metaDescription} />
	<meta property="og:type" content="website" />
	<link rel="preload" as="image" href="/home/cafe.webp" />
</svelte:head>

{#snippet heading(title: string, body: string)}
	<div class="flex flex-col gap-3">
		<h2 class="text-3xl leading-tight font-black tracking-tight text-balance sm:text-5xl">
			{title}
		</h2>
		<p class="max-w-[36em] text-lg text-pretty whitespace-pre-line text-muted">{body}</p>
	</div>
{/snippet}

<!-- The 7-day refund, its condition right under it. -->
{#snippet guarantee()}
	{#if GUARANTEE}
		<p class="flex flex-col gap-0.5">
			<span class="flex items-center gap-1.5 font-bold">
				<Check size={18} class="shrink-0 text-brand" aria-hidden="true" />{t.guarantee}
			</span>
			{#if t.guaranteeFine}<span class="text-[0.6875rem] text-muted">{t.guaranteeFine}</span>{/if}
		</p>
	{/if}
{/snippet}

{#snippet hero()}
	<section class="relative">
		<div class="hero-stage">
			<div class="hero-frame">
				<img src="/home/cafe.webp" alt={t.heroAlt} width="1376" height="768" fetchpriority="high" />
				<div class="hero-screen"><HeroPhone t={t.phone} /></div>
			</div>
			<div class="hero-veil" aria-hidden="true"></div>
		</div>
		<div class="hero-copy">
			<h1
				class="text-[2.5rem] leading-[1.05] font-black tracking-tight text-balance motion-safe:animate-rise sm:text-5xl lg:text-6xl xl:text-7xl"
				style="animation-delay: {staggerDelay(1)}ms"
			>
				{t.titleLead} <span class="text-brand">{t.titleMark}</span>
			</h1>
			<p
				class="max-w-[27em] text-lg text-pretty text-muted motion-safe:animate-rise sm:text-xl"
				style="animation-delay: {staggerDelay(2)}ms"
			>
				{t.intro}
			</p>
			<div
				class="flex flex-col items-start gap-4 motion-safe:animate-rise"
				style="animation-delay: {staggerDelay(3)}ms"
			>
				<div class="flex flex-wrap items-center gap-x-6 gap-y-3">
					<Button href={plans} class="sm:w-auto sm:px-8">{t.ctaPlans}</Button>
					<a
						href="#pace"
						class="min-h-11 content-center border-b-2 border-ink/25 font-semibold transition hover:border-brand"
						>{t.ctaHow}</a
					>
				</div>
				{@render guarantee()}
			</div>
		</div>
	</section>
{/snippet}

<!-- Anywhere, at your pace. -->
{#snippet fits(bg: string)}
	<section class="{bg} py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2"
		>
			<div {@attach reveal}>
				{@render heading(t.fits.title, t.fits.body)}
			</div>
			<div {@attach reveal}><AnywhereMap t={t.pace} /></div>
		</div>
	</section>
{/snippet}

{#snippet methods(bg: string)}
	<section class="{bg} py-14 sm:py-20 lg:py-28">
		<div class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6">
			<div {@attach reveal}>
				{@render heading(t.methods.title, t.methods.body)}
			</div>
			<div class="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 sm:gap-y-16 lg:gap-x-20">
				{#each t.methods.items as item, i (item.kind)}
					<article
						{@attach reveal}
						style="--reveal-delay: {(i % 2) * 90}ms"
						class="flex flex-col gap-3"
					>
						{#if item.kind === 'words'}
							<div class="grid h-40 grid-cols-1 place-items-center overflow-hidden px-4 py-2">
								<div class="w-[17rem] max-w-full"><WordMemory t={t.words} compact /></div>
							</div>
						{:else if item.kind === 'reading'}
							<div class="grid h-40 grid-cols-1 place-items-center overflow-hidden px-4 py-2">
								<ReadingArt />
							</div>
						{:else}
							<TechniqueArt kind={item.kind} art={t.methods.art} />
						{/if}
						<div class="flex flex-col gap-1.5">
							<div class="flex flex-wrap items-center gap-2">
								<span class="text-sm font-bold text-brand-dark">{item.tag}</span>
								{#if item.soon}
									<span class="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-ink"
										>{t.methods.soon}</span
									>
								{/if}
							</div>
							<h3 class="text-2xl font-black text-balance">{item.title}</h3>
							<p class="text-pretty text-muted">{item.body}</p>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>
{/snippet}

<!-- First section below the hero: "how it works" lands here. -->
{#snippet exam(bg: string)}
	<section id="pace" class="{bg} scroll-mt-20 py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2"
		>
			<div {@attach reveal} class="flex flex-col items-start gap-6">
				{@render heading(t.exam.title, t.exam.body)}
				<span
					class="familiar inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 font-bold text-white"
				>
					{t.exam.familiar}
				</span>
			</div>
			<div {@attach reveal} class="rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line sm:p-6">
				<ExamTrend t={t.exam.trend} />
			</div>
		</div>
	</section>
{/snippet}

<!-- New: handwriting scan, write on paper like in the exam. -->
{#snippet scan(bg: string)}
	<section class="{bg} py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2"
		>
			<div {@attach reveal}>
				{@render heading(t.scan.title, t.scan.body)}
			</div>
			<div {@attach reveal}><ScanDemo t={t.scan.demo} /></div>
		</div>
	</section>
{/snippet}

{#snippet progress(bg: string)}
	<section class="{bg} py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2"
		>
			<div {@attach reveal}>
				{@render heading(t.progress.title, t.progress.body)}
			</div>
			<div {@attach reveal}><ProgressCard t={t.progress} /></div>
		</div>
	</section>
{/snippet}

<!-- Speaking (COBE), coming soon. -->
{#snippet cobe(pad: string)}
	<section class="px-3 pb-14 sm:px-6 sm:pb-20 lg:pb-28 {pad}">
		<div
			{@attach reveal}
			class="mx-auto flex w-full max-w-6xl flex-col gap-8 rounded-[2rem] bg-brand-soft px-5 py-10 sm:px-10 lg:py-14"
		>
			<div class="flex flex-col gap-3">
				<span class="w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-ink"
					>{t.cobe.soon}</span
				>
				<h2 class="text-3xl font-black tracking-tight text-balance sm:text-5xl">{t.cobe.title}</h2>
				<p class="max-w-[44em] text-lg text-pretty text-muted">{t.cobe.body}</p>
			</div>
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="flex h-48 flex-col gap-1.5 overflow-hidden rounded-3xl bg-surface px-4 pt-3">
					<span class="text-xs font-bold text-muted">{t.cobe.voiceLabel}</span>
					<TechniqueArt kind="speaking" art={t.methods.art} />
				</div>
				<CobeChat t={t.cobe.chat} />
			</div>
		</div>
	</section>
{/snippet}

<!-- Weekly meeting with the founder. After: who wrote the content; the price moves out. -->
{#snippet founder(bg: string)}
	<section class="{bg} py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2"
		>
			<div {@attach reveal} class="flex flex-col gap-6">
				{@render heading(t.founder.title, t.founder.body)}
				{#if doc}<h3 class="text-2xl font-black text-balance">{docExtras.teacherTitle}</h3>{/if}
				<div class="flex items-center gap-4">
					<!-- Until a photo: swap for <img src=… alt={t.founder.name} class="size-16 rounded-full object-cover" /> -->
					<span
						class="grid size-16 shrink-0 place-items-center rounded-full bg-brand text-xl font-black text-white"
						aria-hidden="true">{t.founder.initials}</span
					>
					<div class="flex flex-col">
						<strong class="text-lg">{t.founder.name}</strong>
						<span class="text-muted">{t.founder.role}</span>
					</div>
				</div>
				{#if doc}
					{#each docExtras.bio as paragraph (paragraph)}
						<p class="max-w-[36em] text-pretty">{paragraph}</p>
					{/each}
				{/if}
				<p class="max-w-[36em] text-pretty">
					{t.founder.writtenBy}
					<a
						href={about}
						class="font-semibold whitespace-nowrap text-brand-dark underline decoration-2 underline-offset-4 hover:decoration-brand"
						>{t.founder.aboutLink}</a
					>
				</p>
			</div>
			<div {@attach reveal}>
				<MeetingPhoto t={t.founder.call} />
			</div>
		</div>
	</section>
{/snippet}

<!-- New: a private tutor's month against the group plan's month. -->
{#snippet price(bg: string)}
	<section class="{bg} py-12 sm:py-16 lg:py-20">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:gap-16 {doc
				? ''
				: 'lg:grid-cols-2'}"
		>
			<div {@attach reveal} class="flex flex-col items-start gap-4">
				<h2 class="text-3xl leading-tight font-black tracking-tight text-balance sm:text-4xl">
					{t.price.title}
				</h2>
				<p class="max-w-[32em] text-lg text-pretty text-muted">{t.price.body}</p>
				<a
					href={plans}
					class="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-dark underline decoration-2 underline-offset-4 hover:decoration-brand"
				>
					{t.price.cta}<ArrowLeft size={18} aria-hidden="true" />
				</a>
			</div>
			<!-- Version 1 (the document) leaves out the comparison with a private tutor. -->
			{#if !doc}
				<ul {@attach reveal} class="price-bars flex flex-col gap-5">
					{#each [{ label: t.price.tutor, value: tutorMonth, us: false }, { label: t.price.us, value: groupMonth, us: true }] as row (row.label)}
						<li class="flex flex-col gap-2">
							<div class="flex items-baseline justify-between gap-3">
								<span class={row.us ? 'font-bold' : 'text-muted'}>{row.label}</span>
								<span class="shrink-0 tabular-nums {row.us ? 'text-brand-dark' : 'text-muted'}">
									<span class="text-3xl font-black">{row.value}</span>
									<span class="text-sm font-semibold">{t.price.perMonth}</span>
								</span>
							</div>
							<div class="h-3 overflow-hidden rounded-full bg-line/60" aria-hidden="true">
								<div
									class="price-bar h-full rounded-full {row.us ? 'bg-brand' : 'bg-miss/40'}"
									style="width: {(row.value / tutorMonth) * 100}%"
								></div>
							</div>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
	</section>
{/snippet}

<!-- New: what parents (who usually pay) want to know. -->
{#snippet parents(bg: string)}
	<section class="{bg} py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2"
		>
			<div {@attach reveal}>
				{@render heading(t.parents.title, t.parents.body)}
			</div>
			<div {@attach reveal}><ParentsFeed items={t.parents.feed} soon={t.parents.soon} /></div>
		</div>
	</section>
{/snippet}

<!-- While the refund is on, the closing line is the 7-day refund itself. -->
{#snippet final()}
	{@const refund = GUARANTEE}
	<section class="px-3 py-14 sm:px-6 sm:py-20 lg:py-28">
		<div
			{@attach reveal}
			class="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 text-center"
		>
			<h2 class="text-4xl font-black tracking-tight text-balance sm:text-6xl">
				{refund ? t.final.guaranteeTitle : t.final.title}
			</h2>
			<p class="text-lg text-pretty text-muted">{refund ? t.final.guaranteeBody : t.final.body}</p>
			<div class="mt-2 flex w-full max-w-xs flex-col items-center gap-2">
				<Button href={plans}>
					{t.final.cta}
					<ArrowLeft size={20} aria-hidden="true" />
				</Button>
				{#if refund}<span class="text-[0.6875rem] text-muted"
						>{doc ? docExtras.finalFine : t.guaranteeFine}</span
					>{/if}
			</div>
		</div>
	</section>
{/snippet}

<main class="landing flex flex-1 flex-col overflow-x-clip bg-canvas text-ink">
	{@render hero()}
	{@render exam('bg-surface')}
	{@render methods('')}
	{@render scan('bg-surface')}
	{@render founder('')}
	{@render price('bg-surface')}
	{@render progress('')}
	{@render fits('bg-surface')}
	{@render cobe('pt-14 sm:pt-20 lg:pt-28')}
	{@render parents('bg-surface')}
	{@render final()}
</main>

<!-- Temporary: switch between the two copy versions (see docVersion.ts). -->
<div
	role="group"
	aria-label="גרסת הטקסט"
	class="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-full bg-ink p-1 text-sm font-bold text-white shadow-lg"
>
	{#each [{ v1: true, label: 'גרסה 1: המסמך' }, { v1: false, label: 'גרסה 2: משולבת' }] as option (option.label)}
		<button
			type="button"
			aria-pressed={doc === option.v1}
			onclick={() => pick(option.v1)}
			class="min-h-11 rounded-full px-4 transition {doc === option.v1
				? 'bg-white text-ink'
				: 'hover:bg-white/15'}">{option.label}</button
		>
	{/each}
</div>
