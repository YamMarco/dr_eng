<script lang="ts">
	// What a parent sees, three cards shown together, each with its own small loop (10s):
	// the renewal reminder (bell rings, "cancel" is tapped and answers), the closed
	// environment (a shield draws itself, a check lands), and the monthly
	// report as an unopened email (unread dot, bold subject). Decorative. Reduced motion: the
	// finished shield, the reminder untapped.
	import { BellRing, Check, Mail } from '@lucide/svelte';

	type Item = {
		kind: string;
		title: string;
		body: string;
		action: string;
		done: string;
		soon: boolean;
		sender?: string;
		time?: string;
		subject?: string;
		preview?: string;
	};
	let { items, soon }: { items: Item[]; soon: string } = $props();
</script>

{#snippet badge(show: boolean)}
	{#if show}
		<span class="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-ink">{soon}</span>
	{/if}
{/snippet}

<ul class="flex flex-col gap-3">
	{#each items as item (item.kind)}
		<li
			class="flex items-start gap-3 rounded-2xl bg-canvas p-4 ring-1 ring-line/70"
		>
			{#if item.kind === 'billing'}
				<span
					class="bell grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-dark"
				>
					<BellRing size={22} aria-hidden="true" />
				</span>
				<div class="flex min-w-0 flex-1 flex-col gap-1">
					<span class="font-black">{item.title}</span>
					<span class="text-pretty text-muted">{item.body}</span>
					<span class="mt-1 grid" aria-hidden="true">
						<span
							class="tap col-start-1 row-start-1 w-fit rounded-xl bg-surface px-3 py-1.5 text-sm font-bold ring-1 ring-line"
							>{item.action}</span
						>
						<span
							class="done col-start-1 row-start-1 flex w-fit items-center gap-1.5 rounded-xl bg-brand px-3 py-1.5 text-sm font-bold text-white"
							><Check size={15} />{item.done}</span
						>
					</span>
				</div>
			{:else if item.kind === 'privacy'}
				<svg
					class="shield shrink-0 text-brand-dark"
					viewBox="0 0 24 24"
					width="44"
					height="44"
					fill="none"
					aria-hidden="true"
				>
					<path
						class="s-edge"
						pathLength="1"
						d="M12 2.5 4.5 5.5v5.7c0 4.6 3.1 8.6 7.5 10.3 4.4-1.7 7.5-5.7 7.5-10.3V5.5z"
						stroke="currentColor"
						stroke-width="1.7"
						stroke-linejoin="round"
					/>
					<path
						class="tick"
						pathLength="1"
						d="m8.6 12.2 2.4 2.4 4.4-4.7"
						stroke="currentColor"
						stroke-width="1.9"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
				<div class="flex min-w-0 flex-col gap-1">
					<span class="font-black">{item.title}</span>
					<span class="text-pretty text-muted">{item.body}</span>
				</div>
			{:else}
				<span
					class="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-dark"
				>
					<Mail size={22} aria-hidden="true" />
				</span>
				<div class="flex min-w-0 flex-1 flex-col gap-1">
					<span class="flex flex-wrap items-center gap-2 font-black">
						{item.title}
						{@render badge(item.soon)}
					</span>
					<span class="text-pretty text-muted">{item.body}</span>
					<!-- the report arriving in the inbox, unread; the box keeps its size -->
					<div
						class="mt-2 flex flex-col"
						aria-hidden="true"
					>
						<div>
							<div>
								<div class="newmail-in flex items-start gap-3 rounded-xl bg-surface p-3 shadow-sm ring-1 ring-line/70">
									<span
										class="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-sm font-black text-white"
										>E</span
									>
									<div class="flex min-w-0 flex-1 flex-col gap-0.5">
										<span class="flex items-center gap-2 text-sm">
											<span class="unread size-2.5 shrink-0 rounded-full bg-brand"></span>
											<strong>{item.sender}</strong>
											<span class="ms-auto text-xs text-muted tabular-nums">{item.time}</span>
										</span>
										<span class="text-sm font-black text-pretty">{item.subject}</span>
										<span class="truncate text-xs text-muted">{item.preview}</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			{/if}
		</li>
	{/each}
</ul>

<style>
	.done {
		opacity: 0;
	}
	@media (prefers-reduced-motion: no-preference) {
		.bell,
		.tap,
		.done,
		.s-edge,
		.tick,
		.unread {
			animation-duration: 10s;
			animation-iteration-count: infinite;
			animation-timing-function: cubic-bezier(0.3, 1.2, 0.5, 1);
		}
		.bell {
			animation-name: ring;
		}
		.tap {
			animation-name: tap;
		}
		.done {
			animation-name: done;
		}
		.s-edge,
		.tick {
			stroke-dasharray: 1;
			animation-timing-function: ease-out;
		}
		.s-edge {
			animation-name: draw-outline;
		}
		.tick {
			animation-name: draw-tick;
		}
		.newmail-in {
			animation: land 10s infinite;
		}
		.unread {
			animation-name: unread;
			animation-duration: 2s;
			animation-timing-function: ease-in-out;
		}
	}

	/* the bell rings at the start and again before the button is pressed */
	@keyframes ring {
		0%,
		3%,
		16%,
		100% {
			transform: none;
		}
		5%,
		9%,
		13% {
			transform: rotate(-14deg);
		}
		7%,
		11%,
		15% {
			transform: rotate(14deg);
		}
	}
	/* "cancel" is pressed, then gives way to the answer; both reset at the end */
	@keyframes tap {
		0%,
		30% {
			opacity: 1;
			transform: none;
		}
		33% {
			transform: scale(0.93);
		}
		36% {
			opacity: 1;
			transform: none;
		}
		38%,
		92% {
			opacity: 0;
		}
		98%,
		100% {
			opacity: 1;
		}
	}
	@keyframes done {
		0%,
		36% {
			opacity: 0;
			transform: scale(0.9);
		}
		41%,
		92% {
			opacity: 1;
			transform: none;
		}
		98%,
		100% {
			opacity: 0;
		}
	}
	/* shield: outline draws, check lands, a ring pulses out, then it rests */
	@keyframes draw-outline {
		0%,
		5% {
			stroke-dashoffset: 1;
		}
		35%,
		100% {
			stroke-dashoffset: 0;
		}
	}
	@keyframes draw-tick {
		0%,
		32% {
			stroke-dashoffset: 1;
		}
		46%,
		100% {
			stroke-dashoffset: 0;
		}
	}
	/* the new email drops in, lands with a bounce, stays, then resets */
	@keyframes land {
		0%,
		8% {
			opacity: 0;
			transform: translateY(-24px) scale(0.96);
		}
		15% {
			opacity: 1;
			transform: translateY(3px) scale(1.01);
			animation-timing-function: ease-out;
		}
		19%,
		92% {
			opacity: 1;
			transform: none;
		}
		96%,
		100% {
			opacity: 0;
		}
	}
	/* the unread dot breathes */
	@keyframes unread {
		0%,
		100% {
			opacity: 1;
			transform: scale(1);
		}
		50% {
			opacity: 0.45;
			transform: scale(0.8);
		}
	}
</style>
