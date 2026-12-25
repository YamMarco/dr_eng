<script lang="ts">
	import type { SelfCheckScreen } from './types';
	import Md from '$lib/components/Md.svelte';
	import ExerciseKindBadge from './ExerciseKindBadge.svelte';
	import AnswerLang from './AnswerLang.svelte';
	import WritingCheck from '$lib/checks/WritingCheck.svelte';
	import PassageText, { hasParagraphMarkers } from './PassageText.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import { countValidWords } from '$lib/checks/length';
	import { getScreenMode } from './mode.svelte';
	import { getQuizAnswerSlot } from '$lib/quiz/answers.svelte';

	const mode = getScreenMode();
	const answerSlot = mode === 'quiz' ? getQuizAnswerSlot() : undefined;

	// Not scored — the student compares their own answer to the model one — so
	// disabled/label are write-only, like the teaching screens.
	let {
		screen,
		onAdvance,
		// eslint-disable-next-line no-useless-assignment
		disabled = $bindable(true),
		// eslint-disable-next-line no-useless-assignment
		label = $bindable('')
	}: {
		screen: SelfCheckScreen;
		onAdvance: () => void;
		disabled?: boolean;
		label?: string;
	} = $props();
	let lang = $derived(screen.answerLang ?? 'en');

	// Revisiting via the quiz navigator restores whatever was typed before.
	let answer = $state(mode === 'quiz' ? ((answerSlot!.get() as string | undefined) ?? '') : '');
	let revealed = $state(false);

	// eslint-disable-next-line no-useless-assignment
	label = i18n.dict.selfCheck.revealButton;

	let words = $derived(countValidWords(answer));
	let hasCounter = $derived(screen.minWords !== undefined || screen.maxWords !== undefined);
	// Traffic light on the word count: green inside the range, amber just
	// outside it, red when far off — the counter is itself part of the lesson.
	let countTone = $derived.by(() => {
		const min = screen.minWords ?? 0;
		const max = screen.maxWords ?? Infinity;
		if (words >= min && words <= max) return 'bg-brand-soft text-brand-dark';
		const nearMin = min > 0 && words >= min - 10;
		const nearMax = max < Infinity && words <= max + 10;
		return nearMin || nearMax ? 'bg-accent-soft text-ink/70' : 'bg-danger-soft text-danger';
	});

	$effect(() => {
		if (!revealed) disabled = answer.trim().length === 0;
	});

	export function primaryAction() {
		if (mode === 'quiz') {
			if (!answer.trim()) return;
			answerSlot!.set(answer);
			onAdvance();
			return;
		}
		if (!revealed) {
			if (!answer.trim()) return;
			revealed = true;
			label = i18n.dict.lesson.nextQuestionButton;
		} else {
			onAdvance();
		}
	}
</script>

{#if mode === 'lesson'}
	<ExerciseKindBadge label={i18n.dict.exerciseKind.selfCheck} />
{/if}

{#if screen.text}
	<div class="mb-3 rounded-2xl bg-accent-soft p-3 leading-relaxed">
		{#if hasParagraphMarkers(screen.text)}
			<PassageText text={screen.text} />
		{:else}
			<Md block text={screen.text} />
		{/if}
	</div>
{/if}

<div class="leading-relaxed font-semibold">
	<Md block text={screen.prompt} />
</div>

<AnswerLang {lang} />
<textarea
	aria-label={i18n.dict.a11y.yourAnswer}
	dir={lang === 'en' ? 'ltr' : 'rtl'}
	lang={lang === 'en' ? 'en' : undefined}
	rows="4"
	disabled={revealed}
	bind:value={answer}
	placeholder={screen.placeholder ??
		(lang === 'en' ? i18n.dict.answerLang.placeholderEn : i18n.dict.answerLang.placeholderHe)}
	class="mt-2 w-full rounded-xl border-2 border-line bg-surface p-3 leading-relaxed placeholder-shown:[direction:rtl] focus:border-brand"
></textarea>

{#if hasCounter}
	<div class="mt-2 flex items-center gap-2">
		<span class="rounded-full px-3 py-1 text-sm font-bold tabular {countTone}">
			{i18n.dict.selfCheck.wordCount(words)}
		</span>
		<span class="text-xs text-muted">
			{i18n.dict.selfCheck.wordTarget(screen.minWords ?? 0, screen.maxWords ?? 0)}
		</span>
	</div>
{/if}

<!-- Exams never auto-check; in lessons it's a per-screen switch. -->
{#if mode === 'lesson' && (screen.autoCheck ?? true)}
	<WritingCheck
		text={answer}
		options={{
			prompt: screen.prompt,
			source: screen.text,
			range:
				screen.minWords !== undefined && screen.maxWords !== undefined
					? { min: screen.minWords, max: screen.maxWords }
					: undefined
		}}
		showLength={hasCounter}
	/>
{/if}

{#if revealed}
	<div class="mt-4 rounded-2xl bg-brand-soft/50 p-3">
		<p class="mb-1 text-xs font-bold text-ink/60">{i18n.dict.selfCheck.modelAnswerLabel}</p>
		<div class="leading-relaxed"><Md block text={screen.modelAnswer} /></div>
	</div>
	<p class="mt-2 text-sm text-muted">{i18n.dict.selfCheck.compareNote}</p>
{/if}
