<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import {
		ArrowDownWideNarrow,
		ArrowUpNarrowWide,
		ChevronLeft,
		LoaderCircle
	} from '@lucide/svelte';
	import { deserialize } from '$app/forms';
	import { invalidateAll } from '$app/navigation';
	import {
		ARCHIVE_DAYS,
		SORTS,
		STATUSES,
		TITLE_MAX,
		isArchived,
		sortTasks,
		statusLabel,
		type SortKey,
		type Status,
		type Task,
		type TaskPatch
	} from '$lib/kanban';
	import TaskCard from './TaskCard.svelte';

	// Staff board of project tasks (table kanban_tasks), loaded on the server.
	// Edits apply at once and save in the background through the page's form actions;
	// a failed save reloads the board.

	let { data } = $props();

	// A local copy, edited optimistically; replaced by the server's after a reload.
	let tasks = $state<Task[]>(untrack(() => data.tasks));
	let loading = $state(false);
	let failed = $state(false);
	let newTitle = $state('');
	let dragId = $state<string | null>(null);
	let dropStatus = $state<Status | null>(null);

	// Mobile: one column at a time, swiped (scroll snap); the tabs follow and jump.
	let board = $state<HTMLDivElement>();
	let shown = $state(0);

	function onBoardScroll() {
		if (!board) return;
		const box = board.getBoundingClientRect();
		const mid = box.left + box.width / 2;
		const distances = [...board.children].map((el) => {
			const r = el.getBoundingClientRect();
			return Math.abs(r.left + r.width / 2 - mid);
		});
		shown = distances.indexOf(Math.min(...distances));
	}

	function showColumn(index: number) {
		const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
		board?.children[index]?.scrollIntoView({
			behavior: smooth ? 'smooth' : 'auto',
			block: 'nearest',
			inline: 'center'
		});
	}

	const SORT_STORE = 'kanban-sort';
	let sort = $state<{ key: SortKey; desc: boolean }>({ key: 'priority', desc: true });
	// Rendered on the server first: apply this browser's choice once in the browser.
	onMount(() => (sort = storedSort()));

	let allTags = $derived([...new Set(tasks.flatMap((t) => t.tags))].sort());

	/** This browser's last choice, "<key>:<asc|desc>" (a convenience; storage may be blocked). */
	function storedSort(): { key: SortKey; desc: boolean } {
		try {
			const [key, dir] = (localStorage.getItem(SORT_STORE) ?? '').split(':');
			if (key in SORTS) return { key: key as SortKey, desc: dir === 'desc' };
		} catch {
			// no storage: default order
		}
		return { key: 'priority', desc: true };
	}

	function setSort(key: SortKey, desc: boolean) {
		sort = { key, desc };
		try {
			localStorage.setItem(SORT_STORE, `${key}:${desc ? 'desc' : 'asc'}`);
		} catch {
			// not remembered, still applied
		}
	}

	async function reload() {
		loading = true;
		await invalidateAll().catch(() => {});
		tasks = data.tasks;
		loading = false;
	}

	/** Runs one of the page's form actions; on failure, says so and reloads the board. */
	async function act(action: string, fields: Record<string, string>) {
		const body = new FormData();
		for (const [key, value] of Object.entries(fields)) body.set(key, value);
		const res = await fetch(`?/${action}`, {
			method: 'POST',
			body,
			headers: { 'x-sveltekit-action': 'true' }
		}).catch(() => null);
		// Signed out: hooks redirect to /login, which fetch follows.
		if (res?.redirected) return void location.assign(res.url);
		const result = res?.ok ? deserialize(await res.text()) : null;
		if (result?.type === 'success') return result.data;
		failed = true;
		await reload();
		return undefined;
	}

	async function add(event: SubmitEvent) {
		event.preventDefault();
		const title = newTitle.trim();
		if (!title) return;
		newTitle = '';
		const created = await act('add', { title });
		if (created?.task) tasks.push(created.task as Task);
	}

	function save(id: string, patch: TaskPatch) {
		const task = tasks.find((t) => t.id === id);
		if (!task) return;
		Object.assign(task, patch, { updatedAt: new Date().toISOString() });
		act('update', { id, patch: JSON.stringify(patch) });
	}

	function remove(task: Task) {
		if (!confirm(`למחוק את "${task.title}"?`)) return;
		tasks = tasks.filter((t) => t.id !== task.id);
		act('remove', { id: task.id });
	}

	function drop(status: Status) {
		const task = tasks.find((t) => t.id === dragId);
		if (task && task.status !== status) save(task.id, { status });
		dragId = null;
		dropStatus = null;
	}
</script>

{#snippet card(task: Task)}
	<TaskCard
		{task}
		tagListId="kanban-tags"
		onsave={(patch) => save(task.id, patch)}
		ondelete={() => remove(task)}
		ondragstart={() => (dragId = task.id)}
		ondragend={() => {
			dragId = null;
			dropStatus = null;
		}}
	/>
{/snippet}

<main class="mx-auto w-full max-w-6xl px-4 py-6 sm:py-10">
	<h1 class="mb-6 text-2xl font-bold">לוח משימות</h1>
	<form onsubmit={add} class="mb-6 flex gap-2">
		<input
			type="text"
			bind:value={newTitle}
			maxlength={TITLE_MAX}
			dir="auto"
			placeholder="משימה חדשה"
			aria-label="משימה חדשה"
			class="min-h-11 min-w-0 flex-1 rounded-xl border-2 border-line bg-surface px-3 text-ink placeholder-shown:[direction:rtl] focus:border-brand"
		/>
		<button
			type="submit"
			disabled={loading || !newTitle.trim()}
			class="min-h-11 rounded-xl bg-brand px-5 font-bold text-white transition hover:bg-brand-hover disabled:opacity-50"
		>
			הוספה
		</button>
	</form>

	<div class="mb-4 flex items-center gap-2 text-sm font-semibold text-muted">
		<label class="flex items-center gap-2">
			מיון לפי
			<select
				value={sort.key}
				onchange={(event) => {
					const key = event.currentTarget.value as SortKey;
					setSort(key, SORTS[key].desc);
				}}
				class="min-h-9 rounded-lg border border-line bg-surface px-2 font-semibold text-ink focus:border-brand"
			>
				{#each Object.entries(SORTS) as [key, option] (key)}
					<option value={key}>{option.label}</option>
				{/each}
			</select>
		</label>
		<button
			type="button"
			onclick={() => setSort(sort.key, !sort.desc)}
			aria-label={sort.desc ? 'סדר יורד - לחיצה להפוך' : 'סדר עולה - לחיצה להפוך'}
			title={sort.desc ? 'סדר יורד' : 'סדר עולה'}
			class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink transition hover:border-brand active:scale-95"
		>
			{#if sort.desc}
				<ArrowDownWideNarrow size={18} aria-hidden="true" />
			{:else}
				<ArrowUpNarrowWide size={18} aria-hidden="true" />
			{/if}
		</button>
	</div>

	{#if failed}
		<p class="mb-4 rounded-xl bg-danger-soft px-4 py-3 text-sm font-semibold text-danger">
			השמירה או הטעינה נכשלו. הלוח נטען מחדש מהשרת.
		</p>
	{/if}

	<datalist id="kanban-tags">
		{#each allTags as tag (tag)}
			<option value={tag}></option>
		{/each}
	</datalist>

	<div class="mb-3 grid grid-cols-3 gap-1 rounded-2xl bg-line/40 p-1 md:hidden">
		{#each STATUSES as status, index (status)}
			<button
				type="button"
				onclick={() => showColumn(index)}
				aria-current={shown === index ? 'true' : undefined}
				class="flex min-h-10 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold text-muted transition aria-[current=true]:bg-surface aria-[current=true]:text-ink aria-[current=true]:shadow-sm"
			>
				{statusLabel[status]}
				<span class="text-xs tabular-nums opacity-70">
					{tasks.filter((t) => t.status === status).length}
				</span>
			</button>
		{/each}
	</div>

	<div class="relative" aria-busy={loading}>
		<div
			bind:this={board}
			onscroll={onBoardScroll}
			inert={loading}
			class="-mx-4 flex snap-x snap-mandatory [scrollbar-width:none] items-stretch gap-3 overflow-x-auto overscroll-x-contain px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0"
		>
			{#each STATUSES as status (status)}
				{@const column = sortTasks(
					tasks.filter((t) => t.status === status),
					sort.key,
					sort.desc
				)}
				{@const archived = column.filter((t) => isArchived(t))}
				<section
					aria-label={statusLabel[status]}
					ondragover={(event) => {
						event.preventDefault();
						dropStatus = status;
					}}
					ondragleave={(event) => {
						if (!event.currentTarget.contains(event.relatedTarget as Node)) dropStatus = null;
					}}
					ondrop={(event) => {
						event.preventDefault();
						drop(status);
					}}
					class="flex w-[86%] shrink-0 snap-center snap-always flex-col gap-3 rounded-3xl bg-line/40 p-3 ring-2 transition md:w-auto {dropStatus ===
					status
						? 'ring-brand'
						: 'ring-transparent'}"
				>
					<h2 class="flex items-center justify-between px-1 font-bold text-ink">
						{statusLabel[status]}
						<span class="text-sm font-semibold text-muted">{column.length}</span>
					</h2>
					{#each column.filter((t) => !isArchived(t)) as task (task.id)}
						{@render card(task)}
					{:else}
						{#if !archived.length}
							<p class="px-1 py-4 text-center text-sm text-muted">אין משימות</p>
						{/if}
					{/each}
					{#if archived.length}
						<!-- The column's last card; opens downward. -->
						<details class="group rounded-2xl bg-surface/60 p-1 ring-1 ring-line/70">
							<summary
								title="משימות שהושלמו ולא נערכו {ARCHIVE_DAYS} ימים ומעלה"
								class="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-xl px-2 text-sm font-semibold text-muted transition hover:bg-surface [&::-webkit-details-marker]:hidden"
							>
								<ChevronLeft
									size={16}
									class="transition group-open:-rotate-90"
									aria-hidden="true"
								/>
								ארכיון
								<span class="ms-auto tabular-nums">{archived.length}</span>
							</summary>
							<div class="flex flex-col gap-3 p-2">
								{#each archived as task (task.id)}
									{@render card(task)}
								{/each}
							</div>
						</details>
					{/if}
				</section>
			{/each}
		</div>
		{#if loading}
			<div
				role="status"
				class="absolute inset-0 z-10 flex items-start justify-center rounded-3xl bg-surface/60 pt-16 backdrop-blur-[1px]"
			>
				<span
					class="flex items-center gap-2 rounded-full bg-surface px-4 py-2 font-semibold text-ink shadow"
				>
					<LoaderCircle size={18} class="motion-safe:animate-spin" aria-hidden="true" />
					טוען...
				</span>
			</div>
		{/if}
	</div>
</main>
