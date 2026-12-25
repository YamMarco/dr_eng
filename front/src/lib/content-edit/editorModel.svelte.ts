// What the lesson editor's and the exam editor's models share: the Hebrew titles, the unsaved
// flag, and undo / redo over a snapshot of the content.
//
// Detachable — part of src/lib/content-edit/. See README.md.
import { EditHistory } from './editHistory.svelte';
import { TitleEdits } from './titleEdits.svelte';

export abstract class EditorModel {
	#dirty = $state(false);
	/** Hebrew titles by key - content nodes themselves carry no title text. */
	readonly titles = new TitleEdits();

	protected history = new EditHistory(
		() => this.serialize(),
		(snapshot) => {
			this.restore(snapshot);
			this.#dirty = this.hasChanges;
		}
	);

	/** The editable state, as one undo step stores it. */
	protected abstract serialize(): string;
	/** Puts a serialized state back. */
	protected abstract restore(snapshot: string): void;
	/** Makes the current content the "nothing to save" state. */
	protected abstract snapshotBaseline(): void;
	/** Anything a save would write. */
	abstract get hasChanges(): boolean;

	/** Setting true records an undo step; every mutator ends with `dirty = true`. */
	get dirty() {
		return this.#dirty;
	}
	set dirty(v: boolean) {
		this.#dirty = v;
		if (v) this.history.commit();
	}

	get canUndo() {
		return this.history.canUndo;
	}
	get canRedo() {
		return this.history.canRedo;
	}
	undo() {
		this.history.undo();
	}
	redo() {
		this.history.redo();
	}

	markClean() {
		this.snapshotBaseline();
		this.titles.markClean();
		this.dirty = false;
	}

	/** Flag a mutation done in place on a node/screen object (e.g. an inline
	 *  prose edit on the screen canvas). */
	touch() {
		if (this.history.commit()) this.#dirty = true;
	}
}
