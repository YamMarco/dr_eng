// Right/wrong sound for answers checked on the spot (lesson screens). One switch in
// Settings, on by default, kept on the device. A screen that records several answers at
// once (matching, a passage quiz) still plays one sound: the error one if any was wrong.

import { storeItem } from './storedJson';

const KEY = 'sound-effects';
const VOLUME = 0.4;

class Sounds {
	on = $state(typeof localStorage === 'undefined' || localStorage.getItem(KEY) !== 'off');
	private clips: Record<'right' | 'wrong', HTMLAudioElement> | undefined;
	private pending: boolean | undefined;

	setOn(value: boolean) {
		this.on = value;
		storeItem(KEY, value ? 'on' : 'off');
	}

	/** Queue the sound for an answer; the batch plays at the end of the tick. */
	answer(correct: boolean) {
		if (!this.on || typeof Audio === 'undefined') return;
		const first = this.pending === undefined;
		this.pending = (this.pending ?? true) && correct;
		if (first) queueMicrotask(() => this.flush());
	}

	private flush() {
		const right = this.pending;
		this.pending = undefined;
		this.clips ??= {
			right: new Audio('/sfx/right.mp3'),
			wrong: new Audio('/sfx/wrong.mp3')
		};
		const clip = this.clips[right ? 'right' : 'wrong'];
		clip.volume = VOLUME;
		clip.currentTime = 0;
		// Autoplay rules or a blocked device: the feedback is also visual, so stay silent.
		clip.play().catch(() => {});
	}
}

export const sounds = new Sounds();
