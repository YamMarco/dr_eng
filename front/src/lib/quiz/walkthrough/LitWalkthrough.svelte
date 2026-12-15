<script lang="ts">
	// The guided solution of a literature exam (D, F): no text to mark, so one column of
	// coaching, four steps per question: understand, recall, build, check.
	import { trapFocus } from '$lib/focusTrap';
	import AppBar from '$lib/components/AppBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import type { WritingTaskScreen } from '$lib/lesson-screens/types';
	import type { QuizNode } from '../types';
	import { LIT_METHOD, type BuildRole, type LitWalkthrough } from './literature';

	let { quiz, script, onBack }: { quiz: QuizNode; script: LitWalkthrough; onBack: () => void } =
		$props();

	type Beat = { kind: 'q'; q: number; step: number } | { kind: 'done' };

	const STEPS = ['מבינים', 'נזכרים', 'בונים', 'בודקים'];
	const ROLES: { role: BuildRole; label: string; tone: string }[] = [
		{ role: 'answer', label: 'עונים', tone: 'bg-mark-green' },
		{ role: 'detail', label: 'פרט מהיצירה', tone: 'bg-mark-yellow' },
		{ role: 'explain', label: 'מה זה מראה', tone: 'bg-mark-blue' }
	];
	const toneOf = (role: BuildRole) => ROLES.find((r) => r.role === role)!;

	let questions = $derived(
		quiz.parts[0].screens.filter((s): s is WritingTaskScreen => s.type === 'writing-task')
	);

	let beats = $derived<Beat[]>([
		...script.questions.flatMap((_, q) =>
			[0, 1, 2, 3].map((step) => ({ kind: 'q' as const, q, step }))
		),
		{ kind: 'done' }
	]);
	let sections = $derived([
		...script.questions.map((_, q) => ({ label: `שאלה ${q + 1}`, start: q * 4 })),
		{ label: 'סיכום', start: beats.length - 1 }
	]);

	let at = $state(0);
	let beat = $derived(beats[at]);
	let sectionIndex = $derived(sections.findLastIndex((s) => s.start <= at));
	let qs = $derived(beat.kind === 'q' ? script.questions[beat.q] : null);
	let question = $derived(beat.kind === 'q' ? questions[beat.q] : null);
	let details = $derived(qs ? qs.build.filter((b) => b.role === 'detail').length : 0);

	let scrollEl = $state<HTMLElement | null>(null);
	function go(to: number) {
		at = Math.max(0, Math.min(beats.length - 1, to));
		scrollEl?.scrollTo({ top: 0 });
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

<div
	role="dialog"
	aria-modal="true"
	aria-label="פתרון מודרך"
	tabindex="-1"
	{@attach trapFocus}
	class="fixed inset-0 z-50 flex flex-col overscroll-none bg-canvas outline-none"
>
	<AppBar title="פתרון מודרך" onback={onBack} />

	<!-- Where you are: one bar segment per question, filling step by step. -->
	<div class="app-col w-full shrink-0 px-4 pb-3">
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

	<div bind:this={scrollEl} class="min-h-0 flex-1 overflow-y-auto overscroll-contain">
		<div class="app-col w-full px-4 pt-1 pb-6">
			<div class="rounded-3xl bg-surface p-5 ring-1 shadow-card ring-line sm:p-6">
				{#key at}
					<div class="beat-in" aria-live="polite">
						{#if beat.kind === 'q' && qs && question}
							<div class="rounded-2xl bg-canvas p-4">
								<div class="flex items-center justify-between gap-3 text-sm font-bold text-muted">
									<span>שאלה {beat.q + 1}</span>
									{#if question.points}<span>{question.points} נק׳</span>{/if}
								</div>
								<p class="mt-1.5 text-[17px] leading-relaxed font-semibold" lang="en" dir="ltr">
									{question.prompt}
								</p>
							</div>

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
									<p class="mt-2 text-[17px] leading-relaxed font-semibold text-pretty">
										{qs.hebrew}
									</p>
									<p class="mt-4 text-[15px] font-bold">
										{qs.parts.length > 1
											? `${qs.parts.length} חלקים, ועל כל אחד עונים:`
											: 'עונים על:'}
									</p>
									<ol class="mt-2 flex flex-col gap-2">
										{#each qs.parts as part, i (part)}
											<li
												class="item-in flex items-center gap-3 rounded-2xl bg-brand-soft p-3"
												style="--d: {i * 120}ms"
											>
												<span
													class="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-black text-white tabular-nums"
													>{i + 1}</span
												>
												<span class="text-[16px] font-bold text-brand-dark">{part}</span>
											</li>
										{/each}
									</ol>
									{#if qs.words?.length}
										<p class="mt-4 text-[15px] font-bold">מילים שכדאי להכיר:</p>
										<ul class="mt-2 flex flex-wrap gap-2">
											{#each qs.words as [en, he] (en)}
												<li class="rounded-xl bg-canvas px-3 py-1.5 text-[15px] ring-1 ring-line">
													<span class="font-bold" lang="en" dir="ltr">{en}</span>
													<span class="text-muted"> = </span>{he}
												</li>
											{/each}
										</ul>
									{/if}
								{:else if beat.step === 1}
									<h3 class="text-xl font-black tracking-tight">מה נזכרים מהיצירה?</h3>
									<p class="mt-2 text-[17px] leading-relaxed text-pretty">
										בוחרים שני רגעים שונים, ולכל אחד יודעים להגיד מה הוא מראה.
									</p>
									<ul class="mt-4 flex flex-col gap-2.5">
										{#each qs.recall as r, i (r.moment)}
											<li class="item-in rounded-2xl bg-canvas p-4" style="--d: {i * 140}ms">
												<p class="text-[16px] leading-relaxed font-semibold text-pretty">
													<span class="rounded-md bg-mark-yellow px-1 text-mark-ink"
														>רגע {i + 1}</span
													>
													{r.moment}
												</p>
												<p
													class="mt-2 flex items-start gap-1.5 text-[15px] leading-relaxed font-bold text-brand-dark"
												>
													<span aria-hidden="true">←</span>
													<span>{r.shows}</span>
												</p>
											</li>
										{/each}
									</ul>
								{:else if beat.step === 2}
									<h3 class="text-xl font-black tracking-tight">בונים את התשובה</h3>
									<p class="mt-2 text-[15px] font-bold">פותחים כך:</p>
									<ul class="mt-2 flex flex-col gap-1.5" lang="en" dir="ltr">
										{#each qs.starters as starter (starter)}
											<li
												class="rounded-xl bg-canvas px-3 py-2 text-[16px] font-semibold ring-1 ring-line"
											>
												{starter}
											</li>
										{/each}
									</ul>
									<p class="mt-5 flex items-center gap-2 text-sm font-bold text-brand-dark">
										{@render check()}
										תשובה לדוגמה, צבועה לפי התפקיד של כל חלק
									</p>
									<ul class="mt-2 flex flex-wrap gap-1.5" aria-label="מקרא">
										{#each ROLES as r (r.role)}
											<li class="rounded-md px-2 py-0.5 text-sm font-bold text-mark-ink {r.tone}">
												{r.label}
											</li>
										{/each}
									</ul>
									<p
										class="mt-3 rounded-2xl bg-canvas p-4 text-[17px] leading-[1.9] font-semibold"
										lang="en"
										dir="ltr"
									>
										{#each qs.build as piece, i (i)}<span
												class="piece rounded-md px-0.5 text-mark-ink {toneOf(piece.role).tone}"
												style="--d: {i * 260}ms"
												><span class="sr-only" lang="he"
													>({toneOf(piece.role).label})
												</span>{piece.text}</span
											>{/each}
									</p>
								{:else}
									<h3 class="text-xl font-black tracking-tight">בודקים לפני שממשיכים</h3>
									<div class="item-in mt-3 rounded-2xl bg-miss-soft p-4">
										<p class="text-sm font-black text-miss">טעות נפוצה</p>
										<p class="mt-1 text-[16px] leading-relaxed font-semibold text-pretty">
											{qs.trap}
										</p>
									</div>
									<ul class="mt-4 flex flex-col gap-2">
										{#each [...qs.parts.map((p) => `ענינו: ${p}`), `${details} פרטים מהיצירה, שונים זה מזה`, 'כל פרט מוסבר: מה הוא מראה', 'אנגלית: דקדוק, כתיב, סימני פיסוק'] as line, i (line)}
											<li
												class="item-in flex items-center gap-2.5 rounded-2xl bg-canvas p-3 text-[15px] font-semibold"
												style="--d: {120 + i * 90}ms"
											>
												<span class="text-brand">{@render check()}</span>
												{line}
											</li>
										{/each}
									</ul>
								{/if}
							</div>
						{:else}
							<p class="text-sm font-bold text-brand-dark">סיימתם את הפתרון</p>
							<h3 class="mt-1 text-2xl font-black tracking-tight text-balance">
								השיטה, בכל שאלה מחדש
							</h3>
							<ol class="mt-4 flex flex-col gap-2">
								{#each LIT_METHOD as line, i (i)}
									<li
										class="item-in flex items-start gap-3 rounded-2xl bg-canvas p-3.5"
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
		</div>
	</div>

	<footer class="shrink-0 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)]">
		<div class="app-col flex w-full gap-2 px-4 py-3">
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

	.item-in {
		animation: item-in 360ms cubic-bezier(0.2, 0.8, 0.2, 1) var(--d, 0ms) both;
	}
	@keyframes item-in {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
	}

	/* The model answer's pieces light up in reading order. */
	.piece {
		box-decoration-break: clone;
		-webkit-box-decoration-break: clone;
		animation: piece-in 420ms ease-out var(--d, 0ms) both;
	}
	@keyframes piece-in {
		from {
			background-color: transparent;
			color: var(--color-muted);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.beat-in,
		.item-in,
		.piece {
			animation-duration: 1ms;
			animation-delay: 0ms;
		}
	}
</style>
