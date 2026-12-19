<script lang="ts">
	import { trapFocus } from '$lib/focusTrap';
	import { setContext, tick, untrack } from 'svelte';
	import { beforeNavigate } from '$app/navigation';
	import { fly } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { SvelteMap, SvelteSet } from 'svelte/reactivity';
	import { PASSAGE_MARKS, type PassageMarksStore } from '$lib/lesson-screens/passageMarks';
	import { MediaQuery } from 'svelte/reactivity';
	import { BookOpen, ChevronLeft } from '@lucide/svelte';
	import AppBar from '$lib/components/AppBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import Sheet from '$lib/components/Sheet.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { screenComponents } from '$lib/lesson-screens/registry';
	import { optionOrder } from '$lib/lesson-screens/shuffle';
	import { createScreenMode } from '$lib/lesson-screens/mode.svelte';
	import { createLessonScore } from '$lib/lesson-screens/score.svelte';
	import { createLessonSession } from '$lib/lesson-screens/session.svelte';
	import { provideQuizAnswerSlot, type QuizAnswerSlot } from './answers.svelte';
	import { screensWithIds } from './screenIds';
	import { debugStore } from '$lib/debug.svelte';
	import { applyGrades, countedIds, isScored, scoreQuiz, type QuizScore } from './scoring';
	import { isAnswered } from './choice';
	import { gradeExam } from '$lib/feedback/gradeExam';
	import type { ExamGrade } from '$lib/feedback/types';
	import { clearInProgress, saveAttempt, saveInProgress } from './progress';
	import QuizReport from './QuizReport.svelte';
	import QuizTimer from './QuizTimer.svelte';
	import QuestionNavigator from './QuestionNavigator.svelte';
	import PassageBody from '$lib/lesson-screens/PassageBody.svelte';
	import MarkerBar from '$lib/lesson-screens/MarkerBar.svelte';
	import { MarkerTool, PASSAGE_MARKER } from '$lib/lesson-screens/markerTool.svelte';
	import type { QuizNode } from './types';
	import { WORD_HELP, type WordHelpContext } from '$lib/quiz/wordHelp/context';
	import { wordSpansFor } from '$lib/quiz/wordHelp/words';
	import { wordHelpPref } from '$lib/wordHelpPref.svelte';
	import { screenContext } from '$lib/screenContext.svelte';

	let {
		quiz,
		onExit,
		// Content-edit "play from here": jumps straight to a screen and skips
		// resume/progress/attempt persistence entirely, so testing an in-progress
		// edit never touches (or gets confused by) a real student's saved
		// progress for the same quiz id.
		preview = false,
		startPartIndex = 0,
		startScreenIndex = 0
	}: {
		quiz: QuizNode;
		onExit: () => void;
		preview?: boolean;
		startPartIndex?: number;
		startScreenIndex?: number;
	} = $props();

	// Screens read `mode` via context to skip the check/feedback step and
	// record straight into the answers bag instead of the lesson score.
	createScreenMode('quiz');
	// Defensive: any existing screen type that unconditionally calls
	// getLessonScore()/getLessonSession() (not yet made quiz-mode-aware)
	// still finds a context here instead of throwing. total=0 keeps
	// ScoreBadge from rendering anything.
	createLessonScore(0);
	createLessonSession();

	const startedAt = Date.now();

	// Parts are a cosmetic grouping only (section headings + scoring buckets) -
	// the student plays through every screen from every part as one continuous
	// sequence, and can jump to any of them from the navigator.
	let allEntries = $derived(
		quiz.parts.flatMap((part, pi) =>
			screensWithIds(part).map((entry, ei) => ({
				...entry,
				partIndex: pi,
				isFirstOfPart: ei === 0
			}))
		)
	);
	function entryIndexFor(partIdx: number, screenIdx: number): number {
		let index = 0;
		for (let i = 0; i < partIdx; i++) index += screensWithIds(quiz.parts[i]).length;
		return index + screenIdx;
	}

	const answers = $state<Record<string, unknown>>({});
	let entryIndex = $state(untrack(() => entryIndexFor(startPartIndex, startScreenIndex)));
	let submitted = $state(false);
	let score = $state<QuizScore | null>(null);
	// Open answers (writing tasks) are LLM-graded after submit; see feedback/gradeExam.
	let autoScore: QuizScore | null = null;
	let grades = $state<Record<string, ExamGrade>>({});
	let grading = $state(false);
	let submittedAt = 0;
	let showExitPrompt = $state(false);
	let footerDisabled = $state(false);
	// Screens still write to this (their own two-phase label), but the quiz
	// footer's visible text is computed below instead - a screen doesn't know
	// about parts or "submit" vs "next".
	let screenLabel = $state('');
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	let screenInstance = $state<any>(null);
	let direction = $state(1);

	let currentEntry = $derived(allEntries[entryIndex]);

	// Feedback reports name the screen the student is on.
	$effect(() => {
		if (!currentEntry) return;
		screenContext.label = `${quiz.id} · ${currentEntry.id}`;
		return () => (screenContext.label = '');
	});
	let currentPart = $derived(currentEntry ? quiz.parts[currentEntry.partIndex] : quiz.parts[0]);
	let isLastScreen = $derived(entryIndex === allEntries.length - 1);
	let ScreenComponent = $derived(
		currentEntry ? screenComponents[currentEntry.screen.type] : undefined
	);

	// The passage a question belongs to: the nearest `passage` screen before
	// it in the same part. Shown beside the question (pinned on wide screens,
	// collapsible on phones) so the student never has to navigate away from
	// the text to answer. Its index keys the panel, so highlights survive
	// moving between that passage's questions.
	function passageIndexOf(index: number): number {
		const here = allEntries[index];
		if (!here || here.screen.type === 'passage') return -1;
		for (let i = index - 1; i >= 0; i--) {
			const entry = allEntries[i];
			if (entry.partIndex !== here.partIndex) return -1;
			if (entry.screen.type === 'passage') return i;
		}
		return -1;
	}
	let passageEntryIndex = $derived(passageIndexOf(entryIndex));
	let activePassage = $derived.by(() => {
		const screen = allEntries[passageEntryIndex]?.screen;
		return screen?.type === 'passage' ? screen : undefined;
	});
	// Reading mode, on every screen size: the passage alone and larger (the question is hidden,
	// not unmounted). In modules C and G every passage opens in it (those exams start by
	// reading); in the others a question opens first. The book button, "next" or any other
	// navigator item switches it. `readFlipped` holds the passages whose mode differs from that
	// default.
	const readFlipped = new SvelteSet<number>();
	const wide = new MediaQuery('min-width: 1024px');
	const readFirst = !preview && /^[cg]$/i.test(quiz.module);
	function readingAt(passageIndex: number) {
		return passageIndex >= 0 && readFirst !== readFlipped.has(passageIndex);
	}
	function setReading(passageIndex: number, on: boolean) {
		if (passageIndex < 0 || readingAt(passageIndex) === on) return;
		if (readFlipped.has(passageIndex)) readFlipped.delete(passageIndex);
		else readFlipped.add(passageIndex);
	}
	let focused = $derived(readingAt(passageEntryIndex));
	// Where the student stopped reading each passage (the page's scroll, which on a phone is
	// the passage's own), so the book button returns to the same line. A plain cache.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const readScroll = new Map<number, number>();
	let mainEl = $state<HTMLElement>();
	function rememberReadScroll() {
		if (focused && passageEntryIndex >= 0 && mainEl)
			readScroll.set(passageEntryIndex, mainEl.scrollTop);
	}
	// Entering reading mode returns to the remembered line; any question starts at its top.
	$effect(() => {
		const el = mainEl;
		const at = focused ? (readScroll.get(passageEntryIndex) ?? 0) : 0;
		void entryIndex;
		if (el) tick().then(() => (el.scrollTop = at));
	});
	// Side by side, the passage can shrink to a slim rail so the question gets the room.
	// Kept across questions (and passages) for the whole sitting.
	let passageMin = $state(false);
	// The two-pane frame; xl+ widens it so the passage text can grow.
	const FRAME = 'lg:max-w-5xl xl:max-w-7xl';

	// Highlights per passage, shared by its own screen and the in-question panel.
	setContext<PassageMarksStore>(PASSAGE_MARKS, new SvelteMap());
	// The touch marker's tool, shared by its bar (in the strip above) and the passage text.
	const marker = new MarkerTool();
	setContext(PASSAGE_MARKER, marker);
	const touch = new MediaQuery('pointer: coarse');
	// Translation help (modules C, G), fixed for this attempt: the level chosen on the start screen.
	setContext<WordHelpContext>(
		WORD_HELP,
		untrack(() => wordSpansFor(quiz.id, wordHelpPref.level))
	);

	let showNavigator = $derived(quiz.options.showNavigator ?? true);
	let hasNavigator = $derived(showNavigator && allEntries.length > 1);
	let answeredIndices = $derived(
		new Set(allEntries.flatMap((entry, i) => (isAnswered(answers[entry.id]) ? [i] : [])))
	);

	// "Choose N" parts (QuizPart.choose): every question stays open; the first N answered count.
	let choiceParts = $derived(
		quiz.parts.map((part) => {
			if (part.choose === undefined) return undefined;
			const ids = screensWithIds(part).flatMap(({ id, screen }) => (isScored(screen) ? [id] : []));
			const answered = ids.filter((id) => isAnswered(answers[id])).length;
			return {
				n: part.choose,
				total: ids.length,
				answered,
				ids,
				counted: countedIds(part, answers)
			};
		})
	);
	let currentChoice = $derived(currentEntry ? choiceParts[currentEntry.partIndex] : undefined);
	let choiceIndices = $derived(
		new Set(
			allEntries.flatMap((entry, i) =>
				choiceParts[entry.partIndex]?.ids.includes(entry.id) ? [i] : []
			)
		)
	);
	// Won't count: answered past N, or left open in a part that already has N answers.
	let uncountedIndices = $derived(
		new Set(
			[...choiceIndices].filter((i) => {
				const c = choiceParts[allEntries[i].partIndex]!;
				return answeredIndices.has(i) ? !c.counted.has(allEntries[i].id) : c.answered >= c.n;
			})
		)
	);
	let currentUncounted = $derived(
		answeredIndices.has(entryIndex) && uncountedIndices.has(entryIndex)
	);
	// Bumped by "clear answer": remounts the screen so it drops its own copy of the answer.
	let clearCount = $state(0);
	function clearAnswer() {
		if (!currentEntry) return;
		delete answers[currentEntry.id];
		clearCount += 1;
	}
	// A choice question may be left unanswered: Next skips it.
	let canSkip = $derived(!!currentChoice?.ids.includes(currentEntry?.id ?? ''));
	let passageIndices = $derived(
		new Set(allEntries.flatMap((entry, i) => (entry.screen.type === 'passage' ? [i] : [])))
	);
	// The passage is read in reading mode (or beside its questions on lg+), so its standalone
	// screen is skipped in navigation and hidden from the navigator, on every screen size.
	let hiddenIndices = $derived(passageIndices);
	let quizHasPassage = $derived(passageIndices.size > 0);
	// Runs before the DOM updates, so a skipped passage never flashes.
	$effect.pre(() => {
		if (!hiddenIndices?.has(entryIndex)) return;
		const forward = untrack(() => direction) > 0 || entryIndex === 0;
		let i = entryIndex;
		while (hiddenIndices.has(i)) i += forward ? 1 : -1;
		if (i < 0) i = entryIndex + 1;
		if (i < allEntries.length) entryIndex = i;
	});
	let partBreaks = $derived(
		new Set(allEntries.flatMap((entry, i) => (entry.isFirstOfPart ? [i] : [])))
	);

	let showTimer = $derived(quiz.options.showTimer ?? quiz.options.durationMinutes !== undefined);
	// One-time read: durationMinutes is a fixed prop for this runner's lifetime.
	let remainingSeconds = $state(untrack(() => (quiz.options.durationMinutes ?? 0) * 60));
	let timerWarning = $derived(remainingSeconds <= (quiz.options.warnAtMinutes ?? 5) * 60);
	let timerLabel = $derived(quiz.options.showTimerLabel ? i18n.dict.quiz.timeLeftLabel : undefined);

	let footerLabel = $derived(
		isLastScreen ? i18n.dict.quiz.submitButton : i18n.dict.quiz.nextButton
	);

	// MCQ options are shuffled once per sitting, so "the answer is usually the first"
	// can't be learned; answers stay authored indices, so scoring and review don't change.
	// A plain cache: written once per screen, never rendered.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	const optionOrders = new Map<string, number[]>();
	const slot: QuizAnswerSlot = {
		get id() {
			return currentEntry?.id ?? '';
		},
		get() {
			return answers[currentEntry?.id ?? ''];
		},
		set(value: unknown) {
			if (currentEntry) answers[currentEntry.id] = value;
		},
		optionOrder(n: number) {
			const id = currentEntry?.id ?? '';
			let order = optionOrders.get(id);
			if (order?.length !== n) optionOrders.set(id, (order = optionOrder(n)));
			return order;
		}
	};
	provideQuizAnswerSlot(slot);

	function submit() {
		if (submitted) return;
		autoScore = scoreQuiz(quiz, $state.snapshot(answers));
		score = autoScore;
		submitted = true;
		submittedAt = Date.now();
		persist(); // saved before grading too, so closing the page mid-grading keeps the attempt
		void gradeOpen();
	}

	/** Grades the open answers (all, or only `ids` on a retry) and folds them into the score. */
	async function gradeOpen(ids?: Set<string>) {
		if (!autoScore || autoScore.manual.items.length === 0) return;
		grading = true;
		try {
			const exam = { quizId: quiz.id, attempt: submittedAt };
			const fresh = await gradeExam(quiz, $state.snapshot(answers), exam, ids);
			grades = { ...grades, ...fresh };
			score = applyGrades(quiz, autoScore, grades);
			persist();
		} finally {
			grading = false; // never stuck on "checking..."
		}
	}

	function retryGrading() {
		void gradeOpen(new Set(Object.keys(grades).filter((id) => grades[id].status === 'failed')));
	}

	function persist() {
		if (preview || !score) return;
		saveAttempt({
			quizId: quiz.id,
			startedAt,
			submittedAt,
			answers: { ...answers },
			score,
			grades: $state.snapshot(grades)
		});
	}

	function advance() {
		direction = 1;
		if (!isLastScreen) {
			entryIndex += 1;
		} else {
			submit();
		}
	}

	function jump(index: number) {
		if (index === entryIndex) return;
		if (index > entryIndex && quiz.options.allowSkip === false) return;
		if (index < entryIndex && quiz.options.allowBackWithinPart === false) return;
		direction = index > entryIndex ? 1 : -1;
		entryIndex = index;
	}

	// The book button outside a passage's questions (e.g. in the vocabulary part): back to the
	// first question of the nearest passage at or before here (else the first one), reading mode on.
	function goToPassage() {
		const all = [...passageIndices].sort((a, b) => a - b);
		const passage = [...all].reverse().find((i) => i <= entryIndex) ?? all[0];
		if (passage === undefined) return;
		let target = passage + 1;
		while (passageIndices.has(target)) target += 1;
		if (target >= allEntries.length) return;
		setReading(passageIndexOf(target), true);
		jump(target);
	}

	// The debug panel's view of this exam (DebugTooltip): jump to any question, ignoring the
	// exam's navigation rules, or submit now.
	$effect(() => {
		if (preview) return;
		return debugStore.attach({
			get steps() {
				return allEntries.map((e, i) => ({
					label: `${i + 1} · ${e.screen.type}`,
					group: i18n.title(`${quiz.id}.${quiz.parts[e.partIndex].id}`)
				}));
			},
			get current() {
				return entryIndex;
			},
			go(i) {
				if (submitted) return;
				direction = i < entryIndex ? -1 : 1;
				entryIndex = Math.max(0, Math.min(i, allEntries.length - 1));
			},
			finish: { label: 'הגשה ודוח', run: () => !submitted && submit() }
		});
	});

	// Runs once, since durationMinutes is a fixed prop.
	// The interval checks `submitted` itself each tick rather than the effect
	// depending on it, so a manual submit just lets the next tick stop it.
	$effect(() => {
		const minutes = quiz.options.durationMinutes;
		if (!minutes) return;
		const startSeconds = untrack(() => remainingSeconds);
		const endsAt = Date.now() + startSeconds * 1000;
		const interval = setInterval(() => {
			if (submitted) {
				clearInterval(interval);
				return;
			}
			const left = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
			remainingSeconds = left;
			if (left === 0) {
				clearInterval(interval);
				submit();
			}
		}, 250);
		return () => clearInterval(interval);
	});

	// An exam can't be resumed: leaving it loses the answers. This marker only
	// drives the "unfinished exam" badge (the tab was closed mid-exam) until the next
	// attempt is submitted (saveAttempt clears it) or the exit is confirmed.
	$effect(() => {
		if (preview || submitted) return;
		saveInProgress({ quizId: quiz.id, startedAt });
	});

	function requestExit() {
		showExitPrompt = true;
	}

	function confirmExit() {
		clearInProgress(quiz.id);
		onExit();
	}

	// Back (the phone's back gesture too) or a link mid-exam asks first, like the exit
	// button; closing the tab gets the browser's own "leave?" warning.
	beforeNavigate((navigation) => {
		if (preview || submitted) return;
		navigation.cancel();
		if (navigation.type !== 'leave') showExitPrompt = true;
	});
</script>

<!-- The touch marker: one pen in the part's row (the passage can't be selected by touch).
     Only while the passage is on screen. -->
{#snippet markerBar()}
	{#if touch.current && activePassage && (focused || wide.current)}
		<MarkerBar {marker} />
	{/if}
{/snippet}

{#snippet navigator()}
	<QuestionNavigator
		total={allEntries.length}
		currentIndex={entryIndex}
		answered={answeredIndices}
		onJump={(i) => {
			// Reading mode is only a peek at the passage: any other item leaves it.
			setReading(passageEntryIndex, false);
			setReading(passageIndexOf(i), false);
			jump(i);
		}}
		style={quiz.options.navigatorStyle ?? 'numbers'}
		{passageIndices}
		{hiddenIndices}
		{partBreaks}
		choice={choiceIndices}
		bubble={currentChoice && currentChoice.n < currentChoice.total
			? { answered: currentChoice.answered, total: currentChoice.n }
			: undefined}
		uncounted={uncountedIndices}
	/>
{/snippet}

{#snippet barTimer()}
	<QuizTimer seconds={remainingSeconds} warning={timerWarning} label={timerLabel} />
{/snippet}

<div
	role="dialog"
	aria-modal="true"
	aria-label={i18n.title(quiz.id)}
	tabindex="-1"
	{@attach trapFocus}
	class="fixed inset-0 z-50 flex flex-col overscroll-none bg-canvas outline-none"
>
	{#if submitted && score}
		<QuizReport
			{quiz}
			{score}
			{grades}
			{grading}
			{answers}
			onRetry={retryGrading}
			onBack={onExit}
		/>
	{:else}
		<!-- No exam title: it tells the student nothing mid-exam and clips on a phone.
		     The bar holds the question navigator, or a plain count when there is none. -->
		<AppBar
			title={!showNavigator && allEntries.length > 1
				? i18n.dict.quiz.questionProgress(entryIndex + 1, allEntries.length)
				: ''}
			onback={requestExit}
			backLabel={i18n.dict.quiz.exitLabel}
			overlay={showTimer ? barTimer : undefined}
		></AppBar>

		<!-- One strip under the bar: the question navigator, then passage toggle (phones)
		     and the part's title on a row, the part's instructions beneath on its first question. -->
		<div class="border-b border-line/70">
			<div class="app-col flex flex-col gap-1 px-4 pt-3 pb-3 {quizHasPassage ? FRAME : ''}">
				{#if hasNavigator || activePassage}
					<!-- The reading-mode toggle leads the row of question chips. -->
					<div class="flex min-w-0 items-end gap-1">
						{#if quizHasPassage}
							<button
								type="button"
								aria-label={focused ? i18n.dict.quiz.exitFocusPassage : i18n.dict.quiz.focusPassage}
								title={focused ? i18n.dict.quiz.exitFocusPassage : i18n.dict.quiz.focusPassage}
								onclick={() =>
									activePassage ? setReading(passageEntryIndex, !focused) : goToPassage()}
								class="group flex h-11 min-w-11 shrink-0 items-center justify-center transition active:scale-90"
							>
								<span
									class="flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-300 motion-reduce:transition-none {focused
										? 'border-brand bg-brand text-white'
										: 'border-line bg-surface text-muted group-hover:text-ink'}"
								>
									<BookOpen
										size={16}
										class="transition-transform duration-300 motion-reduce:transition-none {focused
											? 'scale-110'
											: ''}"
										aria-hidden="true"
									/>
								</span>
							</button>
						{/if}
						{#if hasNavigator}<div class="min-w-0 flex-1">{@render navigator()}</div>{/if}
						<!-- lg+: the part's name uses the free end of this row instead of a row of its own. -->
						<h3
							class="ms-auto mb-3 hidden max-w-[40%] shrink-0 truncate ps-3 text-sm font-bold text-muted lg:block"
						>
							{i18n.title(`${quiz.id}.${currentPart.id}`)}
						</h3>
						<span class="mb-1 hidden lg:block">{@render markerBar()}</span>
					</div>
				{/if}
				{#if activePassage || currentEntry}
					<div
						class="flex min-h-9 items-center gap-2 {hasNavigator || activePassage
							? 'lg:hidden'
							: ''}"
					>
						<h3
							class="min-w-0 truncate text-sm font-bold text-muted {marker.open && touch.current
								? 'hidden'
								: ''}"
						>
							{i18n.title(`${quiz.id}.${currentPart.id}`)}
						</h3>
						<span class="ms-auto">{@render markerBar()}</span>
					</div>
				{/if}
				{#if currentPart.instructionsHe}
					<!-- Said on the part's first screen only, but its space stays on the others so the
					     questions below never jump between screens. -->
					<p
						dir="auto"
						class="-mt-1.5 text-sm leading-relaxed text-muted {currentEntry?.isFirstOfPart
							? ''
							: 'invisible'}"
						aria-hidden={currentEntry?.isFirstOfPart ? undefined : 'true'}
					>
						{currentPart.instructionsHe}
					</p>
				{/if}
				{#if currentChoice}
					{@const over = currentChoice.answered > currentChoice.n}
					<div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
						<span
							class="rounded-full px-2.5 py-1 {over
								? 'bg-miss-soft text-miss'
								: 'bg-accent-soft text-ink/80'}"
							aria-live="polite"
						>
							{over
								? i18n.dict.quiz.chooseOver(currentChoice.n)
								: `${i18n.dict.quiz.chooseRule(currentChoice.n, currentChoice.total)} · ${i18n.dict.quiz.chooseDone(currentChoice.answered, currentChoice.n)}`}
						</span>
						{#if currentUncounted}
							<span class="text-miss">{i18n.dict.quiz.notCountedHere}</span>
						{/if}
						{#if canSkip && answeredIndices.has(entryIndex)}
							<button
								type="button"
								onclick={clearAnswer}
								class="ms-auto min-h-9 rounded-lg px-2 text-muted underline underline-offset-2 active:scale-95"
							>
								{i18n.dict.quiz.clearAnswer}
							</button>
						{/if}
					</div>
				{/if}
			</div>
		</div>

		<!-- With a passage: phones stack [toggle, passage (collapsible), question];
		     lg+ splits into two independently scrolling columns - question on the
		     start (right) side, passage pinned on the end (left) side. A quiz with
		     any passage keeps the lg frame at 5xl on every screen, so moving to a
		     passage-less one (e.g. writing) only widens the column from the same
		     start edge instead of re-centering everything. -->
		<main
			bind:this={mainEl}
			onscroll={rememberReadScroll}
			class="app-col flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 pt-3 pb-6 {quizHasPassage
				? FRAME
				: ''} {activePassage
				? `motion-reduce:transition-none lg:grid lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden lg:pb-0 lg:transition-[grid-template-columns] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${focused ? 'lg:grid-cols-[0fr_0rem_1fr]' : passageMin ? 'lg:grid-cols-[1fr_2rem_0fr]' : 'lg:grid-cols-[1fr_2rem_1fr]'}`
				: ''}"
		>
			{#if activePassage}
				{#key passageEntryIndex}
					<!-- Phones: grid-rows 0fr -> 1fr animates the collapse; lg: always shown. -->
					<div
						class="grid shrink-0 {focused
							? 'grid-rows-[1fr]'
							: 'invisible grid-rows-[0fr]'} lg:visible lg:col-start-3 lg:row-start-1 lg:block lg:min-h-0 lg:min-w-0"
					>
						<div class="min-h-0 overflow-hidden lg:h-full lg:pb-6">
							<aside
								dir="ltr"
								inert={passageMin && !focused && wide.current}
								class="mb-4 rounded-2xl bg-surface p-4 ring-1 ring-line/70 motion-reduce:transition-none max-lg:[--passage-max:1.125rem] max-lg:[--passage-min:1.125rem] lg:mb-0 lg:h-full lg:overflow-y-auto lg:overscroll-contain lg:transition-[max-width,padding,opacity] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)] xl:[--passage-max:1.25rem] {focused
									? 'lg:mx-auto lg:max-w-3xl lg:p-8 lg:[--passage-max:1.375rem] xl:[--passage-max:1.375rem]'
									: 'lg:mx-auto lg:max-w-full'} {passageMin && !focused
									? 'lg:pointer-events-none lg:opacity-0'
									: ''}"
							>
								<PassageBody passage={activePassage} />
							</aside>
						</div>
					</div>
				{/key}
			{/if}
			{#if activePassage}
				<!-- The seam between question and passage: a handle to tuck the passage away or bring it back. -->
				<button
					type="button"
					aria-label={passageMin ? i18n.dict.quiz.expandPassage : i18n.dict.quiz.minimizePassage}
					title={passageMin ? i18n.dict.quiz.expandPassage : i18n.dict.quiz.minimizePassage}
					onclick={() => (passageMin = !passageMin)}
					inert={focused && wide.current}
					class="group relative z-10 my-2 hidden items-center justify-center rounded-full transition duration-300 active:scale-95 motion-reduce:transition-none lg:col-start-2 lg:row-start-1 lg:flex {focused
						? 'lg:pointer-events-none lg:opacity-0'
						: ''}"
				>
					<!-- The seam itself: a thin line the full height (broken around the circle), brightening on hover. -->
					{#each ['top-0 bottom-[calc(50%+1.25rem)]', 'bottom-0 top-[calc(50%+1.25rem)]'] as place (place)}
						<span
							class="absolute inset-x-0 mx-auto w-px bg-line transition-[width,background-color] duration-300 group-hover:w-0.5 group-hover:bg-brand group-focus-visible:w-0.5 group-focus-visible:bg-brand motion-reduce:transition-none {place}"
							aria-hidden="true"
						></span>
					{/each}
					<span
						class="relative flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 group-hover:border-brand group-hover:text-brand-dark group-focus-visible:border-brand group-focus-visible:text-brand-dark motion-reduce:transition-none"
					>
						<ChevronLeft
							size={22}
							class="transition-transform duration-500 motion-reduce:transition-none {passageMin
								? 'rotate-180'
								: ''}"
							aria-hidden="true"
						/>
					</span>
				</button>
			{/if}
			<div
				inert={focused}
				class="{focused ? 'max-lg:hidden' : ''} {activePassage
					? 'motion-reduce:transition-none lg:col-start-1 lg:row-start-1 lg:min-h-0 lg:min-w-0 lg:overflow-y-auto lg:overscroll-contain lg:pb-6 lg:transition-opacity lg:duration-300'
					: ''} {focused ? 'lg:pointer-events-none lg:opacity-0' : ''}"
			>
				{#if currentEntry && ScreenComponent}
					{#key `${entryIndex}:${clearCount}`}
						<div in:fly={{ x: direction * 16, duration: 150, easing: cubicOut }}>
							<ScreenComponent
								screen={currentEntry.screen}
								onAdvance={advance}
								bind:disabled={footerDisabled}
								bind:label={screenLabel}
								bind:this={screenInstance}
							/>
						</div>
					{/key}
				{/if}
			</div>
		</main>

		<div class="sticky bottom-0 border-t border-line/70 bg-canvas/90 px-4 py-3 backdrop-blur">
			<!-- Lines up under the question column, wherever the passage is. -->
			<div
				class="app-col flex gap-2 {quizHasPassage
					? `${FRAME} lg:*:transition-[width] lg:*:duration-500 ${focused ? 'lg:justify-center lg:*:w-72' : passageMin ? 'lg:*:w-[calc(100%-2rem)]' : 'lg:*:w-[calc(50%-1rem)]'}`
					: ''}"
			>
				<Button
					onclick={() =>
						focused
							? setReading(passageEntryIndex, false)
							: footerDisabled && canSkip
								? advance()
								: screenInstance?.primaryAction()}
					disabled={!focused && footerDisabled && !canSkip}
				>
					{focused ? i18n.dict.quiz.nextButton : footerLabel}
				</Button>
			</div>
		</div>

		<Sheet
			bind:open={showExitPrompt}
			title={i18n.dict.quiz.exitPromptTitle}
			description={i18n.dict.quiz.exitPromptDesc}
		>
			<Button onclick={confirmExit}>{i18n.dict.quiz.exitConfirm}</Button>
			<Button variant="ghost" onclick={() => (showExitPrompt = false)}>
				{i18n.dict.quiz.exitCancel}
			</Button>
		</Sheet>
	{/if}
</div>
