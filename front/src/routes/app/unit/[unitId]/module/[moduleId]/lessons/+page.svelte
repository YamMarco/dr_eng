<script lang="ts">
	import { afterNavigate, beforeNavigate, pushState } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { ClipboardCheck, FlaskConical } from '@lucide/svelte';
	import { getQuizNodesByModule } from '$lib/quiz';
	import { isLiterature } from '$lib/quiz/examParts';
	import { getQuiz } from '$lib/quizzes';
	import { examRow } from '$lib/quiz/stats';
	import { draw, fade, fly, scale } from 'svelte/transition';
	import { backOut } from 'svelte/easing';
	import AppBar from '$lib/components/AppBar.svelte';
	import Button from '$lib/components/Button.svelte';
	import LessonProgressBar from '$lib/components/LessonProgressBar.svelte';
	import { editStore } from '$lib/content-edit/editStore.svelte';
	import LessonRunner from '$lib/lesson-screens/LessonRunner.svelte';
	import { moduleSections, getLessonMetaBySection, type LessonMeta } from '$lib/content/meta';
	import { lessonForUnits } from '$lib/content/units';
	import { loadLesson } from '$lib/content/load';
	import type { LessonNode } from '$lib/content/types';
	import { contentReady, localizeContent } from '$lib/content/localize.svelte';
	import Loader from '$lib/components/Loader.svelte';
	import { themeForSectionIndex, type SectionTheme } from '$lib/sectionThemes';
	import {
		hasContent,
		isLessonDone,
		isLessonGold,
		isLessonUnlocked,
		markRoundCompleted,
		roundsCompleted as lessonRounds
	} from '$lib/lessonPath';
	import { prefaceSeen } from '$lib/prefaceSeen.svelte';
	import { lessonIcon } from '$lib/lessonIcon';
	import { SvelteMap } from 'svelte/reactivity';
	import { debugStore } from '$lib/debug.svelte';
	import { moduleLocation } from '$lib/moduleLocation.svelte';
	import { lastEngagement } from '$lib/lastEngagement.svelte';
	import { i18n } from '$lib/i18n/index.svelte';
	import WritingLab from '$lib/writing-lab/WritingLab.svelte';
	import DeckGateway from '$lib/deck/DeckGateway.svelte';
	import ChatGateway from '$lib/components/ChatGateway.svelte';
	import { dueToday, getDecks } from '$lib/deck';
	import { MOBILE_BUILD } from '$lib/platform';
	import { auth } from '$lib/auth.svelte';
	import { isPaidLocked } from '$lib/free';
	import UpgradeSheet from '$lib/components/UpgradeSheet.svelte';
	import PlanPill from '$lib/components/PlanPill.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let group = $derived(data.group);
	let mod = $derived(data.mod);
	let hasDeck = $derived(!!getDecks(mod.id));
	let hasChat = $derived(mod.id === 'cobe');

	// The generic canvas graph every module's path is drawn from: every
	// lesson carries its own placement (x, y) and prerequisite lesson ids
	// (AND'd together — empty = a root, unlocked from the start). Sections
	// only contribute grouping (theme color, heading) — all layout and
	// locking flows from this graph, so a module's structure (linear,
	// branching, parallel tracks that converge, ...) is just data.
	const MIN_CANVAS_WIDTH = 400;
	const NODE_HALF_WIDTH = 40; // the big node is h-20 w-20
	const LABEL_HALF_WIDTH = 88; // the node label popup is w-44
	// Authored y positions are stretched at render time so the titles under
	// nodes have room; positions in content stay as authored.
	const Y_SPREAD = 1.4;
	// Extra room added at each section boundary, so a section break reads as
	// bigger than a row break and its divider clears the title above it.
	const SECTION_GAP = 72;
	// A module's path starts here whatever y its sections were authored at (a
	// section shared with another module may sit lower on that module's path).
	const TOP_Y = 80;
	// Room above the lessons for the word-deck gateway, when the module has one.
	const GATEWAY_SPACE = 120;

	/** Nudge (px) that keeps a node's label popup inside the canvas. */
	function labelShift(nodeX: number): number {
		const center = canvasCenter + nodeX;
		// On a screen wider than the canvas the label may hang past it (up to the screen edge).
		const spare = Math.max(0, (viewWidth / fitScale - canvasWidth) / 2);
		return (
			Math.max(0, LABEL_HALF_WIDTH - spare - center) +
			Math.min(0, canvasWidth + spare - center - LABEL_HALF_WIDTH)
		);
	}

	type PathNode = {
		lesson: LessonMeta;
		sectionId: string;
		/** 1-based position within its own section — shown on the node. */
		lessonNumber: number;
		theme: SectionTheme;
		x: number;
		y: number;
		/** No scored questions at all. Shown bigger. */
		isBig: boolean;
	};

	// Every section's lessons, flattened into one graph. Section order only
	// matters for which color a section's nodes get — actual unlocking is
	// driven entirely by each lesson's own `prerequisites`.
	let nodes = $derived.by(() => {
		const result: PathNode[] = [];
		// Sections ordered top to bottom by their topmost node; each one is
		// pushed down by one SECTION_GAP per distinct start row above it
		// (side-by-side sections share a start row, so they stay aligned).
		const topY = (id: string) => Math.min(...getLessonMetaBySection(id).map((l) => l.position.y));
		const sections = moduleSections(mod.id);
		const verticalOrder = sections
			.filter((section) => getLessonMetaBySection(section.id).length > 0)
			.map((section) => section.id)
			.sort((a, b) => topY(a) - topY(b));
		const top = TOP_Y + (hasDeck || hasChat ? GATEWAY_SPACE : 0);
		const shiftY = verticalOrder.length ? top - topY(verticalOrder[0]) : 0;
		const startRows = [...new Set(verticalOrder.map(topY))];
		sections.forEach((section, sectionIndex) => {
			const theme = themeForSectionIndex(sectionIndex);
			const sectionOffset = startRows.indexOf(topY(section.id)) * SECTION_GAP;
			getLessonMetaBySection(section.id).forEach((lesson, lessonIndexInSection) => {
				result.push({
					lesson,
					sectionId: section.id,
					lessonNumber: lessonIndexInSection + 1,
					theme,
					x: lesson.position.x,
					y: (lesson.position.y + shiftY) * Y_SPREAD + sectionOffset,
					isBig: lesson.big
				});
			});
		});
		return result;
	});

	let nodeById = $derived(new SvelteMap(nodes.map((node) => [node.lesson.id, node])));

	// Literature (D, F): an exam node one row under the last lesson of each work that has an
	// exam (the quiz's `section`), in the work's color, linking to the exam. Never locked,
	// like the exam list.
	const EXAM_GAP = 120 * Y_SPREAD;
	let examNodes = $derived.by(() =>
		getQuizNodesByModule(mod.id).flatMap((quiz) => {
			const listed = getQuiz(quiz.id);
			if (!listed || !quiz.section || !isLiterature(quiz)) return [];
			const inSection = nodes.filter((node) => node.sectionId === quiz.section);
			// the section's last lesson: one no other lesson of the section requires, lowest down
			const required = new Set(inSection.flatMap((node) => node.lesson.required));
			const last = inSection
				.filter((node) => !required.has(node.lesson.id))
				.sort((a, b) => b.y - a.y)[0];
			if (!last) return [];
			return [
				{
					id: quiz.id,
					from: last,
					x: last.x,
					y: last.y + EXAM_GAP,
					theme: last.theme,
					best: examRow(listed).best
				}
			];
		})
	);

	// One divider per section, above that section's topmost node (not array
	// order — an intro node may be authored last in the file). Centred on the
	// canvas, in the section's color, so it never reads as a node title.
	// Sections that start on the same row sit side by side: their heading is a
	// narrow pill over their own column instead.
	let sectionHeadings = $derived.by(() => {
		const top = new SvelteMap<
			string,
			{ sectionId: string; theme: SectionTheme; y: number; x: number; column: boolean }
		>();
		for (const node of nodes) {
			const cur = top.get(node.sectionId);
			if (cur && cur.y <= node.y) continue;
			top.set(node.sectionId, {
				sectionId: node.sectionId,
				theme: node.theme,
				y: node.y,
				x: node.x,
				column: false
			});
		}
		const headings = [...top.values()];
		for (const heading of headings) {
			heading.column = headings.some((h) => h !== heading && h.y === heading.y);
		}
		return headings;
	});

	// Sized to the real node extents (nodes sit at +-x from the centre, so their
	// circles poke out past the nominal width) — symmetric so x stays centre-relative.
	let canvasWidth = $derived(
		Math.max(
			MIN_CANVAS_WIDTH,
			2 * nodes.reduce((max, node) => Math.max(max, Math.abs(node.x) + NODE_HALF_WIDTH), 0)
		)
	);
	let canvasCenter = $derived(canvasWidth / 2);

	// Fit-to-width: on narrow phones the fixed-width canvas is shrunk (never
	// enlarged) so it can't push the page wider than the screen.
	let viewWidth = $state(0);
	let fitScale = $derived(viewWidth ? Math.min(1, viewWidth / canvasWidth) : 1);

	// Straight connector lines from each prerequisite to its dependent node.
	let edges = $derived.by(() => {
		const result: {
			id: string;
			x1: number;
			y1: number;
			x2: number;
			y2: number;
			targetY: number;
		}[] = [];
		for (const node of nodes) {
			for (const prereqId of node.lesson.required) {
				const from = nodeById.get(prereqId);
				if (!from) continue;
				result.push({
					id: `${prereqId}->${node.lesson.id}`,
					x1: canvasCenter + from.x,
					y1: from.y + (from.isBig ? 40 : 32),
					x2: canvasCenter + node.x,
					y2: node.y + (node.isBig ? 40 : 32),
					targetY: node.y
				});
			}
		}
		for (const exam of examNodes)
			result.push({
				id: `${exam.from.lesson.id}->${exam.id}`,
				x1: canvasCenter + exam.from.x,
				y1: exam.from.y + (exam.from.isBig ? 40 : 32),
				x2: canvasCenter + exam.x,
				y2: exam.y + 32,
				targetY: exam.y
			});
		return result;
	});

	let canvasHeight = $derived(
		[...nodes, ...examNodes].reduce((max, node) => Math.max(max, node.y), 0) + 200
	);

	// Load-up animation for the path: every node sharing a y (parallel-track
	// rows converge on the same value) pops in together, row by row, starting
	// at whichever row will land at the top of the screen — the student's
	// last-known position on a return visit (see moduleLocation below), or
	// literally the first row on a first visit. Rows above that point just
	// appear without a wait since scrolling put them off-screen anyway.
	const reducedMotion =
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const ROW_STAGGER_MS = 55;
	const ROW_STAGGER_CAP_MS = 400;
	let lastLessonId = $derived(moduleLocation.get(mod.id));
	let rowOrder = $derived.by(() => {
		const ys = [...new Set(nodes.map((node) => node.y))].sort((a, b) => a - b);
		return new Map(ys.map((y, row) => [y, row]));
	});
	let anchorRow = $derived.by(() => {
		const anchorNode = lastLessonId ? nodeById.get(lastLessonId) : undefined;
		return rowOrder.get(anchorNode?.y ?? 0) ?? 0;
	});
	function delayForY(y: number): number {
		if (reducedMotion) return 0;
		const rowsBelowAnchor = Math.max(0, (rowOrder.get(y) ?? 0) - anchorRow);
		return 40 + Math.min(rowsBelowAnchor * ROW_STAGGER_MS, ROW_STAGGER_CAP_MS);
	}
	function edgeDelay(targetY: number): number {
		return reducedMotion ? 0 : Math.max(0, delayForY(targetY) - 60);
	}

	// Jump straight to wherever the student left off, with that row centered
	// (what's done above, what's next below), instead of the top of a possibly
	// long path. Instant
	// (no smooth scroll) so it doesn't fight with the pop-in animation
	// starting at the same time. Runs after navigation, not on mount: SvelteKit
	// resets the scroll to the top after mounting, which would undo the jump.
	function jumpToAnchor() {
		// A `?lesson=` param (from the home page's "continue" card) opens that
		// lesson straight into the runner instead of just scrolling to it.
		const requestedId = page.url.searchParams.get('lesson');
		const requestedNode = requestedId ? nodeById.get(requestedId) : undefined;
		if (requestedNode && isUnlocked(requestedNode)) {
			openNode(requestedNode);
			return;
		}
		// A `?section=` param (from the module page's skill rows) lands on that part:
		// its next open lesson, else its top. A new student has no last lesson, so
		// "start here" is the last resort.
		const sectionParam = page.url.searchParams.get('section');
		const sectionNodes = nodes
			.filter((node) => node.sectionId === sectionParam)
			.sort((a, b) => a.y - b.y);
		const sectionAnchor =
			sectionNodes.find((node) => !isDone(node.lesson.id) && isUnlocked(node)) ?? sectionNodes[0];
		const anchorId = sectionAnchor?.lesson.id ?? lastLessonId ?? startNodeId;
		if (!anchorId) return;
		document
			.querySelector(`[data-lesson-node-id="${CSS.escape(anchorId)}"]`)
			?.scrollIntoView({ block: 'center' });
	}

	// Entering /edit and coming back (a fresh navigation, so the browser's own
	// scroll restore doesn't apply) must land on the same spot of the path.
	const scrollKey = () => `lessons-scroll:${mod.id}`;
	beforeNavigate(() => {
		try {
			sessionStorage.setItem(scrollKey(), String(window.scrollY));
		} catch {
			// storage unavailable: fall back to the usual last-lesson jump
		}
	});
	afterNavigate(({ from }) => {
		if (!from?.url?.pathname.startsWith('/edit')) return jumpToAnchor();
		try {
			const y = Number(sessionStorage.getItem(scrollKey()));
			if (y > 0) window.scrollTo({ top: y, behavior: 'instant' });
		} catch {
			// ignore
		}
	});

	function isDone(lessonId: string): boolean {
		return isLessonDone(lessonId);
	}

	function roundsCompleted(lessonId: string): number {
		return lessonRounds(lessonId);
	}

	function totalRounds(node: PathNode): number {
		return node.lesson.rounds;
	}

	/** The round to open next: the first not-yet-completed one, capped at the last. */
	function nextRoundIndex(node: PathNode): number {
		return Math.min(roundsCompleted(node.lesson.id), totalRounds(node) - 1);
	}

	function isUnlocked(node: PathNode): boolean {
		return isLessonUnlocked(node.lesson);
	}

	// The node to play next (topmost open one): gets a gentle pulse ring.
	let currentId = $derived.by(() => {
		let best: PathNode | undefined;
		for (const node of nodes) {
			if (isDone(node.lesson.id) || !isUnlocked(node)) continue;
			if (!best || node.y < best.y) best = node;
		}
		return best?.lesson.id;
	});

	// Nodes this close to the canvas top open their label below, so the title bar never cuts it.
	const LABEL_FLIP_Y = 250;

	// Which node's title+start label is showing (click to toggle, not hover).
	let openLabelId = $state<string | null>(null);

	// The free version: a lesson the plan doesn't cover opens the upgrade sheet instead.
	let upgradeOpen = $state(false);

	function toggleLabel(lessonId: string) {
		if (isPaidLocked(lessonId)) {
			openLabelId = null;
			upgradeOpen = true;
			return;
		}
		openLabelId = openLabelId === lessonId ? null : lessonId;
		// Warm the lesson's content, so "start" opens at once.
		if (openLabelId) loadLesson(lessonId).catch(() => {});
	}

	// Which node (and which of its rounds) is currently open in the runner —
	// null activeId means we're showing the path.
	let activeId = $state<string | null>(null);
	let activeRoundIndex = $state(0);

	let activeNode = $derived(activeId ? nodeById.get(activeId) : undefined);

	// The open lesson's screens: the path itself only holds metadata, the content loads here.
	let activeLesson = $state.raw<LessonNode>();
	let loadFailed = $state(false);
	$effect(() => {
		const id = activeId;
		activeLesson = undefined;
		loadFailed = false;
		if (!id) return;
		let stale = false;
		loadLesson(id)
			.then((lesson) => {
				if (stale) return;
				if (lesson) activeLesson = lesson;
				else loadFailed = true;
			})
			.catch(() => {
				if (!stale) loadFailed = true;
			});
		return () => (stale = true);
	});

	// "Start here" points a brand-new student at the topmost open node; once
	// anything is done the path speaks for itself.
	let startNodeId = $derived.by(() => {
		if (nodes.some((node) => isDone(node.lesson.id))) return undefined;
		let best: PathNode | undefined;
		for (const node of nodes) {
			if (!isUnlocked(node)) continue;
			if (!best || node.y < best.y) best = node;
		}
		return best?.lesson.id;
	});

	// "Continue to next lesson" keeps the flow going: the first dependent (top
	// to bottom, then by x) that this lesson's completion opens. At a fork the
	// student can still pick another branch from the path.
	function nextNode(node: PathNode): PathNode | undefined {
		return nodes
			.filter(
				(n) =>
					n.lesson.required.includes(node.lesson.id) &&
					!isDone(n.lesson.id) &&
					hasContent(n.lesson) &&
					!isPaidLocked(n.lesson.id) &&
					// Predict the unlock state right after this lesson gets marked done.
					n.lesson.required.every((id) => id === node.lesson.id || isDone(id))
			)
			.sort((a, b) => a.y - b.y || a.x - b.x)[0];
	}

	let hasNextLesson = $derived(!!activeNode && !!nextNode(activeNode));

	function openNode(node: PathNode) {
		openLabelId = null;
		wasDoneBeforePass = null;
		enterRunner();
		activeId = node.lesson.id;
		activeRoundIndex = nextRoundIndex(node);
		remember(node.lesson.id);
	}

	function remember(lessonId: string) {
		moduleLocation.set(mod.id, lessonId);
		lastEngagement.record({ kind: 'lesson', moduleId: mod.id, id: lessonId });
	}

	function closeNode() {
		// Left from the finish screen: the round is already saved, the path still celebrates.
		if (activeId && wasDoneBeforePass !== null) celebrateIfNewlyDone(activeId, wasDoneBeforePass);
		wasDoneBeforePass = null;
		activeId = null;
		exitRunner();
	}

	// The node that just flipped to "done" and is due a celebratory pop the
	// moment the path is visible again — cleared once the animation's played.
	let justCompletedId = $state<string | null>(null);

	function celebrateIfNewlyDone(lessonId: string, wasDone: boolean) {
		if (wasDone || !isDone(lessonId)) return;
		justCompletedId = lessonId;
		setTimeout(() => {
			if (justCompletedId === lessonId) justCompletedId = null;
		}, 900);
	}

	// The round is saved the moment its finish screen shows (passRound), so leaving from
	// there keeps it; the finish buttons save again (a no-op then) and navigate.
	// Whether the node was done before that save; null = not passed yet.
	let wasDoneBeforePass: boolean | null = null;

	function passRound() {
		if (!activeId) return;
		wasDoneBeforePass ??= isDone(activeId);
		markRoundCompleted(activeId, activeRoundIndex);
	}

	function completeRound(lessonId: string) {
		const wasDone = wasDoneBeforePass ?? isDone(lessonId);
		markRoundCompleted(lessonId, activeRoundIndex);
		celebrateIfNewlyDone(lessonId, wasDone);
		wasDoneBeforePass = null;
	}

	function finishNode() {
		if (activeId) completeRound(activeId);
		activeId = null;
		exitRunner();
	}

	function nextRound() {
		if (!activeId) return;
		completeRound(activeId);
		activeRoundIndex += 1;
	}

	function finishNodeAndContinue() {
		if (!activeNode) return;
		completeRound(activeNode.lesson.id);
		const next = nextNode(activeNode);
		if (!next) {
			activeId = null;
			exitRunner();
			return;
		}
		activeId = next.lesson.id;
		activeRoundIndex = nextRoundIndex(next);
		remember(next.lesson.id);
	}

	function dismissLabelOnOutsideClick(event: MouseEvent) {
		if (openLabelId === null) return;
		const target = event.target as HTMLElement;
		if (!target.closest('[data-lesson-node]')) openLabelId = null;
	}

	// Debug-only writing lab. It stays outside the real lesson graph and never
	// changes progress or scores while the two prototype flows are evaluated.
	let writingLabOpen = $state(false);

	// The runner is an overlay, not a route: it gets its own history entry so the
	// phone's Back closes it (returning to this path) instead of leaving the page.
	function enterRunner() {
		pushState('', { runner: true });
	}
	function exitRunner() {
		if (page.state.runner) history.back();
	}
	function closeWritingLab() {
		writingLabOpen = false;
		exitRunner();
	}
	$effect(() => {
		if (!page.state.runner) {
			activeId = null;
			writingLabOpen = false;
		}
	});
</script>

<svelte:window onclick={dismissLabelOnOutsideClick} />

<AppBar
	title="{i18n.dict.lessons.titlePrefix} {mod.letter}"
	back="/app/unit/{group.id}/module/{mod.id}"
>
	{#snippet trailing()}
		<!-- In the bar rather than floating, so they never cover path nodes. -->
		<div class="flex items-center gap-2">
			{#if debugStore.enabled}
				<!-- Debug-only: showcase of every LLM (layer 2) grading output. -->
				<button
					type="button"
					onclick={() => {
						enterRunner();
						writingLabOpen = true;
					}}
					aria-label="תצוגת בדיקת AI"
					title="תצוגת בדיקת AI (שכבה 2)"
					class="flex h-11 w-11 items-center justify-center rounded-lg border border-dashed border-ink/40 text-ink/60 active:scale-95"
				>
					<FlaskConical size={18} aria-hidden="true" />
				</button>
			{/if}
			<!-- Open this module's map in the /edit workspace (any module with a
			     lesson path). /edit itself is password-gated on the deployed site.
			     Detachable — see src/lib/content-edit/README.md. -->
			{#if nodes.length > 0 && !MOBILE_BUILD && auth.isAdmin}
				<a
					href="{resolve('/edit')}?module={mod.id}&units={group.units}"
					title="עריכת תוכן"
					class="inline-flex min-h-11 items-center rounded-lg border border-line px-3 text-xs font-bold hover:bg-line/60"
				>
					✎ ערוך
				</a>
			{/if}
		</div>
	{/snippet}
</AppBar>

<main class="app-col flex-1 overflow-x-clip px-4 pt-4 pb-12">
	{#if nodes.length === 0}
		<div
			class="flex flex-col items-center rounded-3xl border-2 border-dashed border-line bg-surface/60 px-6 py-14 text-center"
		>
			<span
				class="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-ink/60"
			>
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="h-7 w-7"
					aria-hidden="true"
				>
					<circle cx="12" cy="12" r="9" />
					<path d="M12 8v4l2.5 2.5" />
				</svg>
			</span>
			<p class="mt-4 font-semibold">{i18n.dict.lessons.emptyTitle(mod.letter)}</p>
		</div>
	{:else}
		<div bind:clientWidth={viewWidth} class="w-full">
			<div
				class="relative mx-auto"
				style="width: {canvasWidth * fitScale}px; height: {canvasHeight * fitScale}px"
			>
				<div
					class="absolute top-0 left-0 origin-top-left"
					style="width: {canvasWidth}px; height: {canvasHeight}px; transform: scale({fitScale})"
				>
					<svg
						class="pointer-events-none absolute inset-0"
						width={canvasWidth}
						height={canvasHeight}
						viewBox="0 0 {canvasWidth} {canvasHeight}"
						aria-hidden="true"
					>
						{#each edges as edge (edge.id)}
							<line
								x1={edge.x1}
								y1={edge.y1}
								x2={edge.x2}
								y2={edge.y2}
								class="stroke-line"
								stroke-width="3"
								stroke-linecap="round"
								in:draw={{ duration: 220, delay: edgeDelay(edge.targetY) }}
							/>
						{/each}
					</svg>

					{#if hasDeck}
						<div class="absolute inset-x-0 top-4 flex justify-center" in:fade={{ duration: 180 }}>
							<DeckGateway unitId={group.id} moduleId={mod.id} due={dueToday(mod.id)} />
						</div>
					{:else if hasChat}
						<div class="absolute inset-x-0 top-4 flex justify-center" in:fade={{ duration: 180 }}>
							<ChatGateway unitId={group.id} moduleId={mod.id} />
						</div>
					{/if}

					{#each sectionHeadings as heading (heading.sectionId)}
						<!-- Section divider: a hairline across the canvas with the section's
						     name in a pill of its own color - unlike node titles (small, plain).
						     Side-by-side sections get a narrow pill over their column. -->
						{#if heading.column}
							<p
								class="absolute w-28 -translate-x-1/2 rounded-2xl px-2 py-1 text-center text-xs leading-tight font-extrabold shadow-sm {heading
									.theme.soft}"
								style="left: {canvasCenter + heading.x}px; top: {heading.y - 62}px"
								in:fade={{ duration: 180, delay: reducedMotion ? 0 : 40 }}
							>
								{i18n.title(heading.sectionId, mod.id)}
							</p>
						{:else}
							<div
								class="absolute inset-x-0 flex items-center justify-center"
								style="top: {heading.y - 56}px"
								in:fade={{ duration: 180, delay: reducedMotion ? 0 : 40 }}
							>
								<span class="absolute inset-x-6 h-px bg-line" aria-hidden="true"></span>
								<p
									class="relative rounded-full px-4 py-1.5 text-sm font-extrabold shadow-sm ring-4 ring-canvas {heading
										.theme.soft}"
								>
									{i18n.title(heading.sectionId, mod.id)}
								</p>
							</div>
						{/if}
					{/each}

					{#each nodes as node, nodeIndex (node.lesson.id)}
						{@const unlocked = isUnlocked(node)}
						{@const done = isDone(node.lesson.id)}
						{@const paid = isPaidLocked(node.lesson.id)}
						{@const allRounds = isLessonGold(node.lesson)}
						{@const size = node.isBig ? 'h-20 w-20 text-3xl' : 'h-16 w-16 text-2xl'}
						<div
							data-lesson-node
							data-lesson-node-id={node.lesson.id}
							class="absolute -translate-x-1/2 scroll-mt-24 transition-opacity {unlocked ||
							done ||
							paid
								? ''
								: 'opacity-40'} {openLabelId === node.lesson.id ? 'z-10' : ''}"
							style="left: {canvasCenter + node.x}px; top: {node.y}px; --puck-border: {node.theme
								.nodeShadow}; --puck-lip: {node.theme.nodeFace}; --shine-delay: {(nodeIndex % 6) *
								1.2}s"
							in:scale={{ start: 0.35, duration: 300, delay: delayForY(node.y), easing: backOut }}
						>
							<!-- Unlocked-and-playable nodes get a push-button cap: the rim (this
					     element) stays put, the inner .node-face recedes on tap (see
					     layout.css) — done/locked stay flat (badge, not a pressable CTA). -->
							<button
								type="button"
								disabled={!unlocked && !paid}
								title={unlocked
									? undefined
									: paid
										? i18n.dict.paywall.locks.free.title
										: i18n.dict.lesson.lessonLocked}
								aria-label={i18n.dict.lessons.nodeLabel(
									i18n.title(node.lesson.id),
									done ? 'done' : unlocked ? 'open' : 'locked'
								)}
								onclick={() => toggleLabel(node.lesson.id)}
								class="flex shrink-0 items-center justify-center rounded-full font-extrabold transition-colors {size} {node
									.lesson.id === justCompletedId
									? 'motion-safe:animate-pop-correct'
									: ''} {node.lesson.id === currentId ? 'node-current' : ''} {unlocked
									? done
										? allRounds
											? 'node-gold text-ink'
											: node.theme.soft
										: 'node-socket'
									: paid
										? `${node.theme.soft} opacity-70`
										: 'cursor-not-allowed bg-line/60 text-muted'}"
							>
								<span
									class="flex items-center justify-center rounded-full {unlocked && !done
										? 'node-face'
										: ''}"
								>
									{#if done && !paid}
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="2.5"
											stroke-linecap="round"
											stroke-linejoin="round"
											class="h-7 w-7"
											aria-hidden="true"
										>
											<path d="M20 6 9 17l-5-5" />
										</svg>
									{:else if unlocked}
										{lessonIcon(node.lesson.id)}
									{:else}
										<svg
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="2"
											stroke-linecap="round"
											stroke-linejoin="round"
											class="h-6 w-6"
											aria-hidden="true"
										>
											<rect x="4" y="10" width="16" height="10" rx="2" />
											<path d="M8 10V7a4 4 0 0 1 8 0v3" />
										</svg>
									{/if}
								</span>
							</button>

							{#if unlocked || done || paid}
								<!-- Title under open/finished nodes so the path reads without tapping;
								     locked nodes stay icon-only to keep focus on what's playable. A lesson
								     the free version locks shows its title and the plan pill: it's
								     there to see, a subscription away. -->
								<div
									class="pointer-events-none absolute top-full left-1/2 mt-1.5 flex w-28 -translate-x-1/2 flex-col items-center gap-1 text-center"
								>
									{#if node.lesson.id === startNodeId && !sectionHeadings.some((h) => h.column)}
										<span class="rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold text-white">
											{i18n.dict.lessons.startHere}
										</span>
									{/if}
									<span
										class="line-clamp-2 rounded-md bg-canvas/90 px-1.5 text-xs leading-tight font-bold {done
											? 'text-muted'
											: 'text-ink'}"
									>
										{i18n.title(node.lesson.id)}
									</span>
									{#if paid}<PlanPill />{/if}
								</div>
							{/if}

							{#if unlocked && openLabelId === node.lesson.id}
								{@const completed = roundsCompleted(node.lesson.id)}
								{@const started = completed > 0}
								{@const required = node.lesson.requiredRounds ?? 1}
								{@const below = node.y < LABEL_FLIP_Y}
								<!-- Click-triggered label instead of a full-screen modal: title + start
						     (or, once round 1 is done, the next round to play). A node that
						     needs more than one passed round shows that up front — before
						     the first attempt, not just once one's already underway — so
						     it reads as "3 rounds to open the next step", not a surprise. -->
								<div
									in:fly={{ y: below ? -10 : 10, duration: 200, easing: backOut }}
									out:fade={{ duration: 90 }}
									class="absolute left-1/2 z-10 flex w-44 flex-col {below
										? 'top-full mt-20'
										: 'bottom-full mb-3'} gap-3 rounded-2xl bg-surface p-4 pb-6 text-center shadow-xl ring-1 ring-line/70"
									style="translate: calc(-50% + {labelShift(node.x)}px)"
								>
									<div class="flex flex-col gap-2">
										<p class="text-sm font-bold">{i18n.title(node.lesson.id)}</p>
										{#if required > 1 && completed < required}
											<p class="text-[11px] font-semibold text-muted">
												{i18n.dict.lesson.roundsRequiredHint(required)}
											</p>
										{/if}
										{#if started || required > 1}
											<LessonProgressBar
												compact
												segments={Array.from({ length: node.lesson.rounds }, () => 1)}
												current={Math.min(completed, totalRounds(node))}
											/>
										{/if}
									</div>
									<Button class="px-3! whitespace-nowrap" onclick={() => openNode(node)}>
										{started
											? i18n.dict.lesson.startRound(nextRoundIndex(node) + 1)
											: i18n.dict.lesson.start}
									</Button>
									{#if editStore.available}
										<!-- Open this lesson in the /edit workspace (dev, or once
								     unlocked on the deployed site). Detachable — see
								     src/lib/content-edit/README.md. -->
										<a
											href="{resolve('/edit')}?section={node.lesson.section}&lesson={node.lesson
												.id}&units={group.units}"
											class="inline-flex items-center justify-center gap-1 rounded-xl border-2 border-dashed border-ink/40 px-3 py-1.5 text-xs font-semibold text-ink/70"
										>
											✎ ערוך
										</a>
									{/if}
								</div>
							{/if}
						</div>
					{/each}

					{#each examNodes as exam (exam.id)}
						<!-- A rounded square, not a round lesson puck: it opens the work's exam. -->
						<div
							class="absolute -translate-x-1/2"
							style="left: {canvasCenter + exam.x}px; top: {exam.y}px"
							in:scale={{ start: 0.35, duration: 300, delay: delayForY(exam.y), easing: backOut }}
						>
							<a
								href={resolve('/app/unit/[unitId]/module/[moduleId]/exam/[quizId]', {
									unitId: group.id,
									moduleId: mod.id,
									quizId: exam.id
								})}
								aria-label={i18n.dict.lessons.examNode(i18n.title(exam.id))}
								class="flex h-16 w-16 items-center justify-center rounded-2xl shadow-md transition active:scale-95 {exam
									.theme.node}"
							>
								<ClipboardCheck size={28} aria-hidden="true" />
							</a>
							<div
								class="pointer-events-none absolute top-full left-1/2 mt-1.5 flex w-28 -translate-x-1/2 flex-col items-center gap-1 text-center"
							>
								<span
									class="rounded-md bg-canvas/90 px-1.5 text-xs leading-tight font-bold text-ink"
								>
									{i18n.dict.lessons.examNodeTitle}
								</span>
								{#if exam.best !== undefined}
									<span class="rounded-full px-2 py-0.5 text-xs font-bold {exam.theme.soft}">
										{i18n.dict.quizzes.statusBest(exam.best)}
									</span>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</div>
		</div>
	{/if}
</main>

<UpgradeSheet bind:open={upgradeOpen} lesson />

{#if writingLabOpen}
	<WritingLab onclose={closeWritingLab} />
{/if}

{#if activeNode && loadFailed}
	<!-- The lesson's content could not load (offline, or a tab left open across a deploy). -->
	<div
		role="alert"
		class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-canvas p-6 text-center"
	>
		<p class="text-xl font-bold">{i18n.dict.error.defaultMessage}</p>
		<p class="text-muted">{i18n.dict.error.crashSubtitle}</p>
		<Button onclick={closeNode}>{i18n.dict.common.close}</Button>
	</div>
{:else if activeNode && (!activeLesson || !contentReady(i18n.language))}
	<!-- The lesson's screens (and its translation table) are still on their way. -->
	<div class="fixed inset-0 z-50 flex bg-canvas"><Loader screen size="lg" showLabel /></div>
{:else if activeNode && activeLesson}
	<!-- Keyed so "continue to next lesson"/"continue to next round" force a
	     full remount instead of just handing the same runner instance new
	     `lesson`/`roundIndex` props. -->
	{#key `${activeId}-${activeRoundIndex}`}
		<LessonRunner
			lesson={localizeContent(lessonForUnits(activeLesson, group.units), i18n.language)}
			roundIndex={activeRoundIndex}
			skipPreface={prefaceSeen.has(activeNode.lesson.id)}
			onPrefaceSeen={() => prefaceSeen.add(activeNode.lesson.id)}
			lessonLabel={i18n.title(activeNode.lesson.id)}
			roundLabel={totalRounds(activeNode) > 1
				? i18n.dict.lesson.roundLabel(activeRoundIndex + 1, totalRounds(activeNode))
				: undefined}
			{hasNextLesson}
			onExit={closeNode}
			onPass={passRound}
			onFinish={finishNode}
			onFinishAndContinue={finishNodeAndContinue}
			onNextRound={nextRound}
		/>
	{/key}
{/if}
