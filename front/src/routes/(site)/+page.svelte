<script lang="ts">
	import './landing.css';
	import {
		ArrowLeft,
		Laptop,
		MessageCircleQuestion,
		Smartphone,
		Users,
		Video
	} from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import Button from '$lib/components/Button.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { staggerDelay } from '$lib/motion';
	import { reveal } from '$lib/site/reveal';
	import ExamClock from '$lib/site/home/ExamClock.svelte';
	import FeedbackQuiz from '$lib/site/home/FeedbackQuiz.svelte';
	import HeroPhone from '$lib/site/home/HeroPhone.svelte';
	import ProgressCard from '$lib/site/home/ProgressCard.svelte';
	import TechniqueArt from '$lib/site/home/TechniqueArt.svelte';
	import WordFlip from '$lib/site/home/WordFlip.svelte';

	// Public front door: what EngUp is and why it works, one way in (a plan).
	let t = $derived(i18n.dict.site.home);
	const plans = resolve('/plans');
</script>

<svelte:head>
	<title>{t.metaTitle}</title>
	<meta name="description" content={t.metaDescription} />
	<meta property="og:title" content={t.metaTitle} />
	<meta property="og:description" content={t.metaDescription} />
	<meta property="og:type" content="website" />
	<link rel="preload" as="image" href="/home/cafe.webp" />
</svelte:head>

{#snippet kicker(text: string)}
	<span class="text-sm font-bold tracking-wide text-brand-dark">{text}</span>
{/snippet}

{#snippet heading(k: string, title: string, body: string)}
	<div class="flex flex-col gap-3">
		{@render kicker(k)}
		<h2 class="text-3xl leading-tight font-black tracking-tight text-balance sm:text-5xl">
			{title}
		</h2>
		<p class="max-w-[36em] text-lg text-pretty text-muted">{body}</p>
	</div>
{/snippet}

<main class="landing flex flex-1 flex-col overflow-x-clip bg-canvas text-ink">
	<!-- 1. Hero -->
	<section class="relative">
		<div class="hero-stage">
			<div class="hero-frame">
				<img src="/home/cafe.webp" alt={t.heroAlt} width="1376" height="768" fetchpriority="high" />
				<div class="hero-screen"><HeroPhone t={t.phone} /></div>
			</div>
			<div class="hero-veil" aria-hidden="true"></div>
		</div>
		<div class="hero-copy">
			<span
				class="self-start rounded-full bg-brand-soft px-3.5 py-1.5 text-sm font-semibold text-brand-dark motion-safe:animate-rise"
				>{t.heroKicker}</span
			>
			<h1
				class="text-[2.5rem] leading-[1.05] font-black tracking-tight text-balance motion-safe:animate-rise sm:text-6xl xl:text-7xl"
				style="animation-delay: {staggerDelay(1)}ms"
			>
				{t.titleLead} <span class="text-brand">{t.titleMark}</span>
			</h1>
			<p
				class="max-w-[34em] text-lg text-pretty text-muted motion-safe:animate-rise sm:text-xl"
				style="animation-delay: {staggerDelay(2)}ms"
			>
				{t.intro}
			</p>
			<div
				class="flex flex-wrap items-center gap-x-6 gap-y-3 motion-safe:animate-rise"
				style="animation-delay: {staggerDelay(3)}ms"
			>
				<Button href={plans} class="sm:w-auto sm:px-8">{t.ctaPlans}</Button>
				<a
					href="#pace"
					class="min-h-11 content-center border-b-2 border-ink/25 font-semibold transition hover:border-brand"
					>{t.ctaHow}</a
				>
			</div>
		</div>
	</section>

	<!-- 2. Your pace, anywhere -->
	<section id="pace" class="scroll-mt-20 bg-surface py-20 lg:py-28">
		<div class="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
			<div {@attach reveal} class="flex flex-col gap-6">
				{@render heading(t.pace.kicker, t.pace.title, t.pace.body)}
				<ul class="flex flex-wrap gap-2">
					{#each t.pace.chips as chip (chip)}
						<li class="rounded-full bg-brand-soft px-3.5 py-1.5 text-sm font-bold text-brand-dark">
							{chip}
						</li>
					{/each}
				</ul>
			</div>
			<div
				{@attach reveal}
				class="relative flex items-end justify-center gap-4 sm:gap-6"
				aria-hidden="true"
			>
				<!-- laptop -->
				<div class="flex w-[64%] flex-col items-center">
					<div class="w-full rounded-t-2xl border-[6px] border-b-0 border-ink/85 bg-canvas p-3">
						<div class="flex flex-col gap-2 rounded-lg bg-surface p-3">
							<span class="flex items-center gap-2 text-sm font-bold"
								><Laptop size={16} class="text-brand" />{t.pace.lesson}</span
							>
							<span class="h-2 overflow-hidden rounded-full bg-line"
								><span class="sync-fill block h-full rounded-full bg-brand"></span></span
							>
							<span class="h-2 w-4/5 rounded-full bg-line"></span>
							<span class="h-2 w-3/5 rounded-full bg-line"></span>
						</div>
					</div>
					<div class="h-3 w-[112%] rounded-b-xl bg-ink/85"></div>
				</div>
				<!-- phone -->
				<div class="w-[26%] rounded-[1.4rem] bg-ink/90 p-1.5">
					<div class="flex aspect-[9/17] flex-col gap-2 rounded-[1.05rem] bg-surface p-2.5">
						<span class="mx-auto h-1.5 w-8 rounded-full bg-ink/80"></span>
						<span class="flex items-center gap-1 text-[11px] font-bold"
							><Smartphone size={12} class="text-brand" />{t.pace.lesson}</span
						>
						<span class="h-1.5 overflow-hidden rounded-full bg-line"
							><span class="sync-fill block h-full rounded-full bg-brand"></span></span
						>
						<span class="h-1.5 w-4/5 rounded-full bg-line"></span>
						<span class="mt-auto h-6 rounded-lg bg-brand"></span>
					</div>
				</div>
				<span
					class="sync-dot absolute top-[38%] size-3 rounded-full bg-brand shadow-[0_0_0_6px_var(--color-brand-soft)]"
				></span>
				<span
					class="sync-toast absolute inset-x-0 -top-4 mx-auto w-fit rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-canvas"
					>{t.pace.saved}</span
				>
			</div>
		</div>
	</section>

	<!-- 3. Techniques -->
	<section class="py-20 lg:py-28">
		<div class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6">
			<div {@attach reveal}>
				{@render heading(t.methods.kicker, t.methods.title, t.methods.body)}
			</div>
			<div class="grid gap-5 sm:grid-cols-2">
				{#each t.methods.items as item, i (item.kind)}
					<article
						{@attach reveal}
						style="--reveal-delay: {(i % 2) * 90}ms"
						class="flex flex-col gap-4 rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line sm:p-6"
					>
						<TechniqueArt kind={item.kind} art={t.methods.art} />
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
					</article>
				{/each}
			</div>
			<p class="text-center font-semibold text-muted">{t.methods.literature}</p>
		</div>
	</section>

	<!-- 4. Precise feedback (try it) -->
	<section class="bg-surface py-20 lg:py-28">
		<div class="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
			<div {@attach reveal}>
				{@render heading(t.feedback.kicker, t.feedback.title, t.feedback.body)}
			</div>
			<div {@attach reveal}><FeedbackQuiz t={t.feedback} /></div>
		</div>
	</section>

	<!-- 5. Real exam conditions -->
	<section class="py-20 lg:py-28">
		<div class="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
			<div {@attach reveal}>{@render heading(t.exam.kicker, t.exam.title, t.exam.body)}</div>
			<div {@attach reveal} class="flex flex-col items-start gap-4">
				<ExamClock label={t.exam.clockLabel} question={t.exam.question} />
				<span
					class="familiar inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 font-bold text-white"
				>
					{t.exam.familiar}
				</span>
			</div>
		</div>
	</section>

	<!-- 6. Words that stay -->
	<section class="bg-surface py-20 lg:py-28">
		<div class="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
			<div {@attach reveal}>{@render heading(t.words.kicker, t.words.title, t.words.body)}</div>
			<div {@attach reveal}><WordFlip t={t.words} /></div>
		</div>
	</section>

	<!-- 7. Progress -->
	<section class="py-20 lg:py-28">
		<div class="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
			<div {@attach reveal}>
				{@render heading(t.progress.kicker, t.progress.title, t.progress.body)}
			</div>
			<div {@attach reveal}><ProgressCard t={t.progress} /></div>
		</div>
	</section>

	<!-- 8. Speaking (COBE), coming soon -->
	<section class="px-3 pb-20 sm:px-6 lg:pb-28">
		<div
			{@attach reveal}
			class="mx-auto grid w-full max-w-6xl items-center gap-8 rounded-[2rem] bg-brand-soft px-5 py-10 sm:px-10 lg:grid-cols-[1.3fr_1fr] lg:py-14"
		>
			<div class="flex flex-col gap-3">
				<div class="flex items-center gap-2">
					{@render kicker(t.cobe.kicker)}
					<span class="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-ink"
						>{t.cobe.soon}</span
					>
				</div>
				<h2 class="text-3xl font-black tracking-tight text-balance sm:text-5xl">{t.cobe.title}</h2>
				<p class="max-w-[36em] text-lg text-pretty text-muted">{t.cobe.body}</p>
			</div>
			<TechniqueArt kind="speaking" art={t.methods.art} />
		</div>
	</section>

	<!-- 9. Weekly meeting with the founder -->
	<section class="bg-surface py-20 lg:py-28">
		<div class="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
			<div {@attach reveal} class="flex flex-col gap-6">
				{@render heading(t.founder.kicker, t.founder.title, t.founder.body)}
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
				<ul class="flex flex-wrap gap-2">
					{#each t.founder.facts as fact (fact)}
						<li class="rounded-full bg-brand-soft px-3.5 py-1.5 text-sm font-bold text-brand-dark">
							{fact}
						</li>
					{/each}
				</ul>
			</div>
			<div {@attach reveal} class="rounded-3xl bg-ink p-3 shadow-lg" aria-hidden="true">
				<div class="grid grid-cols-2 gap-2">
					<div
						class="call-talk col-span-2 grid aspect-[16/7] place-items-center rounded-2xl bg-brand text-3xl font-black text-white"
						style="--i: 0"
					>
						{t.founder.initials}
					</div>
					{#each [Users, MessageCircleQuestion, Users, Video] as Icon, i (i)}
						<div
							class="call-talk grid aspect-video place-items-center rounded-xl bg-white/10 text-white/70"
							style="--i: {i + 1}"
						>
							<Icon size={26} />
						</div>
					{/each}
				</div>
				<div class="flex items-center gap-2 px-1 pt-3 text-sm font-semibold text-white/80">
					<span class="call-live size-2.5 rounded-full bg-[#7fd1a8]"></span>
					{t.founder.facts[1]}
				</div>
			</div>
		</div>
	</section>

	<!-- 10. Final call to action -->
	<section class="px-3 py-20 sm:px-6 lg:py-28">
		<div
			{@attach reveal}
			class="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 text-center"
		>
			<h2 class="text-4xl font-black tracking-tight text-balance sm:text-6xl">{t.final.title}</h2>
			<p class="text-lg text-muted">{t.final.body}</p>
			<div class="mt-2 w-full max-w-xs">
				<Button href={plans}>
					{t.final.cta}
					<ArrowLeft size={20} aria-hidden="true" />
				</Button>
			</div>
		</div>
	</section>
</main>
