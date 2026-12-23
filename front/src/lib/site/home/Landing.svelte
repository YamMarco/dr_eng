<script lang="ts">
	import { ArrowLeft, Check } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import Button from '$lib/components/Button.svelte';
	import type { Dictionary } from '$lib/i18n/locales/he';
	import { staggerDelay } from '$lib/motion';
	import { GUARANTEE, TUTOR_HOUR, planById } from '$lib/plans';
	import Faq from '$lib/site/Faq.svelte';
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

	// Public front door: what EngUp is and why it works, one way in (a plan).
	// The text comes in whole, so a lab copy can show it in another language.
	let { t }: { t: Dictionary['site']['home'] } = $props();
	const plans = resolve('/plans');
	const about = resolve('/about');

	// The three goals climb like stairs: up from the right on desktop, wider on a phone.
	const STEPS = [
		'max-lg:me-14 bg-canvas ring-1 ring-line ring-inset lg:min-h-72',
		'max-lg:me-7 bg-brand-soft lg:min-h-88',
		'bg-brand-deep text-white lg:min-h-104'
	];

	// "How it works": a gentle glide to the section, not a jump (instant for reduced motion).
	function glideToPace(event: MouseEvent) {
		const target = document.getElementById('pace');
		if (!target) return;
		event.preventDefault();
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
	}

	// Price anchor: a month of weekly private lessons against the group plan's month.
	const tutorMonth = (TUTOR_HOUR * 4) / 100;
	const monthly = (id: string) => planById(id)!.price / 100;
	const groupMonth = monthly('group-month');
	let offers = $derived([
		{ ...t.price.self, price: monthly('premium-month') },
		{ ...t.price.group, price: groupMonth }
	]);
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
		<p class="max-w-[36em] text-lg text-pretty text-muted">{body}</p>
	</div>
{/snippet}

<!-- The 7-day refund, its condition right under it. -->
{#snippet guarantee()}
	{#if GUARANTEE}
		<p class="flex flex-col gap-0.5">
			<span class="flex items-center gap-1.5 font-bold">
				<Check size={18} class="shrink-0 text-brand" aria-hidden="true" />{t.guarantee}
			</span>
			<span class="text-[0.6875rem] text-muted">{t.guaranteeFine}</span>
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
				{t.intro}<br class="max-sm:hidden" />
				{t.introMore}
			</p>
			<div
				class="flex flex-col items-start gap-4 motion-safe:animate-rise"
				style="animation-delay: {staggerDelay(3)}ms"
			>
				<div class="flex flex-wrap items-center gap-x-6 gap-y-3">
					<Button href={plans} class="sm:w-auto sm:px-8">{t.ctaPlans}</Button>
					<a
						href="#pace"
						onclick={glideToPace}
						class="min-h-11 content-center border-b-2 border-ink/25 font-semibold transition hover:border-brand"
						>{t.ctaHow}</a
					>
				</div>
				{@render guarantee()}
			</div>
		</div>
	</section>
{/snippet}

<!-- The student's own goal, right after the hero. -->
{#snippet goals(bg: string)}
	<section class="{bg} py-14 sm:py-20 lg:py-28">
		<div {@attach reveal} class="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6">
			{@render heading(t.goals.title, t.goals.body)}
			<ul class="grid items-end gap-3 lg:grid-cols-3 lg:gap-0">
				{#each t.goals.items as goal, i (goal.level)}
					<li
						class="flex flex-col gap-3 rounded-3xl p-6 sm:p-8 lg:rounded-b-none lg:p-10 {STEPS[i]}"
					>
						<h3 class="text-4xl font-black tracking-tight">{goal.level}</h3>
						<p class="text-xl font-bold text-balance">{goal.title}</p>
						<p class="text-pretty {i === 2 ? 'text-white/90' : ''}">{goal.body}</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>
{/snippet}

<!-- Anywhere, at your pace. -->
{#snippet fits(bg: string)}
	<section class="{bg} py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2"
		>
			<div {@attach reveal} class="flex flex-col items-start gap-6">
				{@render heading(t.fits.title, t.fits.body)}
				<Button href={plans} class="sm:w-auto sm:px-8">{t.fits.cta}</Button>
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

<!-- "How it works" lands here. -->
{#snippet exam(bg: string)}
	<section id="pace" class="{bg} scroll-mt-20 py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2"
		>
			<div {@attach reveal} class="flex flex-col items-start gap-6">
				{@render heading(t.exam.title, t.exam.body)}
				<Button href={plans} class="familiar sm:w-auto sm:px-8">
					{t.exam.familiar}
					<ArrowLeft size={20} aria-hidden="true" />
				</Button>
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
				<div class="flex items-center gap-4">
					<img
						src="/home/emil.webp"
						alt=""
						width="64"
						height="64"
						loading="lazy"
						class="size-16 shrink-0 rounded-full object-cover ring-2 ring-brand/30"
					/>
					<div class="flex flex-col">
						<strong class="text-lg">{t.founder.name}</strong>
						<span class="text-muted">{t.founder.role}</span>
					</div>
				</div>
				<ul class="flex flex-col gap-1.5 text-muted">
					{#each t.founder.credentials as credential (credential)}
						<li class="flex items-start gap-2">
							<Check size={18} class="mt-1 shrink-0 text-brand" aria-hidden="true" />{credential}
						</li>
					{/each}
				</ul>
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

<!-- A private tutor's month against ours, next to the two ways to join. -->
{#snippet price(bg: string)}
	<section class="{bg} py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16"
		>
			<div class="flex flex-col gap-8">
				{@render heading(t.price.title, t.price.body)}
				<ul {@attach reveal} class="flex flex-col gap-5">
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
			</div>
			<div class="flex flex-col gap-5 rounded-3xl bg-surface p-6 shadow-sm ring-1 ring-line sm:p-8">
				<ul class="flex flex-col divide-y divide-line">
					{#each offers as offer (offer.name)}
						<li class="flex items-start justify-between gap-4 py-5 first:pt-0">
							<div class="flex flex-col gap-1">
								<h3 class="text-2xl font-black">{offer.name}</h3>
								<p class="text-pretty text-muted">{offer.body}</p>
							</div>
							<p class="shrink-0 tabular-nums">
								<span class="text-3xl font-black">{offer.price}</span>
								<span class="text-sm font-semibold">{t.price.perMonth}</span>
							</p>
						</li>
					{/each}
				</ul>
				<p class="text-pretty text-muted">{t.price.longer}</p>
				<Button variant="secondary" href={plans}>{t.price.cta}</Button>
				{#if GUARANTEE}
					<p class="flex items-start gap-1.5 text-sm text-pretty">
						<Check size={18} class="shrink-0 text-brand" aria-hidden="true" />{t.price.guarantee}
					</p>
				{/if}
			</div>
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
				{#if refund}<span class="text-[0.6875rem] text-muted">{t.guaranteeFine}</span>{/if}
			</div>
		</div>
	</section>
{/snippet}

<main class="landing flex flex-1 flex-col overflow-x-clip bg-canvas text-ink">
	{@render hero()}
	{@render goals('bg-surface')}
	{@render exam('')}
	{@render methods('bg-surface')}
	{@render scan('')}
	{@render founder('bg-surface')}
	{@render price('')}
	{@render progress('bg-surface')}
	{@render fits('')}
	{@render cobe('pt-14 sm:pt-20 lg:pt-28')}
	{@render parents('bg-surface')}
	<div class="px-4 pt-14 sm:px-6 sm:pt-20 lg:pt-28">
		<Faq title={t.faqTitle} items={t.faq} />
	</div>
	{@render final()}
</main>
