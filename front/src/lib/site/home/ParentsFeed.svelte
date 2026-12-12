<script lang="ts">
	// What a parent gets, three equal cards, each with one animated icon (10s loop): the
	// renewal reminder (the bell rings), the closed environment (a shield draws itself, a
	// check lands) and the monthly report (a letter with a red inbox dot that pops in).
	// Decorative. Reduced motion: the finished shield, the rest still.
	import { BellRing, Mail } from '@lucide/svelte';

	type Item = { kind: string; title: string; body: string; soon: boolean };
	let { items, soon }: { items: Item[]; soon: string } = $props();
</script>

<ul class="grid auto-rows-fr grid-cols-1 gap-3">
	{#each items as item (item.kind)}
		<li class="flex items-center gap-4 rounded-2xl bg-canvas p-4 ring-1 ring-line/70">
			<span
				class="relative grid size-14 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-dark"
				aria-hidden="true"
			>
				{#if item.kind === 'billing'}
					<span class="bell grid"><BellRing size={26} /></span>
				{:else if item.kind === 'privacy'}
					<svg class="shield" viewBox="0 0 24 24" width="30" height="30" fill="none">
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
				{:else}
					<Mail size={26} />
					<span class="dot badge absolute -top-1.5 -right-1.5 grid size-5 place-items-center"
						>1</span
					>
				{/if}
			</span>
			<div class="flex min-w-0 flex-1 flex-col gap-1">
				<span class="flex flex-wrap items-center gap-2 font-black">
					{item.title}
					{#if item.soon}
						<span class="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-ink"
							>{soon}</span
						>
					{/if}
				</span>
				<span class="text-pretty text-muted">{item.body}</span>
			</div>
		</li>
	{/each}
</ul>

<style>
	/* a classic glassy inbox badge: red glass sphere, bright top gloss, white rim, soft glow */
	.badge {
		border-radius: 50%;
		font-size: 0.7rem;
		font-weight: 900;
		line-height: 1;
		color: #fff;
		text-shadow: 0 1px 1px rgb(120 0 0 / 0.55);
		background: radial-gradient(circle at 50% 120%, #ff8f8f 0%, #f03a3a 45%, #b91c1c 100%);
		box-shadow:
			0 0 0 2px var(--color-canvas),
			0 3px 7px rgb(220 38 38 / 0.45),
			inset 0 -2px 3px rgb(120 0 0 / 0.35),
			inset 0 1px 1px rgb(255 255 255 / 0.6);
	}
	.badge::after {
		content: '';
		position: absolute;
		inset: 7% 16% 52%;
		border-radius: 50%;
		background: linear-gradient(to bottom, rgb(255 255 255 / 0.75), rgb(255 255 255 / 0.05));
		pointer-events: none;
	}
	@media (prefers-reduced-motion: no-preference) {
		.bell,
		.s-edge,
		.tick,
		.dot {
			animation-duration: 10s;
			animation-iteration-count: infinite;
			animation-timing-function: cubic-bezier(0.3, 1.2, 0.5, 1);
		}
		.bell {
			transform-origin: 50% 10%;
			animation-name: ring;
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
		.dot {
			animation-name: pop;
		}
	}

	/* the bell rings at the start, and again halfway */
	@keyframes ring {
		0%,
		3%,
		16%,
		50%,
		63%,
		100% {
			transform: none;
		}
		5%,
		9%,
		13%,
		52%,
		56%,
		60% {
			transform: rotate(-14deg);
		}
		7%,
		11%,
		15%,
		54%,
		58%,
		62% {
			transform: rotate(14deg);
		}
	}
	/* shield: outline draws, check lands, then it rests */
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
	/* the inbox dot pops in, pulses twice, stays, resets */
	@keyframes pop {
		0%,
		8% {
			opacity: 0;
			transform: scale(0);
		}
		14% {
			opacity: 1;
			transform: scale(1.35);
		}
		18%,
		92% {
			opacity: 1;
			transform: scale(1);
		}
		26%,
		34% {
			transform: scale(1.25);
		}
		30%,
		38% {
			transform: scale(1);
		}
		96%,
		100% {
			opacity: 0;
			transform: scale(0);
		}
	}
</style>
