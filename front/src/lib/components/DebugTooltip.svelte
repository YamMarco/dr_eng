<script lang="ts">
	// The one debug panel (staff only, the "כלי דיבוג" setting): app-wide switches, and while a
	// lesson, exam or COBE exam is open, its shortcuts (debugStore.runner): back, next, jump to any
	// step, finish, and the runner's own actions. Tap the badge to toggle (hover sticks on touch).
	import { debugStore } from '$lib/debug.svelte';
	import { lessonProgress } from '$lib/lessonProgress.svelte';
	import { deckProgress } from '$lib/deck/deckProgress.svelte';
	import { prefaceSeen } from '$lib/prefaceSeen.svelte';

	let open = $state(false);
	const runner = $derived(debugStore.runner);

	const btn =
		'rounded-xl border-2 border-line px-2.5 py-1.5 text-xs font-semibold transition hover:border-brand disabled:opacity-40';

	function jump(e: Event & { currentTarget: HTMLSelectElement }) {
		runner?.go(Number(e.currentTarget.value));
	}
</script>

<!-- Own view-transition layer: a fixed element inside the root snapshot gets
     cross-faded/jumped on every route change. Above the runners' overlays (z-50). -->
<div class="fixed inset-e-4 bottom-40 z-60 lg:bottom-20" style="view-transition-name: debug-tools">
	<button
		type="button"
		aria-label="כלי דיבוג"
		aria-expanded={open}
		onclick={() => (open = !open)}
		class="flex h-11 w-11 items-center justify-center rounded-full bg-overlay text-lg text-white shadow-lg transition active:scale-95"
	>
		🐞
	</button>

	{#if open}
		<div
			class="absolute inset-e-0 bottom-full mb-2 flex max-h-[70dvh] w-64 flex-col gap-2 overflow-y-auto rounded-2xl bg-surface p-3 shadow-xl ring-1 ring-line/70"
		>
			{#if runner}
				{@const steps = runner.steps}
				{@const current = runner.current}
				<p class="text-xs font-semibold text-muted">
					מסך {current + 1}/{steps.length}
				</p>
				<div class="flex gap-1.5">
					<button
						type="button"
						class="{btn} flex-1"
						disabled={current <= 0}
						onclick={() => runner.go(current - 1)}
					>
						→ הקודם
					</button>
					<button
						type="button"
						class="{btn} flex-1"
						disabled={current >= steps.length - 1}
						onclick={() => runner.go(current + 1)}
					>
						הבא ←
					</button>
				</div>
				<label class="flex flex-col gap-1 text-xs font-semibold text-muted">
					קפיצה אל
					<select
						class="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink"
						value={String(current)}
						onchange={jump}
					>
						{#each steps as step, i (i)}
							<option value={String(i)}>
								{step.group ? `${step.group} · ` : ''}{step.label}
							</option>
						{/each}
					</select>
				</label>
				{#if runner.finish}
					<button type="button" class={btn} onclick={runner.finish.run}>
						{runner.finish.label}
					</button>
				{/if}
				{#if runner.extras?.length}
					<div class="flex flex-wrap gap-1.5">
						{#each runner.extras as extra (extra.label)}
							<button type="button" class={btn} disabled={extra.disabled} onclick={extra.run}>
								{extra.label}
							</button>
						{/each}
					</div>
				{/if}
				<hr class="border-line" />
			{/if}

			<p class="text-xs font-semibold text-muted">כלי דיבוג</p>
			<button
				type="button"
				onclick={() => debugStore.setUnlockAll(!debugStore.unlockAll)}
				class="w-full rounded-xl border-2 px-3 py-2 text-sm font-semibold transition {debugStore.unlockAll
					? 'border-brand bg-brand-soft text-brand-dark'
					: 'border-line hover:border-brand'}"
			>
				{debugStore.unlockAll ? '✅ הכול פתוח' : 'פתח את כל השיעורים'}
			</button>
			<button
				type="button"
				onclick={() => {
					lessonProgress.resetAll();
					deckProgress.resetAll();
					prefaceSeen.resetAll();
				}}
				class="w-full rounded-xl border-2 border-line px-3 py-2 text-sm font-semibold transition hover:border-brand"
			>
				אפס התקדמות (שיעורים ומילים)
			</button>
		</div>
	{/if}
</div>
