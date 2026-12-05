<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import ExamAnswerReview from './ExamAnswerReview.svelte';
	import SpeakingReview from './SpeakingReview.svelte';
	import { profile } from '$lib/profile.svelte';
	import { screensWithIds } from './screenIds';
	import type { QuizNode } from './types';
	import AnswerReview from './AnswerReview.svelte';
	import { countedIds, isScored, scoreScreen, type QuizScore } from './scoring';
	import { isAnswered } from './choice';
	import ModelAnswer from './ModelAnswer.svelte';
	import type { ExamGrade } from '$lib/feedback/types';

	let {
		quiz,
		score,
		grades = {},
		grading = false,
		answers = {},
		noGrade = false,
		onRetry,
		onBack
	}: {
		quiz: QuizNode;
		score: QuizScore;
		/** LLM grades of the open answers, by screen id. */
		grades?: Record<string, ExamGrade>;
		/** Open answers are being graded right now. */
		grading?: boolean;
		/** The submitted answers. */
		answers?: Record<string, unknown>;
		/** COBE without a Part C recording: the exam gets no grade (the Ministry's rule). */
		noGrade?: boolean;
		/** Re-grade the answers whose grading failed. */
		onRetry?: () => void;
		onBack: () => void;
	} = $props();

	const screens = $derived(
		new Map(quiz.parts.flatMap((part) => screensWithIds(part).map((e) => [e.id, e.screen])))
	);
	// Question numbers as the student saw them in the navigator.
	const numbers = $derived(
		new Map(quiz.parts.flatMap((part) => screensWithIds(part)).map((e, i) => [e.id, i + 1]))
	);
	const headline = $derived(score.total ?? score.auto);
	// COBE: the student's level picks the rubric's weights.
	const level = $derived(profile.value?.units === '5' ? '5' : '4');
	const hasSpeaking = $derived(
		score.manual.items.some((i) => screens.get(i.screenId)?.type === 'speak')
	);
	// COBE before every recording is graded: no pass / fail yet.
	const pending = $derived(hasSpeaking && !score.total && !noGrade);
	// COBE: a set is named by its part, and by its number when the part has two (Part C).
	const setLabels = $derived(
		new Map(
			quiz.parts.flatMap((part) => {
				const sets = screensWithIds(part).filter((e) => e.screen.type === 'speak');
				const title = i18n.title(`${quiz.id}.${part.id}`);
				return sets.map((e, i) => [
					e.id,
					sets.length > 1 && part.choose === undefined
						? `${title} · ${i18n.dict.cobeExam.setTab(i + 1)}`
						: title
				]);
			})
		)
	);
	const anyFailed = $derived(Object.values(grades).some((g) => g.status === 'failed'));
	// "Choose N" parts: each question that didn't count, and why (answered past N / not picked).
	const uncounted = $derived(
		new Map(
			quiz.parts.flatMap((part) => {
				if (part.choose === undefined) return [];
				const counted = countedIds(part, answers);
				return screensWithIds(part).flatMap(({ id, screen }) =>
					isScored(screen) && !counted.has(id)
						? [
								[
									id,
									isAnswered(answers[id]) ? i18n.dict.quiz.notCounted : i18n.dict.quiz.notChosen
								] as const
							]
						: []
				);
			})
		)
	);
	const uncountedOpen = $derived(
		[...uncounted].flatMap(([id, note]) => {
			const screen = screens.get(id);
			return screen && screen.type !== 'mcq' && screen.type !== 'match-definitions'
				? [{ id, note, screen }]
				: [];
		})
	);
	const closed = $derived(
		quiz.parts.flatMap((part) =>
			screensWithIds(part).flatMap(({ id, screen }) =>
				screen.type === 'mcq' || screen.type === 'match-definitions'
					? [{ id, screen, scored: scoreScreen(screen, answers[id]) }]
					: []
			)
		)
	);
</script>

<main class="app-col flex-1 overflow-y-auto px-4 pt-10 pb-12">
	<div class="flex flex-col items-center text-center">
		<span
			class="flex h-16 w-16 items-center justify-center rounded-2xl {pending
				? 'bg-line/60 text-ink/60'
				: score.passed
					? 'bg-brand-soft text-brand'
					: 'bg-miss-soft text-miss'}"
		>
			{#if score.passed && !pending && !noGrade}
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="h-8 w-8"
					aria-hidden="true"
				>
					<path d="M12 2 4 6v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6l-8-4Z" />
					<path d="m9 12 2 2 4-4" />
				</svg>
			{:else}
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="h-8 w-8"
					aria-hidden="true"
				>
					<circle cx="12" cy="12" r="9" />
					<path d="M12 8v5M12 16v.01" />
				</svg>
			{/if}
		</span>
		<h1 class="mt-4 text-2xl font-extrabold">
			{noGrade
				? i18n.dict.cobeReview.noGradeTitle
				: pending
					? i18n.dict.cobeReview.pendingTitle
					: score.passed
						? i18n.dict.quiz.passedTitle
						: i18n.dict.quiz.failedTitle}
		</h1>
		<!-- Grading finishes after the report opens: screen readers hear the final score. -->
		<div aria-live="polite">
			{#if noGrade}
				<p class="mt-3 text-sm leading-relaxed text-muted">{i18n.dict.cobeReview.noGradeNote}</p>
			{:else if headline.max > 0}
				<p class="mt-4 text-lg font-bold text-brand-dark tabular" dir="ltr">
					{headline.earned}/{headline.max}
				</p>
				<p class="mt-1 text-sm text-muted">
					{score.total ? i18n.dict.quiz.totalScoreLabel : i18n.dict.quiz.autoScoreLabel}
				</p>
			{/if}
			{#if grading}
				<p class="mt-2 text-sm font-semibold text-muted">{i18n.dict.quiz.grading}</p>
			{/if}
		</div>
	</div>

	<section class="mt-8 rounded-3xl bg-surface p-5 shadow-md ring-1 shadow-overlay/5 ring-line/70">
		<h2 class="mb-3 text-base font-bold">{i18n.dict.quiz.byPartTitle}</h2>
		<ul class="flex flex-col divide-y divide-line/70">
			{#each quiz.parts as part (part.id)}
				{@const partScore = score.byPart[part.id]}
				<li class="flex items-center justify-between py-2 text-sm first:pt-0 last:pb-0">
					<span class="font-semibold">{i18n.title(`${quiz.id}.${part.id}`)}</span>
					{#if partScore && partScore.max > 0}
						<span class="tabular" dir="ltr"
							>{pending && !partScore.auto ? '-' : partScore.earned}/{partScore.max}</span
						>
					{:else}
						<span class="text-muted">{i18n.dict.quiz.manualTitle}</span>
					{/if}
				</li>
			{/each}
		</ul>
	</section>

	{#if closed.length > 0}
		<section class="mt-6 rounded-3xl bg-surface p-5 shadow-md ring-1 shadow-overlay/5 ring-line/70">
			<h2 class="mb-3 text-base font-bold">{i18n.dict.quiz.closedAnswersTitle}</h2>
			<ul class="flex flex-col divide-y divide-line/70">
				{#each closed as c (c.id)}
					<li class="py-4 first:pt-0 last:pb-0">
						<AnswerReview
							label={i18n.dict.quiz.questionProgress(numbers.get(c.id) ?? 0, numbers.size)}
							screen={c.screen}
							answer={answers[c.id]}
							earned={c.scored.earned}
							max={c.scored.max}
							note={uncounted.get(c.id)}
						/>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	{#if score.manual.items.length > 0}
		<section class="mt-6 rounded-3xl bg-surface p-5 shadow-md ring-1 shadow-overlay/5 ring-line/70">
			<div class="mb-3 flex items-center justify-between gap-3">
				<h2 class="text-base font-bold">
					{hasSpeaking ? i18n.dict.cobeReview.title : i18n.dict.quiz.openAnswersTitle}
				</h2>
				{#if anyFailed && !grading && onRetry}
					<button
						type="button"
						class="rounded-lg border-2 border-brand px-3 py-1 text-xs font-bold text-brand"
						onclick={onRetry}>{i18n.dict.quiz.retryGrading}</button
					>
				{/if}
			</div>
			{#if hasSpeaking}
				<p class="mb-3 text-sm leading-relaxed text-muted">{i18n.dict.cobeReview.intro}</p>
			{/if}
			<ul class="flex flex-col divide-y divide-line/70">
				{#each score.manual.items as item (item.screenId)}
					{@const screen = screens.get(item.screenId)}
					{@const grade = grades[item.screenId]}
					{#if screen?.type === 'speak'}
						<SpeakingReview
							label={setLabels.get(item.screenId) ?? ''}
							prompt={screen.prompt}
							points={item.points}
							{level}
							{grade}
						/>
					{:else}
						<ExamAnswerReview
							label={grade?.kind === 'essay'
								? i18n.dict.quiz.essayLabel
								: i18n.dict.quiz.questionProgress(numbers.get(item.screenId) ?? 0, numbers.size)}
							prompt={screen && 'prompt' in screen ? String(screen.prompt) : ''}
							points={item.points}
							{grade}
							modelAnswer={screen?.type === 'writing-task' ? screen.modelAnswer : undefined}
							explanation={screen?.type === 'writing-task' ? screen.explanation : undefined}
						/>
					{/if}
				{/each}
			</ul>
		</section>
	{/if}

	{#if uncountedOpen.length > 0}
		<section class="mt-6 rounded-3xl bg-surface p-5 shadow-md ring-1 shadow-overlay/5 ring-line/70">
			<h2 class="mb-3 text-base font-bold">{i18n.dict.quiz.uncountedTitle}</h2>
			<ul class="flex flex-col divide-y divide-line/70">
				{#each uncountedOpen as u (u.id)}
					{@const text = answers[u.id]}
					<li class="flex flex-col gap-2 py-4 first:pt-0 last:pb-0">
						<div class="flex items-baseline justify-between gap-3">
							<span class="text-sm font-bold">
								{i18n.dict.quiz.questionProgress(numbers.get(u.id) ?? 0, numbers.size)}
							</span>
							<span class="text-xs font-semibold text-muted">{u.note}</span>
						</div>
						{#if 'prompt' in u.screen}
							<p class="text-sm text-muted" dir="ltr">{String(u.screen.prompt)}</p>
						{/if}
						{#if typeof text === 'string' && text.trim()}
							<p class="rounded-xl border border-line bg-canvas p-3 text-sm" dir="ltr">{text}</p>
						{/if}
						{#if u.screen.type === 'writing-task'}
							<ModelAnswer modelAnswer={u.screen.modelAnswer} explanation={u.screen.explanation} />
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<div class="mt-8">
		<Button onclick={onBack}>{i18n.dict.quiz.backToQuizzes}</Button>
	</div>
</main>
