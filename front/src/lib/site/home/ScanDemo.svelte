<script lang="ts">
	// Handwriting scan, one 11s loop: a handwritten page on the desk; a phone glides in and
	// hovers over it, the camera frames the whole page, the shutter flashes; the photo
	// straightens in the app, a scan line reads it, and the text appears in the app.
	// Everything is sized in the stage's own width (cqw), so it scales crisply; the photo is
	// the same page markup scaled down. Decorative. Reduced motion: the text in the app.
	import { Camera } from '@lucide/svelte';

	type Demo = {
		title: string;
		page: string;
		aim: string;
		reading: string;
		ready: string;
		heading: string;
		lines: string[];
	};
	let { t }: { t: Demo } = $props();
</script>

{#snippet sheet()}
	<div class="sheet" dir="ltr" lang="en">
		<span class="hand-title">{t.heading}</span>
		{#each t.lines as line (line)}<span>{line}</span>{/each}
	</div>
{/snippet}

<div class="scan-stage" aria-hidden="true">
	<!-- The page on the desk, and the flash lighting it -->
	<div class="desk-page">{@render sheet()}</div>
	<div class="glow"></div>

	<!-- The phone, hovering -->
	<div class="phone">
		<div class="screen">
			<!-- camera viewfinder -->
			<div class="cam">
				<span class="aim">{t.aim}</span>
				<span class="corners"><i></i><i></i><i></i><i></i></span>
				<span class="shutter"><span></span></span>
			</div>

			<!-- app chrome -->
			<div class="bar">
				<span class="bar-title"><Camera size="1em" />{t.title}</span>
				<span class="chip">{t.page}</span>
			</div>

			<!-- the photo: the same page, scaled down; straightens once taken -->
			<div class="photo">
				{@render sheet()}
				<span class="scanline"></span>
			</div>
			<span class="reading">{t.reading}<span class="dots"><i></i><i></i><i></i></span></span>

			<!-- the text, in the app -->
			<div class="text" dir="ltr" lang="en">
				<strong>{t.heading}</strong>
				<p>{t.lines.join(' ')}</p>
				<span class="mask"></span>
			</div>
			<span class="send">{t.ready}</span>

			<span class="flash"></span>
			<span class="island"></span>
		</div>
	</div>
</div>

<style>
	/* ---------- stage: everything in cqw of its width ---------- */
	.scan-stage {
		container-type: inline-size;
		position: relative;
		width: 100%;
		max-width: 30rem;
		margin-inline: auto;
		aspect-ratio: 1 / 0.94;
		overflow: hidden;
	}

	/* ---------- the page (desk and photo share it) ---------- */
	.sheet {
		position: relative;
		width: 66cqw;
		height: 84cqw;
		padding: 7cqw 4cqw 0 11cqw;
		display: flex;
		flex-direction: column;
		border-radius: 1cqw;
		background-color: #fffdf8;
		background-image:
			linear-gradient(#e7a2a2, #e7a2a2),
			repeating-linear-gradient(
				to bottom,
				transparent 0 calc(7cqw - 0.25cqw),
				#cad9ec calc(7cqw - 0.25cqw) 7cqw
			);
		background-size:
			0.25cqw 100%,
			100% 100%;
		background-position:
			8cqw 0,
			0 7.6cqw;
		background-repeat: no-repeat, repeat;
		box-shadow:
			0 0.3cqw 0.8cqw rgb(30 40 50 / 0.12),
			0 2cqw 5cqw rgb(30 40 50 / 0.12);
		font-family: 'Caveat', 'Segoe Print', 'Bradley Hand', cursive;
		font-weight: 600;
		font-size: 5.4cqw;
		line-height: 7cqw;
		color: #233a86;
		white-space: nowrap;
		overflow: hidden;
	}
	.hand-title {
		align-self: center;
		margin-inline-start: -7cqw;
		text-decoration: underline;
		text-decoration-thickness: 0.3cqw;
		text-underline-offset: 1cqw;
	}
	.desk-page {
		position: absolute;
		left: 8cqw;
		top: 5cqw;
		transform: rotate(-2.5deg);
	}
	.glow {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at 50% 48%, rgb(255 255 255 / 0.95), transparent 60%);
		opacity: 0;
		pointer-events: none;
	}

	/* ---------- the phone ---------- */
	.phone {
		position: absolute;
		left: 42cqw;
		top: 3cqw;
		width: 41cqw;
		height: 86cqw;
		padding: 1.4cqw;
		border-radius: 6.6cqw;
		background: linear-gradient(150deg, #2c3338, #121518 45%);
		box-shadow:
			inset 0 0 0 0.35cqw #3b4349,
			3cqw 6cqw 7cqw rgb(20 30 40 / 0.3);
	}
	.screen {
		position: relative;
		height: 100%;
		overflow: hidden;
		border-radius: 5.3cqw;
		background: var(--color-surface);
		color: var(--color-ink);
		font-size: 2.6cqw;
	}
	.island {
		position: absolute;
		top: 1.5cqw;
		left: 50%;
		width: 10cqw;
		height: 2.8cqw;
		translate: -50% 0;
		border-radius: 9cqw;
		background: #000;
	}

	/* camera */
	.cam {
		position: absolute;
		inset: 0;
		background: #101315;
		opacity: 0;
	}
	.aim {
		position: absolute;
		top: 7cqw;
		inset-inline: 0;
		text-align: center;
		font-weight: 700;
		color: rgb(255 255 255 / 0.85);
	}
	.corners {
		position: absolute;
		left: 50%;
		top: 45%;
		width: 34cqw;
		height: 43cqw;
		translate: -50% -50%;
	}
	.corners i {
		position: absolute;
		width: 4.5cqw;
		height: 4.5cqw;
		border: 0 solid #fff;
	}
	.corners i:nth-child(1) {
		top: 0;
		left: 0;
		border-width: 0.6cqw 0 0 0.6cqw;
		border-top-left-radius: 1.2cqw;
	}
	.corners i:nth-child(2) {
		top: 0;
		right: 0;
		border-width: 0.6cqw 0.6cqw 0 0;
		border-top-right-radius: 1.2cqw;
	}
	.corners i:nth-child(3) {
		bottom: 0;
		left: 0;
		border-width: 0 0 0.6cqw 0.6cqw;
		border-bottom-left-radius: 1.2cqw;
	}
	.corners i:nth-child(4) {
		bottom: 0;
		right: 0;
		border-width: 0 0.6cqw 0.6cqw 0;
		border-bottom-right-radius: 1.2cqw;
	}
	.shutter {
		position: absolute;
		bottom: 5cqw;
		left: 50%;
		width: 11cqw;
		height: 11cqw;
		margin-left: -5.5cqw;
		display: grid;
		place-items: center;
		border-radius: 50%;
		border: 0.7cqw solid rgb(255 255 255 / 0.85);
	}
	.shutter span {
		width: 8cqw;
		height: 8cqw;
		border-radius: 50%;
		background: #fff;
	}

	/* app chrome */
	.bar {
		position: absolute;
		top: 6cqw;
		inset-inline: 3cqw;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1cqw;
	}
	.bar-title {
		display: flex;
		align-items: center;
		gap: 1cqw;
		font-weight: 800;
		font-size: 2.9cqw;
	}
	.bar-title :global(svg) {
		color: var(--color-brand-dark);
	}
	.chip {
		border-radius: 9cqw;
		padding: 0.4cqw 1.6cqw;
		background: var(--color-brand-soft);
		color: var(--color-brand-dark);
		font-weight: 700;
		font-size: 2.2cqw;
	}

	/* photo: the page at 0.48, centered; once taken, straight, under the bar */
	.photo {
		position: absolute;
		left: 50%;
		top: 45%;
		width: 66cqw;
		height: 84cqw;
		transform: translate(-50%, -50%) scale(0.36) rotate(0deg);
		transform-origin: center;
		opacity: 0;
	}
	.scanline {
		position: absolute;
		inset-inline: 0;
		top: 0;
		height: 6cqw;
		background: linear-gradient(
			to bottom,
			transparent,
			color-mix(in oklab, var(--color-brand), transparent 55%) 70%,
			var(--color-brand)
		);
		opacity: 0;
	}
	.reading {
		position: absolute;
		bottom: 9cqw;
		inset-inline: 0;
		display: flex;
		justify-content: center;
		align-items: baseline;
		gap: 0.6cqw;
		font-weight: 700;
		color: var(--color-muted);
		opacity: 0;
	}
	.dots {
		display: inline-flex;
		gap: 0.5cqw;
	}
	.dots i {
		width: 0.9cqw;
		height: 0.9cqw;
		border-radius: 50%;
		background: currentColor;
	}

	/* text in the app */
	.text {
		position: absolute;
		top: 12cqw;
		inset-inline: 3cqw;
		display: flex;
		flex-direction: column;
		gap: 1.2cqw;
		padding: 2.4cqw 2.6cqw;
		border-radius: 3cqw;
		background: var(--color-canvas);
		box-shadow: inset 0 0 0 0.25cqw color-mix(in oklab, var(--color-line), transparent 30%);
		overflow: hidden;
		line-height: 1.5;
	}
	.text strong {
		font-size: 3cqw;
	}
	.text p {
		margin: 0;
	}
	/* covers the text and slides down a line at a time: the text "types" in */
	.mask {
		position: absolute;
		inset: 0;
		background: var(--color-canvas);
		transform: translateY(101%);
	}
	.send {
		position: absolute;
		bottom: 4cqw;
		inset-inline: 3cqw;
		padding: 2cqw 0;
		border-radius: 2.6cqw;
		background: var(--color-brand);
		color: #fff;
		text-align: center;
		font-weight: 800;
	}
	.flash {
		position: absolute;
		inset: 0;
		background: #fff;
		opacity: 0;
	}

	/* ---------- the loop (11s) ----------
	   0-14 phone glides in · 14-30 camera frames the page · 30 shutter + flash
	   34-40 photo straightens · 40-58 scan line reads · 60-80 text types in · 82 send
	   90-97 phone lifts away */
	@media (prefers-reduced-motion: no-preference) {
		.phone,
		.glow,
		.cam,
		.corners,
		.shutter span,
		.flash,
		.bar,
		.photo,
		.scanline,
		.reading,
		.dots i,
		.text,
		.mask,
		.send {
			animation-duration: 11s;
			animation-iteration-count: infinite;
			animation-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
		}
		.phone {
			animation-name: phone;
		}
		.glow {
			animation-name: glow;
		}
		.cam {
			animation-name: cam;
		}
		.corners {
			animation-name: corners;
		}
		.shutter span {
			animation-name: press;
		}
		.flash {
			animation-name: flash;
		}
		.bar {
			animation-name: bar;
		}
		.photo {
			animation-name: photo;
		}
		.scanline {
			animation-name: scanline;
			animation-timing-function: linear;
		}
		.reading {
			animation-name: reading;
		}
		.dots i {
			animation: dot 0.9s ease-in-out infinite;
		}
		.dots i:nth-child(2) {
			animation-delay: 150ms;
		}
		.dots i:nth-child(3) {
			animation-delay: 300ms;
		}
		.text {
			animation-name: text;
		}
		.mask {
			animation-name: type;
		}
		.send {
			animation-name: send;
		}
	}

	@keyframes phone {
		0%,
		2% {
			transform: translate(82cqw, 10cqw);
			opacity: 1;
		}
		14% {
			transform: none;
		}
		21% {
			transform: translateY(-0.8cqw);
		}
		28%,
		90% {
			transform: none;
			opacity: 1;
		}
		97%,
		100% {
			transform: translate(0, -3cqw) scale(1.03);
			opacity: 0;
		}
	}
	@keyframes glow {
		0%,
		30% {
			opacity: 0;
		}
		31.5% {
			opacity: 0.6;
		}
		38%,
		100% {
			opacity: 0;
		}
	}
	@keyframes cam {
		0%,
		31% {
			opacity: 1;
		}
		36%,
		100% {
			opacity: 0;
		}
	}
	@keyframes corners {
		0%,
		12% {
			transform: scale(1.14);
			opacity: 0.6;
		}
		24%,
		100% {
			transform: none;
			opacity: 1;
		}
	}
	@keyframes press {
		0%,
		28.5%,
		32%,
		100% {
			transform: none;
		}
		30% {
			transform: scale(0.82);
		}
	}
	@keyframes flash {
		0%,
		30% {
			opacity: 0;
		}
		31% {
			opacity: 1;
		}
		37%,
		100% {
			opacity: 0;
		}
	}
	@keyframes bar {
		0%,
		33% {
			opacity: 0;
		}
		37%,
		96% {
			opacity: 1;
		}
		100% {
			opacity: 0;
		}
	}
	@keyframes photo {
		0%,
		8% {
			transform: translate(-50%, -50%) scale(0.48) rotate(-2.5deg);
			opacity: 1;
		}
		31% {
			transform: translate(-50%, -50%) scale(0.48) rotate(-2.5deg);
		}
		40%,
		58% {
			transform: translate(-50%, -46%) scale(0.44) rotate(0deg);
			opacity: 1;
		}
		62%,
		100% {
			transform: translate(-50%, -46%) scale(0.4) rotate(0deg);
			opacity: 0;
		}
	}
	@keyframes scanline {
		0%,
		41% {
			transform: translateY(-6cqw);
			opacity: 0;
		}
		42% {
			opacity: 1;
		}
		49% {
			transform: translateY(84cqw);
			opacity: 1;
		}
		49.1% {
			transform: translateY(-6cqw);
		}
		57% {
			transform: translateY(84cqw);
			opacity: 1;
		}
		58%,
		100% {
			transform: translateY(84cqw);
			opacity: 0;
		}
	}
	@keyframes reading {
		0%,
		40% {
			opacity: 0;
		}
		43%,
		57% {
			opacity: 1;
		}
		60%,
		100% {
			opacity: 0;
		}
	}
	@keyframes dot {
		50% {
			opacity: 0.25;
		}
	}
	@keyframes text {
		0%,
		59% {
			opacity: 0;
			transform: translateY(1.5cqw);
		}
		62%,
		100% {
			opacity: 1;
			transform: none;
		}
	}
	@keyframes type {
		0%,
		62% {
			transform: translateY(0);
			animation-timing-function: steps(8, jump-none);
		}
		80%,
		100% {
			transform: translateY(101%);
		}
	}
	@keyframes send {
		0%,
		81% {
			opacity: 0;
			transform: translateY(1.5cqw);
		}
		85%,
		100% {
			opacity: 1;
			transform: none;
		}
	}
</style>
