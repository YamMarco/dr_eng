<script lang="ts">
	// A COBE exam, part by part like the real one: Part A (pick one of two topics), B, then C (the
	// clip and two sets). Moving on locks the part. Each set's recordings stay on this device and
	// the newest is copied to the cloud, so leaving and coming back (any device) continues on the
	// server's clock. Submit: pick a recording per set -> graded (cobe/run) -> the exam report.
	// Time's up: a take in progress is kept, the newest take of each set is submitted.
	import { onDestroy, onMount, untrack } from 'svelte';
	import { beforeNavigate } from '$app/navigation';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { trapFocus } from '$lib/focusTrap';
	import AppBar from '$lib/components/AppBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import Sheet from '$lib/components/Sheet.svelte';
	import Video from '$lib/lesson-screens/Video.svelte';
	import QuizTimer from '$lib/quiz/QuizTimer.svelte';
	import QuizReport from '$lib/quiz/QuizReport.svelte';
	import Md from '$lib/components/Md.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { profile } from '$lib/profile.svelte';
	import { cobeRubric } from '$lib/content/rubrics';
	import { gradeSpeaking } from '$lib/feedback/speaking';
	import type { ExamGrade, SpeakingVerdict } from '$lib/feedback/types';
	import { ApiError, isLimit } from '$lib/api';
	import { applyGrades, scoreQuiz, type QuizScore } from '$lib/quiz/scoring';
	import { saveAttempt } from '$lib/quiz/progress';
	import type { QuizNode } from '$lib/quiz/types';
	import { createScreenMode } from '$lib/lesson-screens/mode.svelte';
	import CobeSet from './CobeSet.svelte';
	import CobeChoose from './CobeChoose.svelte';
	import { debugStore } from '$lib/debug.svelte';
	import { CobeRun } from './run.svelte';
	import type { CobeSessionView } from './types';

	let {
		quiz,
		session,
		onExit,
		preview = false
	}: {
		quiz: QuizNode;
		session: CobeSessionView;
		onExit: () => void;
		/** The editor's try: runs in memory only and ends at the submit. */
		preview?: boolean;
	} = $props();

	// The clip screen reads the mode (quiz: no lesson badge or score).
	createScreenMode('quiz');

	const t = $derived(i18n.dict.cobeExam);
	const level = profile.value?.units === '5' ? '5' : '4';
	const minSeconds = cobeRubric.deductions.minSeconds;
	const run = untrack(() => new CobeRun(quiz, session, preview));
	onDestroy(() => run.destroy());

	let stage = $state<'exam' | 'choose' | 'report'>('exam');
	/** In a part: 'pick' (Part A's topics), 'clip' (Part C's video) or a set id. */
	let view = $state('');
	let chosen = $state<Record<string, number>>({});
	let busy = $state(false);
	let failed = $state(false);
	let sheet = $state<'' | 'next' | 'switch' | 'submit' | 'exit'>('');
	let setPanel = $state<{ flush: () => Promise<void> } | null>(null);

	// The report.
	let score = $state<QuizScore | null>(null);
	let grades = $state<Record<string, ExamGrade>>({});
	let grading = $state(false);
	let noGrade = $state(false);
	let answers = $state<Record<string, unknown>>({});
	let submittedAt = 0;

	const part = $derived(quiz.parts[run.part]);
	const partSets = $derived(run.setsOf(run.part));
	// A stored clip file plays through the session's short-lived link.
	const clip = $derived.by(() => {
		const video = part.screens.find((s) => s.type === 'video');
		if (video?.type !== 'video') return undefined;
		const link = (path?: string) => (path && session.clips?.[path]) || path;
		return { ...video, src: link(video.src), captions: link(video.captions) };
	});
	const isLast = $derived(run.part === quiz.parts.length - 1);
	const currentSet = $derived(partSets.find((s) => s.id === view));
	// Sets of this part the student can record (Part A: the chosen topic only).
	const recordable = $derived(run.answerSets.filter((s) => s.partIndex === run.part));
	const partEmpty = $derived(recordable.every((s) => !run.takes[s.id]?.length));

	function openPart() {
		if (run.part === 0 && part.choose !== undefined) view = run.topic ?? 'pick';
		else view = clip ? 'clip' : (partSets[0]?.id ?? '');
	}
	openPart();

	// The clock: from the server's start, on this device's time.
	/** Debug panel: moves the clock. */
	let skewMs = 0;
	const left = () => Math.max(0, Math.round((run.endsAt + skewMs - Date.now()) / 1000));
	let remaining = $state(left());
	const warning = $derived(remaining <= (quiz.options.warnAtMinutes ?? 5) * 60);
	const tick = setInterval(() => {
		remaining = left();
		if (remaining === 0) void timeUp();
	}, 250);
	onDestroy(() => clearInterval(tick));

	onMount(async () => {
		await run.load();
		if (remaining === 0) void timeUp();
	});

	/** Back on the page this long after the end: the student was away, the attempt is unfinished. */
	const LATE_MS = 30_000;

	async function timeUp() {
		if (stage === 'report' || busy) return;
		// Away (another app or tab) when the time ran out: decided once they're back.
		if (document.hidden) return;
		clearInterval(tick);
		// Back too late: not submitted. The exam page reads the session again: expired, locked.
		if (Date.now() > run.endsAt + skewMs + LATE_MS) return onExit();
		await setPanel?.flush();
		sheet = '';
		chosen = Object.fromEntries(
			run.answerSets.flatMap((s) => {
				const take = run.latest(s.id);
				return take ? [[s.id, take.id]] : [];
			})
		);
		void submit();
	}

	const move = (work: Promise<void>) => work.catch((e) => console.warn('cobe session move:', e));

	function confirmNext() {
		sheet = '';
		void move(run.nextPart());
		openPart();
	}

	function pick(setId: string) {
		if (run.topic && run.topic !== setId && run.takes[run.topic]?.length) {
			pendingTopic = setId;
			sheet = 'switch';
			return;
		}
		void move(run.pickTopic(setId));
		view = setId;
	}
	let pendingTopic = '';
	function confirmSwitch() {
		sheet = '';
		void move(run.pickTopic(pendingTopic));
		view = pendingTopic;
	}

	function toChoose() {
		chosen = Object.fromEntries(
			run.answerSets.flatMap((s) => {
				const take = run.latest(s.id);
				return take ? [[s.id, take.id]] : [];
			})
		);
		stage = 'choose';
	}

	/** One set's grade from the AI's verdict, or 0 by rule (missing, under 20 s), or failed. */
	function gradeOf(
		setId: string,
		verdict: SpeakingVerdict | null | undefined,
		limit = false
	): ExamGrade {
		const set = run.sets.find((s) => s.id === setId)!;
		const seconds = run.takes[setId]?.find((x) => x.id === chosen[setId])?.seconds ?? 0;
		const input = { level, part: set.part, points: set.points, seconds } as const;
		if (seconds < minSeconds)
			return gradeSpeaking(cobeRubric, input, {
				bands: { topic: 'none', delivery: 'none', vocabulary: 'none', language: 'none' },
				answeredAll: false
			});
		if (!verdict)
			return {
				kind: 'speaking',
				status: 'failed',
				limit,
				earned: 0,
				max: set.points,
				text: '',
				marks: [],
				seconds: Math.round(seconds)
			};
		const { judgement, ...ai } = verdict;
		return { ...gradeSpeaking(cobeRubric, input, judgement), ai };
	}

	function persist() {
		if (!score) return;
		saveAttempt({
			quizId: quiz.id,
			startedAt: run.attempt,
			submittedAt,
			answers: $state.snapshot(answers),
			score: $state.snapshot(score),
			grades: $state.snapshot(grades)
		});
	}

	function fold(results: Record<string, SpeakingVerdict | null>, limit = false) {
		for (const set of run.answerSets) grades[set.id] = gradeOf(set.id, results[set.id], limit);
		const auto = scoreQuiz(quiz, answers);
		// A counted set with no grade yet (Part A with no topic picked): 0.
		for (const item of auto.manual.items) grades[item.screenId] ??= gradeOf(item.screenId, null);
		score = applyGrades(quiz, auto, grades);
		persist();
	}

	async function submit() {
		sheet = '';
		if (preview) return onExit();
		busy = true;
		failed = false;
		let ids: string[];
		try {
			ids = await run.prepare($state.snapshot(chosen), minSeconds);
		} catch {
			busy = false;
			failed = true;
			stage = 'choose';
			return;
		}
		submittedAt = Date.now();
		answers = Object.fromEntries(
			run.answerSets.flatMap((s) => {
				const take = run.takes[s.id]?.find((x) => x.id === chosen[s.id]);
				return take ? [[s.id, { seconds: Math.round(take.seconds) }]] : [];
			})
		);
		noGrade = run.answerSets.filter((s) => s.part === 'C').every((s) => !answers[s.id]);
		stage = 'report';
		busy = false;
		score = scoreQuiz(quiz, answers);
		await gradeIds(ids);
	}

	async function gradeIds(ids: string[]) {
		grading = true;
		try {
			fold(await run.grade(ids, level));
		} catch (e) {
			fold({}, isLimit(e));
			if (!(e instanceof ApiError)) console.warn('cobe grading:', e);
		} finally {
			grading = false;
		}
	}

	function retry() {
		void gradeIds(
			Object.keys(grades).filter((id) => grades[id].status === 'failed' && answers[id])
		);
	}

	// The debug panel's view of this exam (DebugTooltip): jump to a part or the submit screen
	// (local only: the server's session follows the normal "next part"), fake takes, the clock.
	$effect(() =>
		debugStore.attach({
			get steps() {
				return [
					...quiz.parts.map((p) => ({ label: i18n.title(`${quiz.id}.${p.id}`) })),
					{ label: 'בחירת הקלטות' }
				];
			},
			get current() {
				return stage === 'exam' ? run.part : quiz.parts.length;
			},
			go(i) {
				if (stage === 'report') return;
				if (i >= quiz.parts.length) return toChoose();
				stage = 'exam';
				run.part = i;
				openPart();
			},
			finish: {
				label: 'הגשה ודוח',
				run: () => {
					if (stage === 'report' || busy) return;
					toChoose();
					void submit();
				}
			},
			get extras() {
				const noSet = stage !== 'exam' || !currentSet;
				return [
					{ label: 'הקלטה מדומה 15ש׳', run: () => fakeTake(15), disabled: noSet },
					{ label: 'הקלטה מדומה 65ש׳', run: () => fakeTake(65), disabled: noSet },
					{ label: '5 דק׳ לסוף', run: () => setClock(5 * 60) },
					{ label: '10ש׳ לסוף', run: () => setClock(10) }
				];
			}
		})
	);
	/** A silent take: tests the flow; grading it fails (or scores 0 under 20 s). */
	function fakeTake(seconds: number) {
		if (!currentSet) return;
		const blob = new Blob([new Uint8Array(2048)], { type: 'audio/webm' });
		void run.addTake(currentSet.id, blob, seconds);
	}
	function setClock(secondsLeft: number) {
		skewMs = Date.now() + secondsLeft * 1000 - run.endsAt;
		remaining = left();
	}

	beforeNavigate((navigation) => {
		if (stage === 'report') return;
		navigation.cancel();
		if (navigation.type !== 'leave') sheet = 'exit';
	});
</script>

{#snippet timer()}
	<QuizTimer seconds={remaining} {warning} />
{/snippet}

<div
	role="dialog"
	aria-modal="true"
	aria-label={i18n.title(quiz.id)}
	tabindex="-1"
	{@attach trapFocus}
	class="fixed inset-0 z-50 flex flex-col overscroll-none bg-canvas outline-none"
>
	{#if stage === 'report' && score}
		<QuizReport
			{quiz}
			{score}
			{grades}
			{grading}
			{answers}
			{noGrade}
			onRetry={retry}
			onBack={onExit}
		/>
	{:else}
		<AppBar
			title={stage === 'choose' ? '' : t.partOf(run.part + 1, quiz.parts.length)}
			onback={() => (preview ? onExit() : (sheet = 'exit'))}
			backLabel={i18n.dict.quiz.exitLabel}
			overlay={timer}
		/>

		<main
			class="app-col flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 pt-3 pb-6"
		>
			{#if stage === 'choose'}
				<div in:fly={{ y: 10, duration: 200, easing: cubicOut }}>
					{#if failed}
						<p
							role="alert"
							class="mb-3 rounded-xl bg-miss-soft px-3 py-2 text-sm font-semibold text-miss"
						>
							{t.submitFailed}
						</p>
					{/if}
					<CobeChoose {run} bind:chosen />
				</div>
			{:else}
				{#key run.part}
					<div in:fly={{ x: -16, duration: 200, easing: cubicOut }}>
						<h2 class="text-base font-bold">{i18n.title(`${quiz.id}.${part.id}`)}</h2>
						{#if part.instructionsHe}
							<p class="mt-1 text-sm leading-relaxed text-muted">{part.instructionsHe}</p>
						{/if}

						{#if clip && partSets.length}
							<div role="tablist" class="mt-3 flex gap-1.5">
								{#each ['clip', ...partSets.map((s) => s.id)] as id, i (id)}
									<button
										type="button"
										role="tab"
										aria-selected={view === id}
										onclick={() => (view = id)}
										class="min-h-10 rounded-full px-4 text-sm font-semibold transition active:scale-95 {view ===
										id
											? 'bg-brand text-white'
											: 'bg-accent-soft text-ink/80'}"
									>
										{i === 0 ? t.clipTab : t.setTab(i)}
									</button>
								{/each}
							</div>
						{/if}

						<div class="mt-4">
							{#if view === 'pick'}
								<h3 class="text-sm font-bold">{t.pickTitle}</h3>
								<p class="mt-1 text-sm text-muted">{t.pickNote}</p>
								<div class="mt-3 flex flex-col gap-3">
									{#each partSets as set (set.id)}
										<div class="rounded-2xl bg-surface p-4 ring-1 ring-line/70">
											<div class="text-base leading-relaxed" dir="ltr">
												<Md block text={set.prompt} />
											</div>
											<Button
												variant={run.topic === set.id ? 'primary' : 'secondary'}
												onclick={() => pick(set.id)}
											>
												{t.pickButton}
											</Button>
										</div>
									{/each}
								</div>
							{:else if view === 'clip' && clip}
								<Video screen={clip} onAdvance={() => (view = partSets[0]?.id ?? 'clip')} />
							{:else if currentSet}
								{#key currentSet.id}
									<CobeSet
										bind:this={setPanel}
										set={currentSet}
										takes={run.takes[currentSet.id]}
										saving={!!run.uploading[currentSet.id]}
										onTake={(blob, seconds) => void run.addTake(currentSet.id, blob, seconds)}
									/>
								{/key}
								{#if run.part === 0 && part.choose !== undefined}
									<button
										type="button"
										onclick={() => (view = 'pick')}
										class="mt-4 min-h-10 rounded-lg px-2 text-sm font-semibold text-brand underline underline-offset-2"
									>
										{t.switchTopic}
									</button>
								{/if}
							{/if}
						</div>
					</div>
				{/key}
			{/if}
		</main>

		<div class="sticky bottom-0 border-t border-line/70 bg-canvas/90 px-4 py-3 backdrop-blur">
			<div class="app-col flex flex-col gap-2">
				{#if stage === 'choose'}
					<Button onclick={() => (sheet = 'submit')} disabled={busy}>
						{busy ? t.submitting : t.submit}
					</Button>
				{:else if isLast}
					<Button onclick={toChoose}>{t.toSubmit}</Button>
				{:else}
					<Button onclick={() => (sheet = 'next')}>{t.nextPart}</Button>
				{/if}
			</div>
		</div>

		<Sheet
			open={sheet === 'next'}
			onclose={() => (sheet = '')}
			title={t.nextTitle}
			description={partEmpty ? `${t.nextDesc} ${t.nextEmpty}` : t.nextDesc}
		>
			<Button onclick={confirmNext}>{t.nextConfirm}</Button>
			<Button variant="ghost" onclick={() => (sheet = '')}>{t.cancel}</Button>
		</Sheet>
		<Sheet
			open={sheet === 'switch'}
			onclose={() => (sheet = '')}
			title={t.switchTitle}
			description={t.switchDesc}
		>
			<Button onclick={confirmSwitch}>{t.switchConfirm}</Button>
			<Button variant="ghost" onclick={() => (sheet = '')}>{t.cancel}</Button>
		</Sheet>
		<Sheet
			open={sheet === 'submit'}
			onclose={() => (sheet = '')}
			title={t.submitTitle}
			description={t.submitDesc}
		>
			<Button onclick={submit}>{t.submitConfirm}</Button>
			<Button variant="ghost" onclick={() => (sheet = '')}>{t.cancel}</Button>
		</Sheet>
		<Sheet
			open={sheet === 'exit'}
			onclose={() => (sheet = '')}
			title={t.exitTitle}
			description={t.exitDesc}
		>
			<Button onclick={onExit}>{t.exitConfirm}</Button>
			<Button variant="ghost" onclick={() => (sheet = '')}>{t.exitCancel}</Button>
		</Sheet>
	{/if}
</div>
