<script lang="ts">
	// Landing page, version B (compared with `/`; not linked and not indexed): the student's
	// next step first, a question to try, then the teacher. One way in: the free version.
	import '../landing.css';
	import { ArrowLeft, Check } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import Button from '$lib/components/Button.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { staggerDelay } from '$lib/motion';
	import { reveal } from '$lib/site/reveal';
	import ExamTrend from '$lib/site/home/ExamTrend.svelte';
	import HeroPhone from '$lib/site/home/HeroPhone.svelte';
	import MeetingPhoto from '$lib/site/home/MeetingPhoto.svelte';
	import ParentsFeed from '$lib/site/home/ParentsFeed.svelte';
	import ScanDemo from '$lib/site/home/ScanDemo.svelte';
	import TechniqueArt from '$lib/site/home/TechniqueArt.svelte';
	import TryQuestion from '$lib/site/home/TryQuestion.svelte';
	import WordMemory from '$lib/site/home/WordMemory.svelte';

	// What both versions share comes from `home`; what is new here from `homeB`.
	let t = $derived(i18n.dict.site.home);
	let b = $derived(i18n.dict.site.homeB);
	let methods = $derived(t.methods.items.filter((m) => m.kind === 'writing' || m.kind === 'words'));
	const start = `${resolve('/app')}?signup`;

	function glideToTry(event: MouseEvent) {
		const target = document.getElementById('try');
		if (!target) return;
		event.preventDefault();
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
	}
</script>

<svelte:head>
	<title>{t.metaTitle}</title>
	<meta name="description" content={t.metaDescription} />
	<meta name="robots" content="noindex" />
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

<main class="landing flex flex-1 flex-col overflow-x-clip bg-canvas text-ink">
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
				<strong class="text-ink">{b.hero.question}</strong>
				{b.hero.intro}
			</p>
			<div
				class="flex flex-col items-start gap-4 motion-safe:animate-rise"
				style="animation-delay: {staggerDelay(3)}ms"
			>
				<div class="flex flex-wrap items-center gap-x-6 gap-y-3">
					<Button href={start} class="sm:w-auto sm:px-8">{b.cta}</Button>
					<a
						href="#try"
						onclick={glideToTry}
						class="min-h-11 content-center border-b-2 border-ink/25 font-semibold transition hover:border-brand active:scale-[0.98]"
						>{b.hero.tryOne}</a
					>
				</div>
				<p class="flex items-start gap-1.5 text-sm font-semibold">
					<Check size={18} class="shrink-0 text-brand" aria-hidden="true" />{b.freeNote}
				</p>
			</div>
		</div>
	</section>

	<section id="try" class="scroll-mt-20 py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2"
		>
			{@render heading(b.try.title, b.try.body)}
			<TryQuestion t={b.try} href={start} />
		</div>
	</section>

	<!-- What the question can't show: how writing is taught, and how words stay. -->
	<section class="pb-14 sm:pb-20 lg:pb-28">
		<div class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6">
			<h2 class="text-3xl leading-tight font-black tracking-tight text-balance sm:text-5xl">
				{t.methods.title}
			</h2>
			<div class="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:gap-20">
				{#each methods as item (item.kind)}
					<article {@attach reveal} class="flex flex-col gap-3">
						{#if item.kind === 'words'}
							<div class="grid h-40 grid-cols-1 place-items-center overflow-hidden px-4 py-2">
								<div class="w-[17rem] max-w-full"><WordMemory t={t.words} compact /></div>
							</div>
						{:else}
							<TechniqueArt kind={item.kind} art={t.methods.art} />
						{/if}
						<h3 class="text-2xl font-black text-balance">{item.title}</h3>
						<p class="text-pretty text-muted">{item.body}</p>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<section class="bg-surface py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-2"
		>
			{@render heading(t.exam.title, t.exam.body)}
			<div {@attach reveal} class="rounded-3xl bg-surface p-5 shadow-sm ring-1 ring-line sm:p-6">
				<ExamTrend t={t.exam.trend} />
			</div>
		</div>
	</section>

	<section class="py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2"
		>
			{@render heading(t.scan.title, t.scan.body)}
			<div {@attach reveal}><ScanDemo t={t.scan.demo} /></div>
		</div>
	</section>

	<section class="bg-surface py-14 sm:py-20 lg:py-28">
		<div class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-6">
			<div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
				{@render heading(b.teacher.title, b.teacher.body)}
				<div {@attach reveal}><MeetingPhoto t={t.founder.call} /></div>
			</div>
			<div
				class="grid grid-cols-1 items-center gap-6 rounded-3xl bg-canvas p-6 sm:p-8 lg:grid-cols-[2fr_3fr] lg:gap-12"
			>
				<div class="flex items-center gap-5">
					<img
						src="/home/emil.webp"
						alt=""
						width="112"
						height="112"
						loading="lazy"
						class="size-24 shrink-0 rounded-full object-cover ring-2 ring-brand/30 sm:size-28"
					/>
					<div class="flex flex-col items-start">
						<h3 class="text-2xl font-black">{t.founder.name}</h3>
						<span class="text-muted">{t.founder.role}</span>
						<a
							href={resolve('/about')}
							class="min-h-11 content-center font-semibold text-brand-dark underline decoration-2 underline-offset-4 transition hover:decoration-brand active:scale-[0.98]"
							>{t.founder.aboutLink}</a
						>
					</div>
				</div>
				<ul class="flex flex-col gap-2">
					{#each [b.teacher.examiner, ...t.founder.credentials] as credential (credential)}
						<li class="flex items-start gap-2">
							<Check size={18} class="mt-1 shrink-0 text-brand" aria-hidden="true" />{credential}
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<section class="py-14 sm:py-20 lg:py-28">
		<div
			class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2"
		>
			{@render heading(t.parents.title, t.parents.body)}
			<div {@attach reveal}><ParentsFeed items={t.parents.feed} soon={t.parents.soon} /></div>
		</div>
	</section>

	<section
		class="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-4 py-14 text-center sm:px-6 sm:py-20 lg:py-28"
	>
		<h2 class="text-4xl font-black tracking-tight text-balance sm:text-6xl">{b.final.title}</h2>
		<p class="text-lg text-pretty text-muted">{b.freeNote}</p>
		<Button href={start} class="max-w-xs">
			{b.cta}<ArrowLeft size={20} aria-hidden="true" />
		</Button>
	</section>
</main>
