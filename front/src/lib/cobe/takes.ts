// Every recording of a COBE exam in progress, on this device (IndexedDB: audio is too big for
// localStorage). The student listens to each and picks one per set at submit. Cleared on submit,
// on a new attempt and on sign-out.

export type LocalTake = {
	/** Unique per take; the newest has the largest. */
	id: number;
	quizId: string;
	attempt: number;
	setId: string;
	seconds: number;
	blob: Blob;
};

const DB = 'cobe-takes';
const STORE = 'takes';

function open(): Promise<IDBDatabase> {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB, 1);
		req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' });
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}

async function run<T>(
	mode: IDBTransactionMode,
	work: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
	const db = await open();
	try {
		return await new Promise<T>((resolve, reject) => {
			const req = work(db.transaction(STORE, mode).objectStore(STORE));
			req.onsuccess = () => resolve(req.result);
			req.onerror = () => reject(req.error);
		});
	} finally {
		db.close();
	}
}

export const saveTake = (take: LocalTake) => run('readwrite', (s) => s.put(take));

/** This attempt's takes on this device, oldest first. Storage blocked: none. */
export async function listTakes(quizId: string, attempt: number): Promise<LocalTake[]> {
	try {
		const all = await run('readonly', (s) => s.getAll() as IDBRequest<LocalTake[]>);
		return all
			.filter((t) => t.quizId === quizId && t.attempt === attempt)
			.sort((a, b) => a.id - b.id);
	} catch {
		return [];
	}
}

/** Deletes takes: of some sets, or (no sets) every take of the exam, any attempt. */
export async function deleteTakes(quizId: string, setIds?: string[]): Promise<void> {
	try {
		const all = await run('readonly', (s) => s.getAll() as IDBRequest<LocalTake[]>);
		for (const t of all)
			if (t.quizId === quizId && (!setIds || setIds.includes(t.setId)))
				await run('readwrite', (s) => s.delete(t.id));
	} catch {
		// storage blocked: nothing was saved
	}
}

/** Sign-out: every COBE recording on this device. */
export function clearAllTakes(): Promise<void> {
	return new Promise((resolve) => {
		const req = indexedDB.deleteDatabase(DB);
		req.onsuccess = req.onerror = req.onblocked = () => resolve();
	});
}
