<script lang="ts">
	// One loop: a pin walks the streets home -> bus -> school -> cafe -> home while the
	// same lesson keeps going on the phone, then continues on the laptop at home.
	// Reduced motion shows the end state (home, laptop, almost done).
	import { Bus, Coffee, House, Laptop, MapPin, School, Smartphone } from '@lucide/svelte';

	type Anywhere = { lesson: string };
	let { t }: { t: Anywhere } = $props();

	// A 400x300 city: streets run between the blocks; the stops sit on streets.
	const xs = [-20, 40, 115, 205, 270, 345, 420];
	const ys = [-20, 45, 110, 170, 225, 320];
	const parks = new Set(['2,2', '4,0', '0,3']);
	const blocks = xs.slice(1).flatMap((x, i) =>
		ys.slice(1).map((y, j) => ({
			x: xs[i] + 6,
			y: ys[j] + 6,
			w: x - xs[i] - 12,
			h: y - ys[j] - 12,
			park: parks.has(`${i},${j}`)
		}))
	);
	const stops = [
		{ name: 'home', x: 70, y: 225, icon: House },
		{ name: 'bus', x: 115, y: 140, icon: Bus },
		{ name: 'school', x: 240, y: 45, icon: School },
		{ name: 'cafe', x: 345, y: 195, icon: Coffee }
	];
</script>

<!-- lesson rounds: one completes (and is saved) at each stop -->
{#snippet rounds(dot: string, gap: string)}
	<span class="flex {gap}">
		{#each [1, 2, 3, 4, 5] as r (r)}
			<span class="relative {dot} rounded-full bg-line">
				<span class="round r{r} absolute inset-0 rounded-full bg-brand"></span>
			</span>
		{/each}
	</span>
{/snippet}

<div class="relative" aria-hidden="true">
	<!-- map -->
	<div class="relative aspect-[4/3] overflow-hidden rounded-3xl bg-line/70 ring-1 ring-line">
		<svg viewBox="0 0 400 300" preserveAspectRatio="none" class="absolute inset-0 size-full">
			{#each blocks as b (`${b.x},${b.y}`)}
				<rect
					x={b.x}
					y={b.y}
					width={b.w}
					height={b.h}
					rx="6"
					class={b.park ? 'fill-brand-soft' : 'fill-surface'}
				/>
			{/each}
			<path d="M-10 300 L150 150" class="stroke-line/70" stroke-width="10" />
		</svg>

		{#each stops as s (s.name)}
			{@const Icon = s.icon}
			<span
				class="stop stop-{s.name} absolute grid size-10 place-items-center rounded-full shadow-md ring-2 ring-surface sm:size-12"
				style="left: {s.x / 4}%; top: {s.y / 3}%"
			>
				<Icon class="size-5 sm:size-6" />
			</span>
		{/each}

		<!-- the pin rides a full-size layer so translate % = map % -->
		<div class="pin-track absolute inset-0">
			<MapPin
				class="absolute top-0 left-0 size-9 -translate-x-1/2 -translate-y-[125%] fill-brand text-surface drop-shadow sm:size-11 dark:fill-white"
			/>
		</div>
	</div>

	<!-- devices -->
	<div class="relative -mt-6 flex items-end justify-center gap-4 px-4 sm:-mt-20 sm:gap-6">
		<div class="device phone w-[28%] rounded-[1.4rem] bg-ink/90 p-1.5 sm:w-[24%]">
			<div class="flex aspect-[9/17] flex-col gap-2 rounded-[1.05rem] bg-surface p-2.5">
				<span class="mx-auto h-1.5 w-8 rounded-full bg-ink/80"></span>
				<span class="flex items-center gap-1 text-[11px] leading-tight font-bold"
					><Smartphone size={12} class="shrink-0 text-brand" />{t.lesson}</span
				>
				{@render rounds('size-2.5', 'gap-1')}
				<span class="h-1.5 w-4/5 rounded-full bg-line"></span>
				<span class="mt-auto h-6 rounded-lg bg-brand"></span>
			</div>
		</div>
		<div class="device laptop flex w-[58%] flex-col items-center">
			<div class="w-full rounded-t-2xl border-[6px] border-b-0 border-ink/85 bg-canvas p-3">
				<div class="flex flex-col gap-2 rounded-lg bg-surface p-3">
					<span class="flex items-center gap-2 text-sm font-bold"
						><Laptop size={16} class="shrink-0 text-brand" />{t.lesson}</span
					>
					{@render rounds('size-3.5', 'gap-2')}
					<span class="h-2 w-4/5 rounded-full bg-line"></span>
					<span class="h-2 w-3/5 rounded-full bg-line"></span>
				</div>
			</div>
			<div class="h-3 w-[112%] rounded-b-xl bg-ink/85"></div>
		</div>
	</div>
</div>

<style>
	/* End state (also the reduced-motion frame): at home, on the laptop, almost done. */
	.stop {
		translate: -50% -50%;
		background: var(--color-canvas);
		color: var(--color-brand-dark);
	}
	.stop-home {
		background: var(--color-brand);
		color: white;
	}
	.pin-track {
		transform: translate(17.5%, 75%);
	}
	.round {
		opacity: 0;
	}
	.r1,
	.r2,
	.r3,
	.r4 {
		opacity: 1;
	}
	.phone {
		opacity: 0.45;
	}

	/* 12s day: leave home (4-12%), lesson at the bus stop (12-20), to school (20-32),
	   lesson at the break (32-40), to the cafe (40-55), lesson there (55-63),
	   home (63-80), switch to the laptop (80-82), finish a round there (~91), fade, restart.
	   A round completes (and is saved) at the end of each stop. */
	@media (prefers-reduced-motion: no-preference) {
		.pin-track {
			animation: ride 12s linear infinite;
		}
		.r1 {
			animation: r1 12s ease-out infinite;
		}
		.r2 {
			animation: r2 12s ease-out infinite;
		}
		.r3 {
			animation: r3 12s ease-out infinite;
		}
		.r4 {
			animation: r4 12s ease-out infinite;
		}
		.phone {
			animation: phone 12s ease-in-out infinite;
		}
		.laptop {
			animation: laptop 12s ease-in-out infinite;
		}
		.stop-home {
			animation: stop-home 12s ease-in-out infinite;
		}
		.stop-bus {
			animation: stop-bus 12s ease-in-out infinite;
		}
		.stop-school {
			animation: stop-school 12s ease-in-out infinite;
		}
		.stop-cafe {
			animation: stop-cafe 12s ease-in-out infinite;
		}
	}

	/* waypoints in map % (same speed on every street): home 17.5,75 / 28.75,75 / bus 28.75,46.67 /
	   28.75,36.67 / 51.25,36.67 / 51.25,15 / school 60,15 / 86.25,15 / cafe 86.25,65 / 86.25,75 / home */
	@keyframes ride {
		0% {
			transform: translate(17.5%, 75%);
			opacity: 0;
		}
		4% {
			transform: translate(17.5%, 75%);
			opacity: 1;
		}
		6.5% {
			transform: translate(28.75%, 75%);
		}
		12%,
		20% {
			transform: translate(28.75%, 46.67%);
		}
		21.7% {
			transform: translate(28.75%, 36.67%);
		}
		26.6% {
			transform: translate(51.25%, 36.67%);
		}
		30.2% {
			transform: translate(51.25%, 15%);
		}
		32.2%,
		40.2% {
			transform: translate(60%, 15%);
		}
		46% {
			transform: translate(86.25%, 15%);
		}
		54.6%,
		62.6% {
			transform: translate(86.25%, 65%);
		}
		64.2% {
			transform: translate(86.25%, 75%);
		}
		80%,
		95% {
			transform: translate(17.5%, 75%);
			opacity: 1;
		}
		100% {
			transform: translate(17.5%, 75%);
			opacity: 0;
		}
	}
	@keyframes r1 {
		0%,
		18.5% {
			opacity: 0;
			transform: scale(0.4);
		}
		20%,
		97% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes r2 {
		0%,
		38.7% {
			opacity: 0;
			transform: scale(0.4);
		}
		40.2%,
		97% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes r3 {
		0%,
		61.1% {
			opacity: 0;
			transform: scale(0.4);
		}
		62.6%,
		97% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes r4 {
		0%,
		90% {
			opacity: 0;
			transform: scale(0.4);
		}
		91.5%,
		97% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes phone {
		0%,
		76% {
			opacity: 1;
			transform: translateY(-6px);
		}
		82%,
		95% {
			opacity: 0.45;
			transform: none;
		}
		100% {
			opacity: 1;
			transform: translateY(-6px);
		}
	}
	@keyframes laptop {
		0%,
		76% {
			opacity: 0.45;
			transform: none;
		}
		82%,
		95% {
			opacity: 1;
			transform: translateY(-6px);
		}
		100% {
			opacity: 0.45;
			transform: none;
		}
	}
	@keyframes stop-home {
		0%,
		4%,
		80%,
		96% {
			background: var(--color-brand);
			color: white;
		}
		8%,
		76%,
		100% {
			background: var(--color-canvas);
			color: var(--color-brand-dark);
		}
	}
	@keyframes stop-bus {
		0%,
		10%,
		23%,
		100% {
			background: var(--color-canvas);
			color: var(--color-brand-dark);
		}
		12%,
		20% {
			background: var(--color-brand);
			color: white;
		}
	}
	@keyframes stop-school {
		0%,
		30%,
		43%,
		100% {
			background: var(--color-canvas);
			color: var(--color-brand-dark);
		}
		32.2%,
		40.2% {
			background: var(--color-brand);
			color: white;
		}
	}
	@keyframes stop-cafe {
		0%,
		52.6%,
		65.6%,
		100% {
			background: var(--color-canvas);
			color: var(--color-brand-dark);
		}
		54.6%,
		62.6% {
			background: var(--color-brand);
			color: white;
		}
	}
</style>
