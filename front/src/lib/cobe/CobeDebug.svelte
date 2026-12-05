<script lang="ts">
	// Staff-only shortcuts through a COBE exam (CobeRunner shows it to admins): jump to a part, add
	// a fake recording, move the clock, go to submit or straight to the report. Jumps are local: the
	// server's session only follows the normal "next part" move.
	let {
		parts,
		part,
		canFake,
		onPart,
		onFake,
		onClock,
		onChoose,
		onReport
	}: {
		parts: number;
		part: number;
		canFake: boolean;
		onPart: (i: number) => void;
		onFake: (seconds: number) => void;
		onClock: (secondsLeft: number) => void;
		onChoose: () => void;
		onReport: () => void;
	} = $props();

	const btn =
		'min-h-9 rounded-lg bg-amber-100 px-2.5 text-xs font-bold text-amber-900 hover:bg-amber-200 disabled:opacity-40';
</script>

<details class="rounded-xl bg-amber-50 px-3 py-1.5 text-xs ring-1 ring-amber-300">
	<summary class="cursor-pointer font-bold text-amber-900">כלי דיבאג (אדמין)</summary>
	<div class="mt-2 flex flex-wrap gap-1.5">
		{#each { length: parts }, i (i)}
			<button
				type="button"
				class="{btn} {i === part ? 'ring-2 ring-amber-500' : ''}"
				onclick={() => onPart(i)}
			>
				חלק {i + 1}
			</button>
		{/each}
	</div>
	<div class="mt-1.5 flex flex-wrap gap-1.5">
		<button type="button" class={btn} disabled={!canFake} onclick={() => onFake(15)}>
			הקלטה מדומה 15ש׳
		</button>
		<button type="button" class={btn} disabled={!canFake} onclick={() => onFake(65)}>
			הקלטה מדומה 65ש׳
		</button>
		<button type="button" class={btn} onclick={() => onClock(5 * 60)}>5 דק׳ לסוף</button>
		<button type="button" class={btn} onclick={() => onClock(10)}>10ש׳ לסוף</button>
		<button type="button" class={btn} onclick={onChoose}>לבחירת הקלטות</button>
		<button type="button" class={btn} onclick={onReport}>שליחה ודוח</button>
	</div>
</details>
