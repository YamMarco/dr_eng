<script lang="ts">
	// Looping mock of the speaking practice, two sides: the AI asks (left), the student
	// answers with a voice recording (right), the AI "thinks" (dots), then replies.
	// Decorative. Reduced motion shows the finished chat.
	import { Bot, Mic } from '@lucide/svelte';

	type Chat = { label: string; turns: { me: boolean; text: string }[] };
	let { t }: { t: Chat } = $props();
	const [ask, voice, reply] = $derived(t.turns);
	const bars = [3, 6, 9, 5, 8, 4, 7, 10, 6, 3, 8, 5, 9, 4, 6];
</script>

{#snippet avatar(me: boolean)}
	<span
		class="grid size-6 shrink-0 place-items-center rounded-full {me
			? 'bg-brand text-white'
			: 'bg-brand-soft text-brand-dark'}"
	>
		{#if me}<Mic size={13} />{:else}<Bot size={14} />{/if}
	</span>
{/snippet}

<div
	class="flex h-48 flex-col gap-1.5 overflow-hidden rounded-3xl bg-surface px-4 py-3"
	aria-hidden="true"
>
	<span class="text-xs font-bold text-muted">{t.label}</span>
	<div class="flex flex-1 flex-col justify-center gap-2" dir="ltr" lang="en">
		<div class="msg m0 flex items-center gap-1.5 self-start">
			{@render avatar(false)}
			<span class="rounded-2xl rounded-tl-sm bg-brand-soft px-3 py-1 text-sm font-semibold text-ink"
				>{ask.text}</span
			>
		</div>

		<div class="msg m1 flex items-center gap-1.5 self-end">
			<span
				class="flex items-center gap-2 rounded-2xl rounded-tr-sm bg-brand px-3 py-1.5 text-white"
			>
				<span class="flex h-4 items-center gap-[2px]">
					{#each bars as b, i (i)}
						<span class="wave w-[2px] rounded-full bg-white" style="height: {b * 10}%; --i: {i}"
						></span>
					{/each}
				</span>
				<span class="text-xs font-bold tabular-nums">{voice.text}</span>
			</span>
			{@render avatar(true)}
		</div>

		<div class="grid self-start">
			<div class="think col-start-1 row-start-1 flex items-center gap-1.5">
				{@render avatar(false)}
				<span class="flex gap-1 rounded-2xl rounded-tl-sm bg-brand-soft px-3 py-2.5">
					{#each [0, 1, 2] as d (d)}
						<span class="dot size-1.5 rounded-full bg-brand-dark" style="--d: {d}"></span>
					{/each}
				</span>
			</div>
			<div class="msg m3 col-start-1 row-start-1 flex items-center gap-1.5">
				{@render avatar(false)}
				<span
					class="rounded-2xl rounded-tl-sm bg-brand-soft px-3 py-1 text-sm font-semibold text-ink"
					>{reply.text}</span
				>
			</div>
		</div>
	</div>
</div>

<style>
	/* 10s: question, recording (bars pulse), thinking dots, reply, hold, fade */
	.think {
		display: none;
	}
	@media (prefers-reduced-motion: no-preference) {
		.msg,
		.think {
			opacity: 0;
			animation-duration: 10s;
			animation-iteration-count: infinite;
			animation-timing-function: cubic-bezier(0.3, 1.4, 0.5, 1);
		}
		.think {
			display: flex;
		}
		.m0 {
			animation-name: m0;
		}
		.m1 {
			animation-name: m1;
		}
		.think {
			animation-name: think;
		}
		.m3 {
			animation-name: m3;
		}
		.wave {
			transform-origin: center;
			animation: pulse 0.7s ease-in-out calc(var(--i) * -90ms) infinite alternate;
		}
		.dot {
			animation: blink 0.9s ease-in-out calc(var(--d) * 150ms) infinite;
		}
	}
	@keyframes m0 {
		0%,
		3% {
			opacity: 0;
			transform: translate(-10px, 6px);
		}
		9%,
		92% {
			opacity: 1;
			transform: none;
		}
		98%,
		100% {
			opacity: 0;
		}
	}
	@keyframes m1 {
		0%,
		26% {
			opacity: 0;
			transform: translate(10px, 6px);
		}
		32%,
		92% {
			opacity: 1;
			transform: none;
		}
		98%,
		100% {
			opacity: 0;
		}
	}
	@keyframes think {
		0%,
		52% {
			opacity: 0;
		}
		56%,
		68% {
			opacity: 1;
		}
		72%,
		100% {
			opacity: 0;
		}
	}
	@keyframes m3 {
		0%,
		68% {
			opacity: 0;
			transform: translate(-10px, 6px);
		}
		74%,
		92% {
			opacity: 1;
			transform: none;
		}
		98%,
		100% {
			opacity: 0;
		}
	}
	@keyframes pulse {
		to {
			transform: scaleY(0.35);
		}
	}
	@keyframes blink {
		0%,
		100% {
			opacity: 0.3;
			transform: translateY(0);
		}
		50% {
			opacity: 1;
			transform: translateY(-2px);
		}
	}
</style>
