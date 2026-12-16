<script lang="ts">
	import { trapFocus } from '$lib/focusTrap';
	import AppBar from '$lib/components/AppBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import { optFeedback, optText } from '$lib/lesson-screens/option';
	import { mcqCorrect, type LessonScreen } from '$lib/lesson-screens/types';
	import type { QuizNode } from '../types';
	import SolvePassage from './SolvePassage.svelte';
	import VocabBoard from './VocabBoard.svelte';
	import VocabCoach from './VocabCoach.svelte';
	import { E_METHOD, METHOD, STEP_LABELS } from './method';
	import { flatText, pieces, spotCount } from './marks';
	import type { PassageMark, SkimSpot, SpotKind, Walkthrough } from './types';

	let { quiz, script, onBack }: { quiz: QuizNode; script: Walkthrough; onBack: () => void } =
		$props();

	type Beat =
		| { kind: 'scan'; i: number }
		| { kind: 'q'; q: number; step: number }
		| { kind: 'v'; set: number; step: number }
		| { kind: 'done' };

	// Module E: the question type first, no skim marking, a vocabulary part (content/e/e-1.ts).
	let isE = $derived(script.method === 'e');
	let STEPS = $derived(isE ? STEP_LABELS.e : STEP_LABELS.cg);
	const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

	let reading = $derived(quiz.parts[0]);
	let passage = $derived(
		reading.screens.find(
			(s): s is Extract<LessonScreen, { type: 'passage' }> => s.type === 'passage'
		)
	);
	let passageTitle = $derived(
		(passage?.title ?? '')
			.replace(/\{[^}]*\}/g, '')
			.replace(/\*\*/g, '')
			.trim()
	);
	let paragraphs = $derived(passage?.paragraphs ?? []);
	let glossary = $derived(passage?.glossary ?? []);
	type VocabSet = Extract<LessonScreen, { type: 'match-definitions' }>;
	let vocabScreens = $derived((quiz.parts[1]?.screens ?? []) as VocabSet[]);
	let vocab = $derived(script.vocab ?? []);

	let beats = $derived<Beat[]>([
		...script.scan.map((_, i) => ({ kind: 'scan' as const, i })),
		...script.questions.flatMap((_, q) =>
			[0, 1, 2, 3].map((step) => ({ kind: 'q' as const, q, step }))
		),
		...vocab.flatMap((_, set) => [0, 1, 2, 3].map((step) => ({ kind: 'v' as const, set, step }))),
		{ kind: 'done' }
	]);

	let sections = $derived([
		{ label: isE ? 'לפני השאלות' : 'סקירת הטקסט', start: 0 },
		...script.questions.map((qs, q) => ({
			label: `שאלה ${qs.screen}`,
			start: script.scan.length + q * 4
		})),
		...vocab.map((_, set) => ({
			label: `אוצר מילים, סט ${set + 1}`,
			start: script.scan.length + script.questions.length * 4 + set * 4
		})),
		{ label: 'סיכום', start: beats.length - 1 }
	]);

	let at = $state(0);
	let beat = $derived(beats[at]);
	let sectionIndex = $derived(sections.findLastIndex((s) => s.start <= at));

	let qs = $derived(beat.kind === 'q' ? script.questions[beat.q] : null);
	let question = $derived(qs ? reading.screens[qs.screen] : null);
	let vocabSet = $derived(beat.kind === 'v' ? vocabScreens[vocab[beat.set].screen] : null);

	// What the passage shows at this step.
	let allSpots = $derived(script.scan.flatMap((s) => (s.spot ? [s.spot] : [])));

	// What the passage shows at this step. Skim marks build up, then stay on for the questions.
	let view = $derived.by(
		(): {
			focus: string | null;
			marks: PassageMark[];
			spots: SkimSpot[];
			fresh: SpotKind | null;
			quiet: boolean;
		} => {
			if (beat.kind === 'scan') {
				const step = script.scan[beat.i];
				const spots = script.scan.slice(0, beat.i + 1).flatMap((s) => (s.spot ? [s.spot] : []));
				return {
					focus: step.focus,
					marks: step.marks,
					spots,
					fresh: step.spot?.kind ?? null,
					quiet: false
				};
			}
			const rest = { spots: allSpots, fresh: null, quiet: false };
			if (beat.kind === 'q' && qs) {
				if (beat.step === 0) return { ...rest, focus: null, marks: [], quiet: true };
				if (beat.step === 1)
					return { ...rest, focus: qs.para, marks: qs.marks.filter((m) => m.kind === 'magnet') };
				return { ...rest, focus: qs.para, marks: qs.marks };
			}
			return { ...rest, focus: null, marks: [] };
		}
	);

	// Each skim category with how many times it appears in the text.
	let legend = $derived(
		allSpots.map((spot) => ({
			spot,
			count: spotCount(
				paragraphs.map((p) => flatText(p.text)),
				spot
			)
		}))
	);
	const LEGEND_CLASS: Record<SpotKind, string> = {
		number: 'bg-mark-blue text-mark-ink',
		name: 'bg-mark-pink text-mark-ink',
		limiter: 'bg-mark-green text-mark-ink',
		negation: 'neg-chip',
		contrast: 'bg-clay-soft text-clay-ink'
	};

	type Screen = LessonScreen;

	/** The question as the exam prints it (a completion shows its stem with the blank). */
	function promptOf(q: Screen): string {
		if (q.type === 'sentence-completion') return `${q.before} __________ ${q.after}`.trim();
		return 'prompt' in q ? String(q.prompt) : '';
	}

	/** Accepted answers: the script's own, else the exam's (" / " separates alternatives). */
	function answersOf(q: Screen, own?: string[]): string[] {
		if (own?.length) return own;
		if (q.type === 'sentence-completion') return q.modelAnswers;
		if (q.type === 'writing-task')
			return (q.modelAnswer ?? '')
				.split(' / ')
				.map((t) => t.trim())
				.filter(Boolean);
		return [];
	}

	/** E completions print their opening under the question ("By ____."): split it around the blank. */
	function stemOf(q: Screen): { before: string; after: string } | null {
		if (!isE || q.type !== 'writing-task') return null;
		const line = String(q.prompt)
			.split('\n')
			.findLast((l) => /_{3,}/.test(l));
		if (!line) return null;
		const [before, after = ''] = line.split(/_{3,}/);
		return { before: before.trim(), after: after.trim() };
	}

	const romansOf = (para: string) =>
		para.split(',').map((id) => ROMAN[paragraphs.findIndex((p) => p.id === id)] ?? '');

	let scrollEl = $state<HTMLElement | null>(null);
	let coachEl = $state<HTMLElement | null>(null);

	function go(to: number) {
		at = Math.max(0, Math.min(beats.length - 1, to));
		// Each step starts from its top.
		scrollEl?.scrollTo({ top: 0 });
		coachEl?.scrollTo({ top: 0 });
	}
</script>

{#snippet check()}
	<svg viewBox="0 0 20 20" class="size-5 shrink-0" aria-hidden="true"
		><path
			d="M5 10.5l3.2 3.2L15 6.8"
			fill="none"
			stroke="currentColor"
			stroke-width="2.4"
			stroke-linecap="round"
			stroke-linejoin="round"
		/></svg
	>
{/snippet}

{#snippet romans(para: string)}
	{#each romansOf(para) as r, i (r)}{#if i > 0}&#32;ו-{/if}<bdi lang="en">{r}</bdi>{/each}
{/snippet}

{#snippet cross()}
	<svg viewBox="0 0 20 20" class="size-5 shrink-0" aria-hidden="true"
		><path
			d="M6 6l8 8M14 6l-8 8"
			fill="none"
			stroke="currentColor"
			stroke-width="2.2"
			stroke-linecap="round"
		/></svg
	>
{/snippet}

<div
	role="dialog"
	aria-modal="true"
	aria-label="פתרון מודרך"
	tabindex="-1"
	{@attach trapFocus}
	class="fixed inset-0 z-50 flex flex-col overscroll-none bg-canvas outline-none"
>
	<AppBar title="פתרון מודרך" onback={onBack} width="lg:max-w-6xl" />

	<!-- Where you are: one bar segment per section, filling step by step. -->
	<div class="mx-auto w-full max-w-6xl shrink-0 px-4 pb-3 sm:px-6">
		<div class="flex items-baseline justify-between gap-3">
			<p class="text-[15px] font-black">{sections[sectionIndex].label}</p>
			<p class="text-sm font-semibold text-muted tabular-nums">
				{sectionIndex + 1}/{sections.length}
			</p>
		</div>
		<div class="mt-2 flex gap-1" aria-hidden="true">
			{#each sections as s, i (s.label)}
				{@const len = (sections[i + 1]?.start ?? beats.length) - s.start}
				<div class="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
					<div
						class="h-full origin-right rounded-full bg-accent transition-transform duration-500"
						style="transform: scaleX({i < sectionIndex
							? 1
							: i > sectionIndex
								? 0
								: (at - s.start + 1) / len})"
					></div>
				</div>
			{/each}
		</div>
	</div>

	<div
		bind:this={scrollEl}
		class="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:overflow-hidden"
	>
		<div
			class="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pt-1 pb-6 sm:px-6 lg:grid lg:h-full lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-8 lg:pb-0"
		>
			<!-- Coach: the start (right) column on desktop, first on a phone. -->
			<section bind:this={coachEl} class="lg:h-full lg:overflow-y-auto lg:pb-6" aria-label="ההסבר">
				<div class="rounded-3xl bg-surface p-5 ring-1 shadow-card ring-line sm:p-6">
					{#key at}
						<div class="beat-in" aria-live="polite">
							{#if beat.kind === 'scan'}
								{@const s = script.scan[beat.i]}
								{@const shown = script.scan
									.slice(0, beat.i + 1)
									.flatMap((x) => (x.spot ? [x.spot.kind] : []))}
								<p class="text-sm font-bold text-brand-dark">
									{isE ? 'לפני השאלות' : 'סוקרים לפני השאלות'} ({beat.i + 1}/{script.scan.length})
								</p>
								<h3 class="mt-1 text-2xl font-black tracking-tight text-balance">{s.title}</h3>
								<p class="mt-2 text-[17px] leading-relaxed text-pretty">{s.body}</p>
								{#if s.glossary && glossary.length}
									<ul class="mt-4 flex flex-col gap-2" aria-label="Glossary">
										{#each glossary as g (g.term)}
											<li class="flex items-baseline gap-2 rounded-2xl bg-canvas px-3.5 py-2.5">
												<span class="font-bold" lang="en" dir="ltr">{g.term}</span>
												<span class="text-muted">=</span>
												<span>{g.he}</span>
											</li>
										{/each}
									</ul>
								{/if}
								{#if shown.length > 0}
									<ul class="mt-4 grid grid-cols-2 gap-2" aria-label="מה סימנו">
										{#each legend.filter((l) => shown.includes(l.spot.kind)) as l (l.spot.kind)}
											<li
												class="flex items-center justify-between gap-2 rounded-2xl bg-canvas px-3 py-2.5 {s
													.spot?.kind === l.spot.kind
													? 'chip-pop ring-2 ring-brand'
													: ''}"
											>
												<span
													class="rounded-md px-1.5 text-[15px] font-bold {LEGEND_CLASS[
														l.spot.kind
													]}">{l.spot.label}</span
												>
												<span class="text-sm font-bold text-muted tabular-nums">{l.count}</span>
											</li>
										{/each}
									</ul>
								{/if}
							{:else if beat.kind === 'q' && qs && question}
								<!-- The question; its key words boxed from the second step on. -->
								<div class="rounded-2xl bg-canvas p-4">
									<div class="flex items-center justify-between gap-3 text-sm font-bold text-muted">
										<span>שאלה {qs.screen}</span>
										{#if 'points' in question && question.points}
											<span>{question.points} נק׳</span>
										{/if}
									</div>
									<p
										class="mt-1.5 text-[17px] leading-relaxed font-semibold whitespace-pre-line"
										lang="en"
										dir="ltr"
									>
										{#if question.type === 'sentence-completion'}<span class="sr-only" lang="he"
												>השלימו את המשפט:
											</span>{/if}
										{#each pieces(promptOf(question), beat.step > 0 ? qs.magnets.map( (text) => ({ text, kind: 'magnet' as const }) ) : []) as piece, j (j)}
											{#if piece.kind}<strong class="q-magnet">{piece.text}</strong
												>{:else}{piece.text}{/if}
										{/each}
									</p>
								</div>

								<!-- The four steps of a question. -->
								<ol class="mt-4 grid grid-cols-4 gap-1.5" aria-label="שלבי השאלה">
									{#each STEPS as label, i (label)}
										<li
											aria-current={i === beat.step ? 'step' : undefined}
											class="flex min-h-10 items-center justify-center gap-0.5 rounded-xl px-1 text-center text-[13px] leading-tight whitespace-nowrap transition-colors duration-300 sm:text-sm {i ===
											beat.step
												? 'bg-brand-soft font-black text-ink'
												: i < beat.step
													? 'font-semibold text-brand-dark'
													: 'text-muted'}"
										>
											{#if i < beat.step}<span class="-my-1 scale-75 text-brand"
													>{@render check()}</span
												>{/if}
											{label}
										</li>
									{/each}
								</ol>

								<div class="mt-4">
									{#if beat.step === 0}
										<h3 class="text-xl font-black tracking-tight">מה שואלים?</h3>
										<p class="mt-2">
											<span
												class="chip-pop inline-block rounded-full bg-brand-soft px-3 py-1 text-[15px] font-bold text-brand-dark"
												>{qs.asks}</span
											>
										</p>
										<p class="mt-3 text-[17px] leading-relaxed font-semibold text-pretty">
											{qs.hebrew}
										</p>
										{#if isE}
											<!-- E teaches no traffic light: only the words that may stop you. -->
											{#if qs.blockers?.length}
												<div class="mt-4 rounded-2xl bg-canvas p-3.5">
													<p class="text-[15px] font-bold">מילים שעלולות לעצור:</p>
													<ul class="mt-2.5 flex flex-wrap gap-2">
														{#each qs.blockers as [en, he] (en)}
															<li
																class="rounded-xl bg-surface px-3 py-1.5 text-[15px] ring-1 ring-line"
															>
																<span class="font-bold" lang="en" dir="ltr">{en}</span>
																<span class="text-muted"> = </span>{he}
															</li>
														{/each}
													</ul>
												</div>
											{/if}
										{:else}
											<!-- The traffic light: the student's own check, once, here. -->
											<div class="mt-4 rounded-2xl bg-canvas p-3.5">
												{#if qs.blockers?.length}
													<p class="flex items-center gap-2 text-[15px] font-bold">
														<span class="lamp lit bg-accent" aria-hidden="true"></span>
														רמזור צהוב? אלה המילים שעלולות לעצור:
													</p>
													<ul class="mt-2.5 flex flex-wrap gap-2">
														{#each qs.blockers as [en, he] (en)}
															<li
																class="rounded-xl bg-surface px-3 py-1.5 text-[15px] ring-1 ring-line"
															>
																<span class="font-bold" lang="en" dir="ltr">{en}</span>
																<span class="text-muted"> = </span>{he}
															</li>
														{/each}
													</ul>
												{:else}
													<p class="flex items-center gap-2 text-[15px] font-bold">
														<span class="lamp lit bg-brand" aria-hidden="true"></span>
														רמזור ירוק: אפשר להסביר את השאלה בעברית.
													</p>
												{/if}
											</div>
										{/if}
									{:else if beat.step === 1}
										<h3 class="text-xl font-black tracking-tight">
											{isE ? 'איפה מחפשים?' : 'מה מחפשים בטקסט?'}
										</h3>
										<p class="mt-2 text-[17px] leading-relaxed text-pretty">{qs.magnetNote}</p>
										<p
											class="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-[15px] font-bold text-brand-dark"
										>
											{qs.para.includes(',') ? 'מגיעים לפסקאות' : 'מגיעים לפסקה'}
											<span>{@render romans(qs.para)}</span>
										</p>
									{:else if beat.step === 2}
										<h3 class="text-xl font-black tracking-tight">
											{isE ? 'מוכיחים' : 'קוראים סביב מילת המפתח,'}
											{qs.para.includes(',') ? 'בפסקאות' : 'בפסקה'}
											{@render romans(qs.para)}
										</h3>
										<p class="mt-2 text-[17px] leading-relaxed text-pretty">{qs.findNote}</p>
										<ul class="mt-3 flex flex-col gap-2">
											{#each qs.marks.filter((m) => m.kind === 'evidence') as m, i (m.text)}
												<li
													class="quote-in text-[16px] leading-[1.8]"
													style="--d: {300 + i * 160}ms"
													lang="en"
													dir="ltr"
												>
													<mark class="q-hl">{m.text}</mark>
												</li>
											{/each}
										</ul>
									{:else if question.type === 'mcq'}
										{@const right = mcqCorrect(question)}
										<h3 class="text-xl font-black tracking-tight">
											{right.length > 1 ? 'פוסלים, ונשארות שתיים' : 'פוסלים, ונשארת אחת'}
										</h3>
										<p class="mt-2 text-[17px] leading-relaxed text-pretty">{qs.answerNote}</p>
										<ul class="mt-4 flex flex-col gap-2">
											{#each question.options as option, i (i)}
												{@const ok = right.includes(i)}
												{@const why = optFeedback(option) || qs.options?.[i] || ''}
												<li
													class="opt-in rounded-2xl p-3.5 {ok
														? 'bg-brand-soft ring-2 ring-brand'
														: 'bg-canvas'}"
													style="--d: {i * 140}ms"
												>
													<div class="flex items-start gap-2.5">
														<span
															class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full {ok
																? 'bg-brand text-white'
																: 'bg-miss-soft text-miss'}"
														>
															{#if ok}{@render check()}{:else}{@render cross()}{/if}
														</span>
														<div class="min-w-0 flex-1">
															<p
																class="text-[16px] font-semibold {ok
																	? ''
																	: 'text-muted line-through decoration-miss/60'}"
																lang="en"
																dir="ltr"
															>
																{optText(option)}
															</p>
															<p class="sr-only">{ok ? 'נכונה' : 'נפסלת'}</p>
															{#if why}
																<p
																	class="mt-1 text-[15px] leading-relaxed text-pretty {ok
																		? 'text-brand-dark'
																		: 'text-miss'}"
																>
																	{#each why.split('\n') as line, k (k)}
																		<span class="block" dir="auto">{line}</span>
																	{/each}
																</p>
															{/if}
														</div>
													</div>
												</li>
											{/each}
										</ul>
									{:else}
										{@const options = answersOf(question, qs.answer)}
										{@const stem = stemOf(question)}
										<h3 class="text-xl font-black tracking-tight">
											{question.type === 'sentence-completion'
												? 'משלימים את המשפט'
												: 'כותבים את התשובה'}
										</h3>
										<p class="mt-2 text-[17px] leading-relaxed text-pretty">{qs.answerNote}</p>
										<p class="mt-4 flex items-center gap-2 text-sm font-bold text-brand-dark">
											{@render check()}
											{options.length > 1
												? `${options.length} תשובות נכונות - מספיק לכתוב אחת`
												: 'תשובה לדוגמה'}
										</p>
										<ol class="mt-2 flex flex-col">
											{#each options as option, i (i)}
												{#if i > 0}
													<li
														class="flex items-center gap-3 py-1.5 text-sm font-bold text-muted"
														aria-hidden="true"
													>
														<span class="h-px flex-1 bg-line"></span>או<span
															class="h-px flex-1 bg-line"
														></span>
													</li>
												{/if}
												<li
													class="opt-in rounded-2xl bg-brand-soft p-4 ring-2 ring-brand"
													style="--d: {i * 160}ms"
												>
													{#if options.length > 1}
														<span class="sr-only">תשובה {i + 1}: </span>
													{/if}
													<p class="text-[17px] leading-relaxed font-semibold" lang="en" dir="ltr">
														{#if question.type === 'sentence-completion'}
															<span class="text-muted">{question.before}</span>
															<span
																class="underline decoration-brand decoration-2 underline-offset-4"
																>{option}</span
															>
															<span class="text-muted">{question.after}</span>
														{:else if stem}
															<span class="text-muted">{stem.before}</span>
															<span
																class="underline decoration-brand decoration-2 underline-offset-4"
																>{option}</span
															><span class="text-muted">{stem.after}</span>
														{:else}
															{option}
														{/if}
													</p>
												</li>
											{/each}
										</ol>
									{/if}
								</div>
							{:else if beat.kind === 'v' && vocabSet}
								<VocabCoach
									set={vocabSet}
									script={vocab[beat.set]}
									setNumber={beat.set + 1}
									step={beat.step}
								/>
							{:else}
								<p class="text-sm font-bold text-brand-dark">סיימתם את הפתרון</p>
								<h3 class="mt-1 text-2xl font-black tracking-tight text-balance">
									השיטה, בכל שאלה מחדש
								</h3>
								<ol class="mt-4 flex flex-col gap-2">
									{#each isE ? E_METHOD : METHOD as line, i (i)}
										<li
											class="opt-in flex items-start gap-3 rounded-2xl bg-canvas p-3.5"
											style="--d: {i * 110}ms"
										>
											<span
												class="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-black text-white tabular-nums"
												>{i + 1}</span
											>
											<span class="pt-0.5 text-[16px] leading-relaxed font-semibold">{line}</span>
										</li>
									{/each}
								</ol>
							{/if}
						</div>
					{/key}
				</div>
			</section>

			<!-- The passage: the end (left) column on desktop, under the coach on a phone. -->
			<section
				class="lg:h-full lg:overflow-y-auto lg:pb-6"
				aria-label={beat.kind === 'v' ? 'המילים' : 'הטקסט'}
			>
				{#if beat.kind === 'v' && vocabSet}
					<VocabBoard set={vocabSet} setNumber={beat.set + 1} step={beat.step} />
				{:else}
					<SolvePassage
						title={passageTitle}
						{paragraphs}
						focus={view.focus}
						marks={view.marks}
						spots={view.spots}
						fresh={view.fresh}
						quiet={view.quiet}
					/>
				{/if}
			</section>
		</div>
	</div>

	<footer class="shrink-0 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)]">
		<div class="mx-auto w-full max-w-6xl px-4 py-3 sm:px-6">
			<div class="flex gap-2 lg:w-[26rem]">
				<button
					type="button"
					onclick={() => go(at - 1)}
					disabled={at === 0}
					aria-label="הקודם"
					class="grid size-14 shrink-0 place-items-center rounded-2xl text-ink ring-1 ring-line transition duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.97] disabled:opacity-40"
				>
					<svg viewBox="0 0 24 24" class="size-6" aria-hidden="true"
						><path
							d="M9 6l6 6-6 6"
							fill="none"
							stroke="currentColor"
							stroke-width="2.2"
							stroke-linecap="round"
							stroke-linejoin="round"
						/></svg
					>
				</button>
				<div class="min-w-0 flex-1">
					{#if beat.kind === 'done'}
						<Button onclick={onBack}>חזרה לבחינה</Button>
					{:else}
						<Button onclick={() => go(at + 1)}>{at === beats.length - 2 ? 'לסיכום' : 'הבא'}</Button>
					{/if}
				</div>
			</div>
		</div>
	</footer>
</div>

<style>
	.beat-in {
		animation: beat-in 320ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}
	@keyframes beat-in {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
	}

	.chip-pop {
		animation: pop 360ms cubic-bezier(0.3, 1.5, 0.5, 1) 120ms both;
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: scale(0.85);
		}
	}

	.q-hl {
		color: var(--color-mark-ink);
		background: linear-gradient(var(--color-mark-yellow), var(--color-mark-yellow)) no-repeat 0
			85% / 0% 82%;
		box-decoration-break: clone;
		-webkit-box-decoration-break: clone;
		padding: 0 0.15em;
		border-radius: 0.3em;
		animation: draw 700ms cubic-bezier(0.3, 0.7, 0.2, 1) var(--d, 0ms) forwards;
	}
	@keyframes draw {
		to {
			background-size: 100% 82%;
		}
	}

	.neg-chip {
		text-decoration: underline wavy var(--color-danger);
		text-decoration-thickness: 1.5px;
		text-underline-offset: 4px;
	}

	.lamp {
		display: block;
		flex-shrink: 0;
		width: 0.6rem;
		height: 0.6rem;
		border-radius: 9999px;
		transition:
			background-color 250ms,
			transform 250ms;
	}
	.lamp.lit {
		transform: scale(1.3);
	}

	.q-magnet {
		border-radius: 0.4em;
		padding: 0 0.2em;
		box-shadow: inset 0 0 0 2px var(--color-brand);
		color: var(--color-brand-dark);
		animation: snap 420ms cubic-bezier(0.3, 1.4, 0.5, 1) both;
	}
	@keyframes snap {
		from {
			box-shadow: inset 0 0 0 6px transparent;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.beat-in,
		.opt-in,
		.quote-in,
		.q-hl,
		.chip-pop,
		.q-magnet {
			animation-duration: 1ms;
			animation-delay: 0ms;
		}
	}
</style>
