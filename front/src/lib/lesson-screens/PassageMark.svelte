<script
	lang="ts"
	generics="T extends { key: string | number; text: string; rowClass?: string; words?: WordSpan[] }"
>
	import { i18n } from '$lib/i18n/index.svelte';
	import Md from '$lib/components/Md.svelte';
	import { getContext, untrack, type Snippet } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { MARK_BG, MARK_NAMES, type Highlight, type MarkColor } from './passageMarks';
	import MarkerBar from './MarkerBar.svelte';
	import { MarkerTool, PASSAGE_MARKER } from './markerTool.svelte';
	import WordTip from './WordTip.svelte';
	import type { WordSpan } from '$lib/quiz/wordHelp/types';

	// On touch screens the passage can't be selected (no copy menu, no handles): a marker
	// bar replaces it - pick a color (or the eraser), drag over text to paint it. Scrolling is
	// off while a color is on; the hand brings it back. Mouse screens keep select-then-color.
	// Reusable "select text, pick a highlight color" tool for reading
	// passages - shared by the standalone Passage screen (with its
	// line-number/roman-numeral gutter via `leading`) and exam passage-mcq
	// screens (no gutter). Segments are computed from plain-text offsets, so
	// highlighting only lines up correctly on lines with no inline markdown
	// (the norm for reading passages).
	// `marks` seeds the highlights and `onMarks` reports each change, so a parent
	// can carry them over to another instance of the same passage.
	let {
		lines,
		leading,
		marks,
		onMarks
	}: {
		lines: T[];
		leading?: Snippet<[T]>;
		marks?: Highlight[];
		onMarks?: (highlights: Highlight[]) => void;
	} = $props();

	let highlights = $state<Highlight[]>(untrack(() => marks ?? []));
	let pendingSelection = $state<{ lineKey: string; start: number; end: number } | null>(null);
	let toolbarPos = $state<{ top: number; left: number } | null>(null);
	let toolbarEl = $state<HTMLElement | null>(null);

	const touch = new MediaQuery('pointer: coarse');
	// A quiz provides the marker so its bar sits in the page's own row; anywhere else the
	// passage brings its own bar.
	const provided = getContext<MarkerTool | undefined>(PASSAGE_MARKER);
	const marker = provided ?? new MarkerTool();
	let tool = $derived(marker.tool);
	let marking = $derived(touch.current && tool !== 'hand');
	let drag = $state<{ lineKey: string; start: number; end: number } | null>(null);
	let dragFrom: { p: Element; at: number } | null = null;

	type Segment = { text: string; color: MarkColor | null; word: WordSpan | null; live: boolean };

	// Cut the line wherever a highlight or a tap-to-translate word starts or ends.
	function segmentsFor(line: T): Segment[] {
		const spans = highlights.filter((h) => h.lineKey === String(line.key));
		const words = line.words ?? [];
		const live = drag && drag.lineKey === String(line.key) ? drag : null;
		if (spans.length === 0 && words.length === 0 && !live)
			return [{ text: line.text, color: null, word: null, live: false }];
		// Local to this call, never read reactively.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const cuts = new Set([0, line.text.length]);
		for (const h of spans) {
			cuts.add(Math.min(h.start, line.text.length));
			cuts.add(Math.min(h.end, line.text.length));
		}
		for (const w of words) {
			cuts.add(w.start);
			cuts.add(w.end);
		}
		if (live) {
			cuts.add(Math.min(live.start, line.text.length));
			cuts.add(Math.min(live.end, line.text.length));
		}
		const points = [...cuts].sort((a, b) => a - b);
		const segs: Segment[] = [];
		for (let i = 0; i < points.length - 1; i++) {
			const [a, b] = [points[i], points[i + 1]];
			segs.push({
				text: line.text.slice(a, b),
				color: spans.find((h) => h.start <= a && h.end >= b)?.color ?? null,
				word: words.find((w) => w.start <= a && w.end >= b) ?? null,
				live: !!live && live.start <= a && live.end >= b
			});
		}
		return segs;
	}

	// The tapped word and where it is, for its Hebrew box.
	let openWord = $state.raw<{ word: WordSpan; anchor: DOMRect } | null>(null);
	const tipId = `word-tip-${Math.random().toString(36).slice(2, 8)}`;

	function toggleWord(e: Event, word: WordSpan) {
		// Dragging across words selects text (to highlight): not a tap. With a marker on, a
		// tap paints instead.
		if (marking || !window.getSelection()?.isCollapsed) return;
		const anchor = (e.currentTarget as HTMLElement).getBoundingClientRect();
		openWord = openWord?.word === word ? null : { word, anchor };
	}

	function wordKey(e: KeyboardEvent, word: WordSpan) {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		e.preventDefault();
		toggleWord(e, word);
	}

	// Character offset of (node, offset) within container's flattened text -
	// works across inline tags without needing a plain text node reference.
	function textOffset(container: Node, node: Node, offset: number): number {
		const range = document.createRange();
		range.selectNodeContents(container);
		range.setEnd(node, offset);
		return range.toString().length;
	}

	// `selectionchange` (debounced until the selection settles) instead of
	// `mouseup`: phones never fire mouseup after a long-press text selection,
	// so the color toolbar used to appear on desktop only.
	let settle: ReturnType<typeof setTimeout> | undefined;
	function onSelectionChange() {
		clearTimeout(settle);
		settle = setTimeout(readSelection, 250);
	}

	function readSelection() {
		const sel = window.getSelection();
		if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
		const range = sel.getRangeAt(0);
		const startEl =
			range.startContainer.nodeType === Node.TEXT_NODE
				? range.startContainer.parentElement
				: (range.startContainer as Element);
		const endEl =
			range.endContainer.nodeType === Node.TEXT_NODE
				? range.endContainer.parentElement
				: (range.endContainer as Element);
		const startP = startEl?.closest('p[data-line-key]');
		const endP = endEl?.closest('p[data-line-key]');
		if (!startP || !endP || startP !== endP) return;

		const lineKey = startP.getAttribute('data-line-key') as string;
		const a = textOffset(startP, range.startContainer, range.startOffset);
		const b = textOffset(startP, range.endContainer, range.endOffset);
		const start = Math.min(a, b);
		const end = Math.max(a, b);
		if (start === end) return;

		const rect = range.getBoundingClientRect();
		pendingSelection = { lineKey, start, end };
		toolbarPos = toolbarAt(rect);
	}

	function toolbarAt(rect: DOMRect) {
		return { top: Math.max(8, rect.top - 44), left: rect.left + rect.width / 2 };
	}

	// Trackpad scrolling fires tiny/inertial scroll events: follow the selection
	// instead of closing the toolbar on the first one.
	function onScroll() {
		const sel = window.getSelection();
		if (!pendingSelection || !sel || sel.rangeCount === 0 || sel.isCollapsed) return;
		toolbarPos = toolbarAt(sel.getRangeAt(0).getBoundingClientRect());
	}

	function applyColor(color: MarkColor | null) {
		if (!pendingSelection) return;
		paint(pendingSelection.lineKey, pendingSelection.start, pendingSelection.end, color);
		window.getSelection()?.removeAllRanges();
		pendingSelection = null;
		toolbarPos = null;
	}

	// Colors a stretch of one line (null clears it), cutting any highlight it overlaps.
	function paint(lineKey: string, start: number, end: number, color: MarkColor | null) {
		const otherLines = highlights.filter((h) => h.lineKey !== lineKey);
		const kept: Highlight[] = [];
		for (const h of highlights.filter((h) => h.lineKey === lineKey)) {
			if (h.end <= start || h.start >= end) {
				kept.push(h);
				continue;
			}
			if (h.start < start) kept.push({ ...h, end: start });
			if (h.end > end) kept.push({ ...h, start: end });
		}
		highlights = color
			? [...otherLines, ...kept, { lineKey, start, end, color }]
			: [...otherLines, ...kept];
		onMarks?.(highlights);
	}

	// The text position under a finger, as a line and an offset in it.
	function pointAt(x: number, y: number): { p: Element; at: number } | null {
		let node: Node | null = null;
		let offset = 0;
		if (document.caretPositionFromPoint) {
			const pos = document.caretPositionFromPoint(x, y);
			if (pos) [node, offset] = [pos.offsetNode, pos.offset];
		} else if (document.caretRangeFromPoint) {
			const r = document.caretRangeFromPoint(x, y);
			if (r) [node, offset] = [r.startContainer, r.startOffset];
		}
		const el = node && (node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as Element));
		const p = el?.closest('p[data-line-key]');
		return node && p ? { p, at: textOffset(p, node, offset) } : null;
	}

	function markDown(e: PointerEvent) {
		if (!marking) return;
		const hit = pointAt(e.clientX, e.clientY);
		if (!hit) return;
		dragFrom = hit;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		drag = { lineKey: hit.p.getAttribute('data-line-key')!, start: hit.at, end: hit.at };
	}

	function markMove(e: PointerEvent) {
		if (!dragFrom || !drag) return;
		const hit = pointAt(e.clientX, e.clientY);
		// Stays on the line it started on.
		if (!hit || hit.p !== dragFrom.p) return;
		drag = { ...drag, start: Math.min(dragFrom.at, hit.at), end: Math.max(dragFrom.at, hit.at) };
	}

	function markUp() {
		if (!drag || !dragFrom) return;
		let { lineKey, start, end } = drag;
		if (start === end) {
			// A tap marks the word under it.
			const text = lines.find((l) => String(l.key) === lineKey)?.text ?? '';
			while (start > 0 && /\S/.test(text[start - 1])) start--;
			while (end < text.length && /\S/.test(text[end])) end++;
		}
		if (start < end) paint(lineKey, start, end, tool === 'erase' ? null : (tool as MarkColor));
		drag = null;
		dragFrom = null;
	}

	function closeToolbar() {
		pendingSelection = null;
		toolbarPos = null;
	}

	// Closes on any click outside the toolbar itself. A click that starts a
	// new selection inside the passage also lands here first (pointerdown fires
	// before the selection that would reopen it), so it
	// just closes then immediately reopens - no special-casing needed.
	function onWindowPointerDown(e: PointerEvent) {
		if (pendingSelection && !toolbarEl?.contains(e.target as Node)) closeToolbar();
	}
</script>

<svelte:window onscroll={onScroll} onpointerdown={onWindowPointerDown} />
<svelte:document onselectionchange={onSelectionChange} />

<!-- Painting by finger is an extra on top of the marker bar buttons, which are the accessible control. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="flex flex-col {touch.current ? 'select-none' : ''}"
	style:touch-action={marking ? 'none' : undefined}
	dir="ltr"
	onpointerdown={markDown}
	onpointermove={markMove}
	onpointerup={markUp}
	onpointercancel={markUp}
	oncontextmenu={(e) => touch.current && e.preventDefault()}
>
	{#each lines as line (line.key)}
		<div class="flex items-start gap-2 max-sm:gap-1 {line.rowClass ?? ''}">
			{#if leading}{@render leading(line)}{/if}
			<p data-line-key={line.key} class="flex-1 leading-relaxed [-webkit-touch-callout:none]">
				{#each segmentsFor(line) as seg, i (i)}
					{#if seg.word}
						{@const word = seg.word}
						<span
							role="button"
							tabindex="0"
							aria-describedby={openWord?.word === word ? tipId : undefined}
							onclick={(e) => toggleWord(e, word)}
							onkeydown={(e) => wordKey(e, word)}
							class="cursor-pointer rounded-xs underline decoration-muted decoration-dotted decoration-1 underline-offset-4 {openWord?.word ===
							word
								? 'bg-brand-soft decoration-brand'
								: ''} {seg.color ? `${MARK_BG[seg.color]} rounded-xs text-mark-ink` : ''}"
							><Md text={seg.text} /></span
						>
					{:else if seg.color}
						<span class="{MARK_BG[seg.color]} rounded-xs text-mark-ink"
							><Md tips text={seg.text} /></span
						>
					{:else if seg.live}
						<span
							class="rounded-xs {tool === 'erase' || tool === 'hand'
								? 'bg-ink/15'
								: `${MARK_BG[tool]} text-mark-ink`}"><Md text={seg.text} /></span
						>
					{:else}
						<Md tips text={seg.text} />
					{/if}
				{/each}
			</p>
		</div>
	{/each}
</div>

{#if openWord}
	<WordTip
		he={openWord.word.he}
		anchor={openWord.anchor}
		id={tipId}
		onClose={() => (openWord = null)}
	/>
{/if}

{#if pendingSelection && toolbarPos}
	<div
		bind:this={toolbarEl}
		class="fixed z-60 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-line bg-surface px-2 py-1.5 shadow-lg"
		style="top:{toolbarPos.top}px; left:{toolbarPos.left}px"
	>
		{#each MARK_NAMES as name (name)}
			<button
				type="button"
				aria-label={name}
				onclick={() => applyColor(name)}
				class="{MARK_BG[
					name
				]} h-5 w-5 shrink-0 rounded-full ring-1 ring-line/50 transition active:scale-90"
			></button>
		{/each}
		<button
			type="button"
			aria-label={i18n.dict.exerciseKind.noColor}
			title={i18n.dict.exerciseKind.noColor}
			onclick={() => applyColor(null)}
			class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line text-[10px] leading-none text-muted transition active:scale-90"
		>
			✕
		</button>
	</div>
{/if}

{#if touch.current && !provided}
	<div class="sticky bottom-0 mt-3 flex justify-center">
		<MarkerBar {marker} class="shadow-lg" />
	</div>
{/if}
