<script lang="ts">
	// Weekly small-group video call, with people: the teacher explains, a student raises a
	// hand, asks, and the teacher answers. Flat SVG faces, one 12s loop. Decorative.
	// Reduced motion: the teacher highlighted, nobody moving.
	import { Hand, Mic, Video } from '@lucide/svelte';

	type Call = { teacher: string; students: string[]; footer: string };
	let { t }: { t: Call } = $props();

	type Face = {
		bg: string;
		skin: string;
		hair: string;
		shirt: string;
		style: 'short' | 'long' | 'curly' | 'bun';
	};
	const teacher: Face = {
		bg: '#cfe3d9',
		skin: '#e0b08c',
		hair: '#4a4a52',
		shirt: '#2f6b57',
		style: 'short'
	};
	const students: Face[] = [
		{ bg: '#f3e2c4', skin: '#f1c9a5', hair: '#3b2a20', shirt: '#e8a23a', style: 'long' },
		{ bg: '#d8def2', skin: '#c68a62', hair: '#1f1a1a', shirt: '#5b6fd6', style: 'curly' },
		{ bg: '#f2d6d6', skin: '#e9b995', hair: '#8a4b2a', shirt: '#d96a6a', style: 'bun' },
		{ bg: '#d6ecec', skin: '#8d5a3b', hair: '#161212', shirt: '#2f9aa0', style: 'short' }
	];
	// the student who asks
	const ASKER = 1;
</script>

{#snippet face(f: Face, speaker: string, fit = 'xMidYMax slice')}
	<svg viewBox="0 0 100 100" preserveAspectRatio={fit} class="absolute inset-0 size-full">
		<rect width="100" height="100" fill={f.bg} />
		{#if f.style === 'long'}<path d="M26 44c0-24 48-24 48 0v40H26z" fill={f.hair} />{/if}
		<path d="M14 104c2-20 16-28 36-28s34 8 36 28z" fill={f.shirt} />
		<rect x="43" y="62" width="14" height="16" rx="6" fill={f.skin} />
		<circle cx="50" cy="46" r="19" fill={f.skin} />
		{#if f.style === 'curly'}
			<circle cx="36" cy="32" r="9" fill={f.hair} /><circle
				cx="50"
				cy="27"
				r="10"
				fill={f.hair}
			/><circle cx="64" cy="32" r="9" fill={f.hair} />
		{:else if f.style === 'bun'}
			<circle cx="50" cy="22" r="7" fill={f.hair} /><path
				d="M31 44c-2-20 36-24 38 0-8-10-30-10-38 0z"
				fill={f.hair}
			/>
		{:else}
			<path d="M31 44c-3-22 35-26 38 0-6-8-12-9-19-9s-13 1-19 9z" fill={f.hair} />
		{/if}
		<g class="eyes">
			<circle cx="43" cy="47" r="2" fill="#2b2523" /><circle cx="57" cy="47" r="2" fill="#2b2523" />
		</g>
		<path
			d="M44 55q6 4 12 0"
			stroke="#2b2523"
			stroke-width="1.8"
			fill="none"
			stroke-linecap="round"
			class="smile"
		/>
		<ellipse cx="50" cy="56" rx="4.5" ry="3.2" fill="#6b2a2a" class="mouth {speaker}" />
	</svg>
{/snippet}

<div class="call rounded-3xl bg-ink p-3 shadow-lg" aria-hidden="true">
	<div class="grid grid-cols-4 gap-2">
		<div
			class="tile teacher relative col-span-4 aspect-[16/7] overflow-hidden rounded-2xl"
			style="background: {teacher.bg}"
		>
			{@render face(teacher, 'mT', 'xMidYMax meet')}
			<span class="name">{t.teacher}</span>
			<span class="waves"><i></i><i></i><i></i></span>
		</div>
		{#each students as s, i (i)}
			<div
				class="tile st{i} relative aspect-[4/5] overflow-hidden rounded-xl"
				class:asker={i === ASKER}
			>
				{@render face(s, i === ASKER ? 'mS' : '')}
				<span class="name">{t.students[i]}</span>
				{#if i === ASKER}
					<span class="hand"><Hand size={14} /></span>
				{/if}
			</div>
		{/each}
	</div>
	<div class="flex items-center gap-3 px-1 pt-3 text-sm font-semibold text-white/80">
		<span class="live size-2.5 rounded-full bg-[#7fd1a8]"></span>
		<span class="flex-1">{t.footer}</span>
		<Mic size={16} /><Video size={16} />
	</div>
</div>

<style>
	.tile {
		outline: 3px solid transparent;
		outline-offset: -3px;
	}
	.teacher {
		outline-color: #7fd1a8;
	}
	.name {
		position: absolute;
		inset-inline-start: 0.4rem;
		bottom: 0.35rem;
		padding: 0.05rem 0.45rem;
		border-radius: 999px;
		background: rgb(0 0 0 / 0.55);
		color: white;
		font-size: 0.7rem;
		font-weight: 700;
	}
	.mouth {
		opacity: 0;
		transform-box: fill-box;
		transform-origin: center;
	}
	.hand {
		position: absolute;
		top: 0.35rem;
		inset-inline-end: 0.35rem;
		display: none;
		place-items: center;
		width: 1.6rem;
		height: 1.6rem;
		border-radius: 50%;
		background: #fcd34d;
		color: #5c3b00;
	}
	.waves {
		position: absolute;
		top: 0.5rem;
		inset-inline-end: 0.6rem;
		display: none;
		gap: 3px;
		align-items: center;
		height: 1rem;
	}
	.waves i {
		width: 3px;
		height: 100%;
		border-radius: 2px;
		background: #7fd1a8;
		transform-origin: center;
	}
	.live {
		animation: none;
	}

	@media (prefers-reduced-motion: no-preference) {
		.teacher {
			animation: ring-t 12s linear infinite;
		}
		.asker {
			animation: ring-s 12s linear infinite;
		}
		.mT {
			animation:
				talk 0.28s ease-in-out infinite alternate,
				gate-t 12s linear infinite;
		}
		.mS {
			animation:
				talk 0.28s ease-in-out infinite alternate,
				gate-s 12s linear infinite;
		}
		.hand {
			display: grid;
			animation: hand 12s linear infinite;
		}
		.waves {
			display: flex;
			animation: gate-t 12s linear infinite;
		}
		.waves i {
			animation: bar 0.5s ease-in-out infinite alternate;
		}
		.waves i:nth-child(2) {
			animation-delay: -0.2s;
		}
		.waves i:nth-child(3) {
			animation-delay: -0.35s;
		}
		.eyes {
			transform-box: fill-box;
			transform-origin: center;
			animation: blink 4s infinite;
		}
		.live {
			animation: pulse 2s ease-in-out infinite;
		}
	}
	/* teacher talks 0-30% and 64-92%; the asker raises a hand 32-62% and talks 44-62% */
	@keyframes ring-t {
		0%,
		30% {
			outline-color: #7fd1a8;
		}
		31%,
		63% {
			outline-color: transparent;
		}
		64%,
		92% {
			outline-color: #7fd1a8;
		}
		93%,
		100% {
			outline-color: transparent;
		}
	}
	@keyframes ring-s {
		0%,
		43% {
			outline-color: transparent;
		}
		44%,
		62% {
			outline-color: #7fd1a8;
		}
		63%,
		100% {
			outline-color: transparent;
		}
	}
	@keyframes gate-t {
		0%,
		30% {
			opacity: 1;
		}
		31%,
		63% {
			opacity: 0;
		}
		64%,
		92% {
			opacity: 1;
		}
		93%,
		100% {
			opacity: 0;
		}
	}
	@keyframes gate-s {
		0%,
		43% {
			opacity: 0;
		}
		44%,
		62% {
			opacity: 1;
		}
		63%,
		100% {
			opacity: 0;
		}
	}
	@keyframes hand {
		0%,
		31% {
			opacity: 0;
			transform: translateY(8px) scale(0.6);
		}
		35%,
		60% {
			opacity: 1;
			transform: none;
		}
		64%,
		100% {
			opacity: 0;
		}
	}
	@keyframes talk {
		from {
			transform: scaleY(0.4);
		}
		to {
			transform: scaleY(1.1);
		}
	}
	@keyframes bar {
		from {
			transform: scaleY(0.25);
		}
		to {
			transform: scaleY(1);
		}
	}
	@keyframes blink {
		0%,
		94%,
		100% {
			transform: scaleY(1);
		}
		97% {
			transform: scaleY(0.1);
		}
	}
	@keyframes pulse {
		50% {
			opacity: 0.35;
		}
	}
</style>
