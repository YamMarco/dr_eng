<script lang="ts">
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import AppBar from '$lib/components/AppBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import StatTile from '$lib/components/StatTile.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { staggerDelay } from '$lib/motion';
	import { getQuizNode } from '$lib/quiz';
	import { localizeContent } from '$lib/content/localize.svelte';
	import { retakeLockedUntil, saveUnfinished } from '$lib/quiz/progress';
	import { examRow } from '$lib/quiz/stats';
	import { isScored } from '$lib/quiz/scoring';
	import { lastEngagement } from '$lib/lastEngagement.svelte';
	import Segmented from '$lib/components/Segmented.svelte';
	import { hasWordHelp } from '$lib/quiz/wordHelp/words';
	import type { WordHelpLevel } from '$lib/quiz/wordHelp/types';
	import { wordHelpPref } from '$lib/wordHelpPref.svelte';
	import QuizRunner from '$lib/quiz/QuizRunner.svelte';
	import Walkthrough from '$lib/quiz/walkthrough/Walkthrough.svelte';
	import LitWalkthrough from '$lib/quiz/walkthrough/LitWalkthrough.svelte';
	import { litWalkthroughs, walkthroughs } from '$lib/quiz/walkthrough/walkthroughs';
	import CobeRunner from '$lib/cobe/CobeRunner.svelte';
	import MicCheck from '$lib/cobe/MicCheck.svelte';
	import { examMs, isCobe } from '$lib/cobe/exam';
	import { fetchSession, startSession } from '$lib/cobe/run.svelte';
	import { deleteTakes } from '$lib/cobe/takes';
	import type { CobeSessionView } from '$lib/cobe/types';
	import { isLimit } from '$lib/api';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let quiz = $derived(data.quiz);
	let examBase = $derived(`/app/unit/${data.group.id}/module/${data.mod.id}/exam`);
	// Played / shown in the UI language (the editor keeps the authored Hebrew).
	let quizNode = $derived.by(() => {
		const node = getQuizNode(quiz.id);
		return node && localizeContent(node, i18n.language);
	});
	let running = $state(false);
	let viewingSolution = $state(false);
	// The "why is the solution locked" hint: hover on a mouse, tap on touch (hides itself).
	let solutionTip = $state(false);
	let solutionTipTimer: ReturnType<typeof setTimeout> | undefined;
	function showSolutionTip() {
		solutionTip = true;
		clearTimeout(solutionTipTimer);
		solutionTipTimer = setTimeout(() => (solutionTip = false), 3000);
	}
	// The guided solution, for exams that have one; the button stays disabled for the rest.
	let walkthrough = $derived(quizNode ? walkthroughs[quizNode.id] : undefined);
	// Literature exams (D, F) have their own kind of guided solution (no passage).
	let litWalkthrough = $derived(quizNode ? litWalkthroughs[quizNode.id] : undefined);
	let hasSolution = $derived(!!walkthrough || !!litWalkthrough);
	let t = $derived(i18n.dict.quizzes);
	// Bumped when a record is written here (an expired COBE attempt), so the stats re-read.
	// Re-read on return from the runner (running flips back to false), so a
	// just-finished attempt shows up without a full page reload.
	let recorded = $state(0);
	let row = $derived(recorded >= 0 && !running ? examRow(quiz) : undefined);
	let taken = $derived(!!row?.percents.length);
	// A submitted exam waits 24h before it can be solved again; an unfinished one can be resumed.
	let lockedUntil = $derived(
		quizNode && !running && !row?.inProgress ? retakeLockedUntil(quizNode.id) : null
	);
	let lockedWhen = $derived.by(() => {
		if (!lockedUntil) return '';
		const at = new Date(lockedUntil);
		const time = at.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
		return t.lockedWhen(time, at.toDateString() === new Date().toDateString());
	});

	// The exam's structure, read from the quiz itself: questions (and their
	// points), the writing task when there is one, the time, and how feedback works.
	let rules = $derived.by(() => {
		const parts = quizNode?.parts ?? [];
		const writingPart = parts.find((part) => part.id === 'writing');
		const questionParts = parts.filter((part) => part !== writingPart);
		const withPoints = (text: string, points: number | undefined) =>
			points ? `${text} · ${i18n.dict.quiz.pointsShort(points)}` : text;
		const questionPoints = questionParts.reduce((sum, part) => sum + (part.points ?? 0), 0);
		// COBE: parts and recordings (a set of two questions each), time includes the clip.
		if (data.mod.id === 'cobe')
			return [
				withPoints(t.partsRule(parts.length), questionPoints),
				t.recordingsRule(
					parts.reduce(
						(sum, part) => sum + (part.choose ?? part.screens.filter(isScored).length),
						0
					)
				),
				t.timeRuleCobe(quizNode?.options.durationMinutes ?? 30),
				t.feedbackRule
			];
		const list = [
			withPoints(
				// A "choose N" part counts as the N questions the student answers.
				t.questionsRule(
					questionParts.reduce(
						(sum, part) => sum + (part.choose ?? part.screens.filter(isScored).length),
						0
					)
				),
				questionPoints
			)
		];
		const writing = writingPart?.screens[0];
		if (writing?.type === 'writing-task' && writing.minWords && writing.maxWords)
			list.push(withPoints(t.writingRule(writing.minWords, writing.maxWords), writingPart?.points));
		// Literature (D, F): every question is a short written answer with a length target.
		const answer = !writingPart && questionParts[0]?.screens[0];
		if (answer && answer.type === 'writing-task' && answer.minWords && answer.maxWords)
			list.push(t.answerLengthRule(answer.minWords, answer.maxWords));
		list.push(t.timeRule(quizNode?.options.durationMinutes ?? 90), t.feedbackRule);
		return list;
	});
	// "Title - body" tips show the title bold.
	let tips = $derived(
		(
			(<Record<string, string[]>>{
				c: t.tipsC,
				d: t.tipsLit,
				e: t.tipsE,
				f: t.tipsLit,
				g: t.tipsG,
				cobe: t.tipsCobe
			})[data.mod.id] ?? t.tips
		).map((tip) => {
			const [title, ...body] = tip.split(' - ');
			return body.length ? { title, body: body.join(' - ') } : { title: '', body: tip };
		})
	);

	// COBE: the exam runs on the server's session, so it continues from any device.
	let cobe = $derived(!!quizNode && isCobe(quizNode));
	let cobeSession = $state<CobeSessionView | null>(null);
	let micOk = $state(false);
	let starting = $state(false);
	let startFailed = $state('');
	let cobeLeft = $derived(
		cobeSession && quizNode
			? Math.max(0, Math.ceil((examMs(quizNode) - cobeSession.elapsedMs) / 60_000))
			: 0
	);
	/** Bumped to read the session again. */
	let recheck = $state(0);
	$effect(() => {
		if (!cobe || running || recheck < 0) return;
		fetchSession(quiz.id).then(
			(s) => {
				// Its time ran out before a submit: locked, recorded unfinished.
				if (s && 'expired' in s) {
					saveUnfinished(quiz.id, s.expired);
					void deleteTakes(quiz.id);
					recorded++;
					cobeSession = null;
				} else cobeSession = s;
			},
			() => (cobeSession = null)
		);
	});

	// Started, then left the exam screens: when its time ends, read the session again (the server
	// expires it: locked, recorded unfinished) instead of offering to continue.
	$effect(() => {
		if (!cobeSession || running || !quizNode) return;
		const ms = examMs(quizNode) - cobeSession.elapsedMs;
		if (ms <= 0) return; // already over and submitted: its grading is open for a retry
		const timer = setTimeout(() => recheck++, ms + 1000);
		return () => clearTimeout(timer);
	});

	async function start() {
		if (cobe) {
			starting = true;
			startFailed = '';
			try {
				cobeSession ??= await startSession(quiz.id);
			} catch (e) {
				startFailed = isLimit(e)
					? i18n.dict.cobeExam.lockedFailed
					: i18n.dict.cobeExam.submitFailed;
				return;
			} finally {
				starting = false;
			}
		}
		running = true;
		lastEngagement.record({ kind: 'exam', moduleId: data.mod.id, id: quiz.id });
	}

	function exitCobe() {
		running = false;
		cobeSession = null; // read again: it may be over (graded) or still running
	}

	// Translation help: only reading exams that have a word list (modules C, G).
	const helpLevels: WordHelpLevel[] = ['practice', 'support', 'exam'];
	let showWordHelp = $derived(!cobe && !!quizNode && hasWordHelp(quizNode.id));

	const card = 'rounded-3xl bg-surface p-5 lg:p-4 shadow-sm ring-1 shadow-overlay/5 ring-line/70';
</script>

{#if running && quizNode && cobe && cobeSession}
	<CobeRunner quiz={quizNode} session={cobeSession} onExit={exitCobe} />
{:else if running && quizNode}
	<QuizRunner quiz={quizNode} onExit={() => (running = false)} />
{:else if viewingSolution && quizNode && walkthrough}
	<Walkthrough quiz={quizNode} script={walkthrough} onBack={() => (viewingSolution = false)} />
{:else if viewingSolution && quizNode && litWalkthrough}
	<LitWalkthrough
		quiz={quizNode}
		script={litWalkthrough}
		onBack={() => (viewingSolution = false)}
	/>
{:else}
	<!-- Fits the screen above the nav (4rem below on phones, 3.5rem above on desktop):
	     only the tips scroll, so the exam's facts and the start button stay in view. -->
	<div class="flex h-[calc(100dvh-4rem)] flex-col lg:h-[calc(100dvh-3.5rem)]">
		<AppBar title={i18n.title(quiz.id)} back={examBase} />

		<main class="app-col flex min-h-0 w-full flex-1 flex-col gap-4 px-4 pt-4 pb-4 lg:gap-3 lg:pt-3">
			{#if taken && row}
				<section
					in:fly={{ y: 12, duration: 300, delay: staggerDelay(0), easing: cubicOut }}
					class="shrink-0"
				>
					<h2 class="mb-3 text-lg font-black lg:sr-only">{t.scoreboardTitle}</h2>
					<div class="grid grid-cols-3 gap-3">
						<StatTile value={String(row.best)} label={t.bestScoreLabel} />
						<StatTile value={String(row.last)} label={t.lastScoreLabel} />
						<StatTile value={String(row.percents.length)} label={t.triesLabel} />
					</div>
				</section>
			{/if}

			<section
				in:fly={{ y: 12, duration: 300, delay: staggerDelay(1), easing: cubicOut }}
				class="{card} flex min-h-0 flex-col"
			>
				<ul class="flex shrink-0 flex-wrap gap-1.5" aria-label={t.rulesTitle}>
					{#each rules as rule (rule)}
						<li
							class="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand-dark"
						>
							{rule}
						</li>
					{/each}
				</ul>
				<h2 class="mt-3 shrink-0 text-lg font-black">{taken ? t.prepAgainTitle : t.prepTitle}</h2>
				{#if !lockedUntil}
					<p class="mt-1 shrink-0 text-sm leading-relaxed text-muted">
						{taken
							? t.prepAgainDesc
							: data.mod.id === 'cobe'
								? t.prepDescCobe
								: data.mod.id === 'e' || data.mod.id === 'g'
									? t.prepDescExam
									: t.prepDesc}
					</p>
				{/if}
				<h3 class="mt-4 shrink-0 text-sm font-bold lg:mt-3">{t.tipsTitle}</h3>
				<!-- Only the tips scroll. On short screens (an iPhone SE) the closing line
				     scrolls with them, so the tips keep room. -->
				<!-- svelte-ignore a11y_no_noninteractive_tabindex (scrollable region: keyboard users scroll it) -->
				<div tabindex="0" class="mt-2 min-h-0 overflow-y-auto overscroll-contain">
					<ol class="flex list-decimal flex-col gap-1.5 ps-5 text-sm leading-relaxed lg:gap-1">
						{#each tips as tip (tip.body)}
							<li>
								{#if tip.title}<strong>{tip.title}</strong> -{/if}
								{tip.body}
							</li>
						{/each}
					</ol>
					{#if !lockedUntil}
						<p class="mt-3 hidden text-sm font-bold [@media(max-height:600px)]:block">
							{t.prepClosing}
						</p>
					{/if}
				</div>
				{#if !lockedUntil}
					<p class="mt-3 shrink-0 text-sm font-bold [@media(max-height:600px)]:hidden">
						{t.prepClosing}
					</p>
				{/if}
			</section>

			{#if showWordHelp && !lockedUntil}
				<section
					in:fly={{ y: 12, duration: 300, delay: staggerDelay(2), easing: cubicOut }}
					class="{card} flex shrink-0 flex-col gap-2"
				>
					<h2 class="text-sm font-bold">{t.wordHelpTitle}</h2>
					<Segmented
						label={t.wordHelpTitle}
						options={helpLevels.map((value) => ({ value, label: t.wordHelpLevels[value] }))}
						value={wordHelpPref.level}
						onchange={(level) => wordHelpPref.set(level)}
					/>
					<p class="text-sm leading-relaxed text-muted">{t.wordHelpHint[wordHelpPref.level]}</p>
				</section>
			{/if}

			<div
				in:fly={{ y: 12, duration: 300, delay: staggerDelay(2), easing: cubicOut }}
				class="flex shrink-0 flex-col gap-3 lg:flex-row lg:*:flex-1"
			>
				{#if quizNode && cobe && !lockedUntil}
					<div class="flex flex-col gap-3">
						{#if cobeSession}
							<p class="text-sm font-semibold text-brand-dark">
								{cobeLeft > 0
									? i18n.dict.cobeExam.continueNote(cobeLeft)
									: i18n.dict.cobeExam.timeUpNote}
							</p>
						{:else}
							<MicCheck bind:ok={micOk} />
						{/if}
						{#if startFailed}<p role="alert" class="text-sm font-semibold text-miss">
								{startFailed}
							</p>{/if}
						<Button onclick={start} disabled={starting || (!cobeSession && !micOk)}>
							{cobeSession
								? i18n.dict.cobeExam.continueButton
								: taken
									? t.retakeButton
									: i18n.dict.quiz.startButton}
						</Button>
					</div>
				{:else if quizNode}
					{#if !lockedUntil}
						<Button onclick={start}>
							{row?.inProgress
								? t.resumeButton
								: taken
									? t.retakeButton
									: i18n.dict.quiz.startButton}
						</Button>
					{/if}
					{#if !cobe}
						<!-- Open after the first submitted attempt, for exams that have a guided solution.
						     While locked, hovering or tapping the button says why (the button itself is
						     disabled, so the wrapper listens; aria-describedby keeps it readable). -->
						{@const lockedSolution = hasSolution && !taken}
						<div
							role="presentation"
							class="relative flex flex-col"
							onpointerenter={(e) => e.pointerType === 'mouse' && (solutionTip = true)}
							onpointerleave={() => (solutionTip = false)}
							onclick={() => lockedSolution && showSolutionTip()}
						>
							<Button
								variant={lockedUntil && hasSolution && taken ? 'primary' : 'secondary'}
								disabled={!hasSolution || !taken}
								describedby={lockedSolution ? 'solution-tip' : undefined}
								onclick={() => (viewingSolution = true)}
							>
								{i18n.dict.quiz.viewSolutionButton}
								{#if !hasSolution}
									<span class="rounded-full bg-accent-soft px-2.5 py-0.5 text-sm font-bold text-ink"
										>{i18n.dict.common.comingSoon}</span
									>
								{/if}
							</Button>
							{#if lockedSolution}
								<!-- A small speech bubble above the button; always in the DOM (the button's
								     description), it just fades and floats in. -->
								<span
									id="solution-tip"
									role="tooltip"
									class="pointer-events-none absolute start-1/2 bottom-full z-10 mb-2.5 w-max max-w-[90%] origin-bottom rounded-lg bg-ink px-2.5 py-1 text-center text-xs leading-snug font-semibold text-canvas shadow-md transition duration-200 ease-out motion-reduce:transition-none {solutionTip
										? '-translate-x-1/2 translate-y-0 scale-100 opacity-100'
										: '-translate-x-1/2 translate-y-1 scale-90 opacity-0'}"
								>
									{t.solutionAfterTry}
									<span
										class="absolute start-1/2 top-full -mt-1 size-2 -translate-x-1/2 rotate-45 bg-ink"
										aria-hidden="true"
									></span>
								</span>
							{/if}
						</div>
					{/if}
				{:else}
					<Button disabled>{i18n.dict.common.comingSoon}</Button>
				{/if}
			</div>
			{#if lockedUntil}
				<p class="-mt-1 shrink-0 text-center text-sm leading-relaxed font-semibold text-muted">
					{#if row?.unfinished}{t.unfinishedNote}{/if}
					{t.lockedNote(lockedWhen)}
				</p>
			{/if}
		</main>
	</div>
{/if}
