<script lang="ts">
	// The weekly group lesson, as a photo: a student at home raises her hand to her laptop.
	// The laptop screen is filled in code (never AI-drawn UI): the call, side by side - the
	// teacher's whiteboard (a few marker lines, enough to read as "a lesson") and the
	// participants' blurred cameras. One 9s loop: the teacher circles a word on the board;
	// reduced motion keeps it circled. The screen is drawn at 640x400 and mapped onto the
	// photo's screen corners with a perspective transform, in the photo's own pixels
	// (1200x896), scaled to the shown width.
	import { Hand, Mic, MonitorUp, PhoneOff, Video } from '@lucide/svelte';

	type Call = {
		alt: string;
		teacher: string;
		students: string[];
		sharing: string;
		board: { title: string; rows: { en: string; gloss: string }[]; key: string };
	};
	let { t }: { t: Call } = $props();

	const PHOTO_W = 1200;
	const W = 640;
	const H = 400;
	// The screen's corners in the photo (tl, tr, br, bl), measured from its blank screen.
	const CORNERS: [number, number][] = [
		[792, 402],
		[1090, 428],
		[1042, 709],
		[750, 637]
	];

	/** CSS matrix3d mapping a W x H box onto the four corners (square-to-quad homography). */
	function quad([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: [number, number][]) {
		const dx1 = x1 - x2,
			dx2 = x3 - x2,
			dx3 = x0 - x1 + x2 - x3;
		const dy1 = y1 - y2,
			dy2 = y3 - y2,
			dy3 = y0 - y1 + y2 - y3;
		const den = dx1 * dy2 - dx2 * dy1;
		const g = (dx3 * dy2 - dx2 * dy3) / den;
		const h = (dx1 * dy3 - dx3 * dy1) / den;
		const a = x1 - x0 + g * x1,
			b = x3 - x0 + h * x3;
		const d = y1 - y0 + g * y1,
			e = y3 - y0 + h * y3;
		const m = [a / W, d / W, 0, g / W, b / H, e / H, 0, h / H, 0, 0, 1, 0, x0, y0, 0, 1];
		return `matrix3d(${m.map((n) => +n.toFixed(6)).join(',')})`;
	}
	const screen = quad(CORNERS);

	let width = $state(0);
	const cams = $derived([t.teacher, ...t.students.slice(0, 3)]);
</script>

<div
	class="meeting relative overflow-hidden rounded-3xl shadow-lg ring-1 ring-line/60"
	bind:clientWidth={width}
>
	<img
		src="/home/meeting.webp"
		alt={t.alt}
		width="1200"
		height="896"
		loading="lazy"
		decoding="async"
		class="block h-auto w-full"
	/>
	<div
		class="absolute top-0 left-0 origin-top-left"
		style="width: {PHOTO_W}px; height: 896px; transform: scale({width / PHOTO_W}); visibility: {width
			? 'visible'
			: 'hidden'}"
		aria-hidden="true"
	>
		<div class="screen" style="transform: {screen}">
			<div class="stage">
				<!-- cameras (the start side) -->
				<div class="cams">
					{#each cams as name, i (name)}
						<div class="cam" class:speaking={i === 0}>
							<span class="feed" style="background-position: {(i / 3) * 100}% 0"></span>
							<span class="name">
								{#if i === 1}<Hand size={10} class="text-[#fcd34d]" />{/if}{name}
							</span>
						</div>
					{/each}
				</div>

				<!-- the teacher's whiteboard -->
				<div class="share">
					<span class="sharing"><MonitorUp size={10} />{t.sharing}</span>
					<div class="board" dir="ltr" lang="en">
						<span class="title">{t.board.title}</span>
						{#each t.board.rows as row (row.en)}
							<span class="line">
								<span class="word" class:key={row.en === t.board.key}>
									{row.en}
									{#if row.en === t.board.key}
										<svg class="ring" viewBox="0 0 100 60" preserveAspectRatio="none">
											<path d="M12 34C10 14 46 6 72 10s26 30 6 40-58 6-64-12c-2-8 6-18 18-22" />
										</svg>
									{/if}
								</span>
								<span class="eq">=</span>
								<span class="gloss">{row.gloss}</span>
							</span>
						{/each}
					</div>
				</div>
			</div>

			<div class="controls">
				<Mic size={13} /><Video size={13} /><MonitorUp size={13} /><Hand size={13} />
				<span class="leave"><PhoneOff size={12} /></span>
			</div>
			<span class="glare"></span>
		</div>
	</div>
</div>

<style>
	.screen {
		position: absolute;
		left: 0;
		top: 0;
		width: 640px;
		height: 400px;
		transform-origin: 0 0;
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 10px 10px 6px;
		background: #17191c;
		color: #fff;
		font-size: 12px;
		overflow: hidden;
	}
	.stage {
		flex: 1;
		display: flex;
		gap: 10px;
		min-height: 0;
	}
	.cams {
		width: 168px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 6px;
	}
	.cam {
		position: relative;
		aspect-ratio: 16 / 9;
		overflow: hidden;
		border-radius: 6px;
		outline: 2px solid transparent;
		outline-offset: -2px;
	}
	.cam.speaking {
		outline-color: #7fd1a8;
	}
	.feed {
		position: absolute;
		inset: 0;
		background: url('/home/meeting-cams.webp') 0 0 / 400% 100% no-repeat;
	}
	.name {
		position: absolute;
		inset-inline-start: 4px;
		bottom: 4px;
		display: flex;
		align-items: center;
		gap: 3px;
		padding: 1px 6px;
		border-radius: 99px;
		background: rgb(0 0 0 / 0.55);
		font-size: 10px;
		font-weight: 700;
	}

	/* the shared whiteboard: smaller than the space, centered, like a shared window */
	.share {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 6px;
	}
	.sharing {
		display: flex;
		align-items: center;
		gap: 4px;
		padding: 1px 8px;
		border-radius: 99px;
		background: #2f6b57;
		font-size: 10px;
		font-weight: 700;
	}
	.board {
		width: 74%;
		aspect-ratio: 4 / 3;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 4px;
		padding: 0 26px;
		border-radius: 4px;
		background: #fdfdfb;
		box-shadow: inset 0 0 0 5px #d9dde1;
		font-family: 'Caveat', 'Segoe Print', 'Bradley Hand', cursive;
		font-weight: 600;
		font-size: 25px;
		line-height: 1.15;
		color: #1f3f8f;
		white-space: nowrap;
	}
	.title {
		align-self: center;
		margin-bottom: 6px;
		font-size: 31px;
		color: #1f2937;
		text-decoration: underline;
		text-decoration-thickness: 2px;
		text-underline-offset: 6px;
	}
	.line {
		display: flex;
		align-items: baseline;
		gap: 12px;
	}
	.word {
		position: relative;
		width: 86px;
	}
	.eq {
		color: #6b7280;
	}
	.gloss {
		color: #2f6b57;
	}
	/* the teacher's red marker circle around the key word */
	.ring {
		position: absolute;
		left: -12px;
		top: -5px;
		width: 50px;
		height: 37px;
		overflow: visible;
		fill: none;
		stroke: #d7263d;
		stroke-width: 3.5;
		stroke-linecap: round;
		vector-effect: non-scaling-stroke;
	}
	.controls {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 16px;
		height: 22px;
		color: rgb(255 255 255 / 0.8);
	}
	.leave {
		display: grid;
		place-items: center;
		padding: 2px 10px;
		border-radius: 99px;
		background: #d9534f;
		color: #fff;
	}
	/* a soft sheen so the screen sits in the photo's light */
	.glare {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: linear-gradient(115deg, rgb(255 255 255 / 0.1), transparent 45%);
	}

	@media (prefers-reduced-motion: no-preference) {
		.ring {
			transform-origin: 40% 50%;
			animation: ring 9s cubic-bezier(0.3, 1.4, 0.5, 1) infinite;
		}
	}
	@keyframes ring {
		0%,
		28% {
			opacity: 0;
			transform: scale(0.6) rotate(-12deg);
		}
		34%,
		90% {
			opacity: 1;
			transform: none;
		}
		96%,
		100% {
			opacity: 0;
		}
	}
</style>
