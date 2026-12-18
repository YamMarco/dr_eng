// How much translation help a student wants in reading exams (modules C, G):
// practice (default), extra support, or an exam simulation with none. Kept on the device.
import { storeItem } from './storedJson';
import type { WordHelpLevel } from './quiz/wordHelp/types';

const STORAGE_KEY = 'word-help';
const LEVELS: WordHelpLevel[] = ['practice', 'support', 'exam'];

function load(): WordHelpLevel {
	if (typeof localStorage === 'undefined') return 'practice';
	const saved = localStorage.getItem(STORAGE_KEY) as WordHelpLevel | null;
	return saved && LEVELS.includes(saved) ? saved : 'practice';
}

class WordHelpPref {
	level = $state<WordHelpLevel>(load());

	set(level: WordHelpLevel) {
		this.level = level;
		storeItem(STORAGE_KEY, level);
	}
}

export const wordHelpPref = new WordHelpPref();
