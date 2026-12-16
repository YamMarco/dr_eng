<script lang="ts">
	import { untrack } from 'svelte';
	import Md from '$lib/components/Md.svelte';
	import type { WritingTaskScreen } from './types';
	import ExerciseKindBadge from './ExerciseKindBadge.svelte';
	import AnswerLang from './AnswerLang.svelte';
	import SelfReview from './SelfReview.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { getLessonScore, recordAnswer } from './score.svelte';
	import { getScreenMode } from './mode.svelte';
	import { getQuizAnswerSlot } from '$lib/quiz/answers.svelte';
	import { lintWriting, usesWord, type LintIssue } from './writingLint';
	import { expandAccepted, matchesAccepted } from './acceptedAnswers';
	import WritingCheck from '$lib/checks/WritingCheck.svelte';
	import HandwritingScanButton from '$lib/ocr/HandwritingScanButton.svelte';
	import { splitSentences } from '$lib/ocr/scan';
	import { countValidWords } from '$lib/checks/length';
	import { missingMoves } from './writingMoves';
	import QuizTimer from '$lib/quiz/QuizTimer.svelte';
	import { formatTime } from '$lib/quiz/time';
	import { getRuleChain } from '$lib/feedback/context';
	import { resolveRules } from '$lib/feedback/rules';
	import { gradeLesson } from '$lib/feedback/grade';
	import FeedbackView from '$lib/feedback/FeedbackView.svelte';
	import MarkedText from '$lib/feedback/MarkedText.svelte';
	import { MAX_TEXT, type Feedback } from '$lib/feedback/types';

	const mode = getScreenMode();
	const score = mode === 'lesson' ? getLessonScore() : undefined;
	const answerSlot = mode === 'quiz' ? getQuizAnswerSlot() : undefined;

	let {
		screen,
		onAdvance,
		// eslint-disable-next-line no-useless-assignment
		disabled = $bindable(true),
		// eslint-disable-next-line no-useless-assignment
		label = $bindable('')
	}: {
		screen: WritingTaskScreen;
		onAdvance: () => void;
		disabled?: boolean;
		label?: string;
	} = $props();

	// eslint-disable-next-line no-useless-assignment
	label = i18n.dict.exerciseKind.submitButton;

	// --- Lesson mode: one input per required sentence, gated on wordBank use
	// and light punctuation checking; lesson content always supplies
	// minSentences/minWordsUsed/wordBank. With `minWords` it is one paragraph
	// box instead (the exam's shape): the same checks run on its sentences,
	// plus the length rule. ---
	let minSentences = $derived(screen.minSentences ?? 1);
	let minWordsUsedReq = $derived(screen.minWordsUsed ?? 0);
	let wordBank = $derived(screen.wordBank ?? []);
	const paragraph = mode === 'lesson' && untrack(() => screen.minWords !== undefined);
	// The length line's target; unset = Module C's 70-90.
	let range = $derived(
		screen.minWords !== undefined && screen.maxWords !== undefined
			? { min: screen.minWords, max: screen.maxWords }
			: undefined
	);
	// The text of the single box (quiz essay or lesson paragraph). Revisiting
	// via the quiz navigator restores whatever was typed before.
	let essayText = $state(mode === 'quiz' ? ((answerSlot!.get() as string | undefined) ?? '') : '');
	let essayWords = $derived(essayText.trim() ? essayText.trim().split(/\s+/).length : 0);

	let inputLines = $state<string[]>(untrack(() => Array.from({ length: minSentences }, () => '')));
	let checked = $state(false);
	let lines = $derived(paragraph ? splitSentences(essayText) : inputLines);

	let allFilled = $derived(
		paragraph ? lines.length >= minSentences : inputLines.every((line) => line.trim().length > 0)
	);
	// A copied question doesn't count, as in the exam's word count. The question
	// is the first quoted part of the prompt; the rest (a draft to extend, hints)
	// is material the student may reuse.
	const question = untrack(() => screen.prompt.match(/"([^"]+)"/)?.[1] ?? screen.prompt);
	let paragraphWords = $derived(paragraph ? countValidWords(essayText, { prompt: question }) : 0);
	let lineWords = $derived(
		inputLines.reduce((n, line) => n + (line.trim() ? line.trim().split(/\s+/).length : 0), 0)
	);
	let lengthOk = $derived(!paragraph || paragraphWords >= (screen.minWords ?? 0));

	// module > section > lesson rules (from the runner), then this screen's own fields on top.
	const ruleChain = getRuleChain();
	let rules = $derived(
		resolveRules([
			...ruleChain,
			{
				llmGrade: screen.llmGrade,
				llmFix: screen.llmFix,
				maxTypos: screen.maxTypos,
				capitalIsError: screen.capitalIsError,
				autoCheck: screen.autoCheck
			}
		])
	);
	let maxTypos = $derived(rules.maxTypos);
	let capitalIsError = $derived(rules.capitalIsError);
	// `{sentences}` / `{words}` in the prompt follow the rule numbers.
	let prompt = $derived(
		screen.prompt
			.replaceAll('{sentences}', i18n.dict.writingTask.sentencesPhrase(minSentences))
			.replaceAll('{words}', i18n.dict.writingTask.wordsPhrase(minWordsUsedReq))
	);
	let minorIssues = $derived(
		lines.reduce((count, line) => {
			const trimmed = line.trim();
			if (!trimmed) return count;
			let issues = 0;
			if (capitalIsError && !/^[A-Z]/.test(trimmed)) issues++;
			if (!/[.!?]$/.test(trimmed)) issues++;
			return count + issues;
		}, 0)
	);
	// Per-screen switch for the capital/period check and the advice panel.
	// Quiz mode (exams) never auto-checks, so it doesn't read this.
	let autoCheck = $derived(rules.autoCheck);
	let punctuationOk = $derived(!autoCheck || minorIssues <= maxTypos);
	let combinedText = $derived(lines.join(' '));
	let wordsUsed = $derived(wordBank.filter((word) => usesWord(combinedText, word)).length);
	let wordBankOk = $derived(wordsUsed >= minWordsUsedReq);
	let lintIssues = $derived(lintWriting(lines, wordBank, screen.prompt));
	let contentOk = $derived(lintIssues.length === 0);
	// The paragraph moves the task asks for (stance, because, In addition...).
	let missing = $derived(missingMoves(combinedText, screen.requiredMoves));
	let movesOk = $derived(missing.length === 0);
	// Fixed-shape task: the line must be one of the author's accepted sentences,
	// which replaces the punctuation / word-bank / content checks.
	let accepted = $derived(screen.acceptedAnswers ?? []);
	let hasAccepted = $derived(accepted.length > 0);
	let acceptedOk = $derived(lines.every((line) => matchesAccepted(line, accepted)));
	// LLM grading (Layer 2): local gates first, then the model judges the answer against the prompt.
	let llmMode = $derived(mode === 'lesson' && rules.llmGrade && !hasAccepted);
	let feedback = $state<Feedback | null>(null);
	let grading = $state(false);
	// After an LLM check the answer itself shows the errors, in place of the inputs.
	let showMarks = $derived(llmMode && checked && !!feedback);
	// Marks are offsets into the lines joined by newlines; shift them onto each line box.
	let lineMarks = $derived.by(() => {
		let start = 0;
		return inputLines.map((line) => {
			const end = start + line.length;
			const own = (feedback?.marks ?? [])
				.filter((m) => m.start >= start && m.end <= end)
				.map((m) => ({ ...m, start: m.start - start, end: m.end - start }));
			start = end + 1;
			return own;
		});
	});
	let allOk = $derived(
		llmMode
			? !!feedback?.pass
			: hasAccepted
				? allFilled && acceptedOk
				: allFilled && lengthOk && movesOk && punctuationOk && wordBankOk && contentOk
	);

	async function submitToLlm() {
		grading = true;
		label = i18n.dict.feedback.checking;
		const text = paragraph ? essayText : lines.join('\n');
		const result = await gradeLesson(text, rules, {
			question,
			fixes: rules.llmFix,
			notes: screen.gradingNotes,
			check: { prompt: question, extraWords: wordBank, range },
			minWords: paragraph ? screen.minWords : undefined,
			wordBankOk
		});
		grading = false;
		feedback = result;
		// One attempt, like every other question: a miss is replayed at the end of the lesson.
		// No verdict (LLM unavailable) records nothing, so the runner replays it too.
		checked = true;
		if (result.stage !== 'partial') recordAnswer(score!, result.pass, false);
		label = i18n.dict.lesson.nextQuestionButton;
		disabled = false; // the effect below stops updating once `checked` is set
	}

	// A scanned page fills the inputs in order; extra sentences go on the last one.
	function fillFromScan(text: string) {
		const sentences = splitSentences(text);
		inputLines = inputLines.map((_, i) =>
			i < inputLines.length - 1 ? (sentences[i] ?? '') : sentences.slice(i).join(' ')
		);
	}

	function appendScan(text: string) {
		essayText = essayText.trim() ? `${essayText.trimEnd()}\n${text}` : text;
	}

	function lintMessage(issue: LintIssue): string {
		const t = i18n.dict.writingTask;
		const n = issue.line + 1;
		switch (issue.kind) {
			case 'vague':
				return t.lintVague(n, issue.word);
			case 'repeat':
				return t.lintRepeat(n, issue.of + 1);
			case 'short':
				return t.lintShort(n);
			case 'no-detail':
				return t.lintNoDetail(n);
		}
	}

	// --- Quiz mode: a single free-text essay, no auto-check. Word count is a live
	// counter against minWords/maxWords, never a gate: a short or empty essay still
	// submits (grading deducts for length; the timer submits it anyway). ---

	// --- Lesson countdown (timeLimitMinutes): runs from mount until the check.
	// Running out only shows a note - it is practice, not a gate. ---
	const limitSec = untrack(() =>
		mode === 'lesson' && screen.timeLimitMinutes ? screen.timeLimitMinutes * 60 : 0
	);
	const startedAt = performance.now();
	let elapsedSec = $state(0);
	$effect(() => {
		if (!limitSec || checked) return;
		const tick = setInterval(
			() => (elapsedSec = Math.floor((performance.now() - startedAt) / 1000)),
			1000
		);
		return () => clearInterval(tick);
	});
	let leftSec = $derived(Math.max(0, limitSec - elapsedSec));

	$effect(() => {
		if (checked) return;
		disabled = grading || (mode !== 'quiz' && (paragraph ? essayWords === 0 : !allFilled));
	});

	export function primaryAction() {
		if (mode === 'quiz') {
			answerSlot!.set(essayText);
			onAdvance();
			return;
		}
		if (!checked) {
			if (paragraph ? essayWords === 0 : !allFilled) return;
			if (llmMode) {
				void submitToLlm();
				return;
			}
			if (limitSec) elapsedSec = Math.floor((performance.now() - startedAt) / 1000);
			checked = true;
			recordAnswer(score!, allOk, false);
			label = i18n.dict.lesson.nextQuestionButton;
		} else {
			onAdvance();
		}
	}
</script>

{#if mode === 'lesson'}
	<div class="flex flex-wrap items-center gap-2">
		<ExerciseKindBadge label={i18n.dict.exerciseKind.writingTask} />
	</div>
{/if}
<div class="leading-relaxed font-semibold">
	<Md block text={mode === 'quiz' ? screen.prompt : prompt} />
</div>

{#if screen.wordBank && screen.wordBank.length > 0}
	<div class="mt-3">
		<p class="mb-1 text-xs font-semibold text-muted">{i18n.dict.writingTask.wordBankLabel}</p>
		<div class="flex flex-wrap gap-1.5" dir="ltr">
			{#each screen.wordBank as word (word)}
				<span class="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-ink/70">
					{word}
				</span>
			{/each}
		</div>
	</div>
{/if}

{#if limitSec && !checked}
	<div class="mt-3 flex flex-wrap items-center gap-2">
		<QuizTimer seconds={leftSec} warning={leftSec <= 120} />
		{#if leftSec === 0}
			<span class="text-sm font-semibold text-danger">{i18n.dict.writingTask.timeUp}</span>
		{/if}
	</div>
{/if}

{#if mode === 'quiz' || paragraph}
	{#if showMarks}
		<MarkedText
			text={essayText}
			marks={feedback!.marks}
			class="mt-4 rounded-xl border-2 p-3 {allOk
				? 'border-brand bg-brand-soft/40'
				: 'border-miss bg-miss-soft/40'}"
		/>
	{:else}
		<AnswerLang />
		<textarea
			dir="ltr"
			lang="en"
			rows="7"
			disabled={checked || grading}
			maxlength={MAX_TEXT}
			bind:value={essayText}
			placeholder={i18n.dict.answerLang.placeholderEn}
			aria-label={i18n.dict.answerLang.placeholderEn}
			aria-invalid={checked && !allOk}
			class="mt-2 w-full rounded-xl border-2 p-3 leading-relaxed transition placeholder-shown:[direction:rtl] {checked
				? allOk
					? 'border-brand bg-brand-soft/40'
					: 'border-miss bg-miss-soft/40'
				: 'border-line bg-surface focus:border-brand'}"></textarea>
	{/if}
	{#if !checked}
		<HandwritingScanButton onText={appendScan} />
	{/if}
	{#if screen.minWords !== undefined || screen.maxWords !== undefined}
		<p class="mt-2 text-xs font-semibold text-muted tabular" dir="ltr">
			{i18n.dict.selfCheck.wordCount(essayWords)}
			· {i18n.dict.selfCheck.wordTarget(screen.minWords ?? 0, screen.maxWords ?? 0)}
		</p>
	{/if}
{:else}
	<AnswerLang />
	<div class="mt-2 flex flex-col gap-3">
		{#each inputLines as line, i (i)}
			{#if showMarks}
				<MarkedText
					text={line}
					marks={lineMarks[i]}
					class="rounded-xl border-2 px-3 py-2 {allOk
						? 'border-brand bg-brand-soft/40'
						: 'border-miss bg-miss-soft/40'}"
				/>
			{:else}
				<input
					type="text"
					dir="ltr"
					lang="en"
					disabled={checked || grading}
					maxlength={MAX_TEXT}
					value={line}
					oninput={(e) => (inputLines[i] = e.currentTarget.value)}
					placeholder={i18n.dict.writingTask.linePlaceholder(i + 1)}
					aria-label={i18n.dict.writingTask.linePlaceholder(i + 1)}
					aria-invalid={checked && !allOk}
					class="w-full rounded-xl border-2 px-3 py-2 leading-relaxed transition {checked
						? allOk
							? 'border-brand bg-brand-soft/40 motion-safe:animate-pop-correct'
							: 'border-miss bg-miss-soft/40 motion-safe:animate-shake-wrong'
						: 'border-line bg-surface focus:border-brand'}"
				/>
			{/if}
		{/each}
	</div>
	{#if screen.wordCounter}
		<p class="mt-2 text-xs font-semibold text-muted tabular" dir="ltr">
			{i18n.dict.selfCheck.wordCount(lineWords)}
		</p>
	{/if}
	{#if !checked}
		<HandwritingScanButton onText={fillFromScan} />
	{/if}
{/if}

{#if mode === 'lesson'}
	<!-- after an LLM check the marks sit on the answer itself -->
	{#if autoCheck && !showMarks}
		<WritingCheck
			text={paragraph ? essayText : lines.join('\n')}
			options={{ prompt: paragraph ? question : prompt, extraWords: wordBank, range }}
			showLength={paragraph}
		/>
	{/if}

	{#if llmMode}
		{#if feedback}
			<FeedbackView {feedback} />
			{#if !feedback.pass}
				<p class="mt-2 text-xs font-semibold text-muted">{i18n.dict.feedback.replayNote}</p>
			{/if}
		{/if}
		{#if checked}
			<SelfReview modelAnswer={screen.modelAnswer} checklist={screen.checklist} />
		{/if}
	{:else if checked}
		<ul class="mt-3 flex flex-col gap-1.5 text-sm">
			<li class="flex items-center gap-2 {allFilled ? 'text-brand-dark' : 'text-miss'}">
				<span>{allFilled ? '✓' : '✗'}</span>
				{paragraph
					? i18n.dict.writingTask.checkMinSentences(minSentences)
					: i18n.dict.writingTask.checkSentences(minSentences)}
			</li>
			{#if limitSec}
				<li
					class="flex items-center gap-2 {elapsedSec <= limitSec
						? 'text-brand-dark'
						: 'text-muted'}"
				>
					<span>{elapsedSec <= limitSec ? '✓' : '⏱'}</span>
					{i18n.dict.writingTask.timeTaken(formatTime(elapsedSec), limitSec / 60)}
				</li>
			{/if}
			{#if paragraph}
				<li class="flex items-center gap-2 {lengthOk ? 'text-brand-dark' : 'text-miss'}">
					<span>{lengthOk ? '✓' : '✗'}</span>
					{i18n.dict.writingTask.checkLength(screen.minWords ?? 0, paragraphWords)}
				</li>
			{/if}
			{#if hasAccepted}
				<li class="flex items-center gap-2 {acceptedOk ? 'text-brand-dark' : 'text-miss'}">
					<span>{acceptedOk ? '✓' : '✗'}</span>
					{i18n.dict.writingTask.checkAccepted}
				</li>
				{#if !acceptedOk}
					<li class="ms-6 text-xs font-semibold text-muted" dir="ltr">
						{i18n.dict.writingTask.acceptedExamples}
						{expandAccepted(accepted).slice(0, 3).join(' / ')}
					</li>
				{/if}
			{:else}
				{#if autoCheck}
					<li class="flex items-center gap-2 {punctuationOk ? 'text-brand-dark' : 'text-miss'}">
						<span>{punctuationOk ? '✓' : '✗'}</span>
						{i18n.dict.writingTask.checkPunctuation(capitalIsError, maxTypos)}
					</li>
				{/if}
				{#if screen.requiredMoves?.length}
					<li class="flex items-center gap-2 {movesOk ? 'text-brand-dark' : 'text-miss'}">
						<span>{movesOk ? '✓' : '✗'}</span>
						{i18n.dict.writingTask.checkMoves(
							screen.requiredMoves.map((m) => i18n.dict.writingTask.move[m]).join(' · ')
						)}
					</li>
					{#if !movesOk}
						<li class="ms-6 text-xs font-semibold text-miss">
							{i18n.dict.writingTask.movesMissing(
								missing.map((m) => i18n.dict.writingTask.move[m]).join(', ')
							)}
						</li>
					{/if}
				{/if}
				{#if minWordsUsedReq > 0}
					<li class="flex items-center gap-2 {wordBankOk ? 'text-brand-dark' : 'text-miss'}">
						<span>{wordBankOk ? '✓' : '✗'}</span>
						{i18n.dict.writingTask.checkWordBank(minWordsUsedReq)}
					</li>
				{/if}
				<li class="flex items-center gap-2 {contentOk ? 'text-brand-dark' : 'text-miss'}">
					<span>{contentOk ? '✓' : '✗'}</span>
					{i18n.dict.writingTask.checkContent}
				</li>
				{#each lintIssues as issue (issue.line)}
					<li class="ms-6 text-xs font-semibold text-miss">{lintMessage(issue)}</li>
				{/each}
			{/if}
		</ul>
		<SelfReview modelAnswer={screen.modelAnswer} checklist={screen.checklist} />
	{/if}
{/if}
