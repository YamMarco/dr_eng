import type { Line, Status } from '$lib/types';
import type { Month } from '../month';

export type SourceResult = { lines: Line[]; status: Status; counters?: Record<string, number> };

export type Context = {
	month: Month;
	/** Each counter's value when the month began (or at its first snapshot); missing if never read. */
	baseline: Record<string, number>;
};

export type Source = (ctx: Context) => Promise<SourceResult>;

/** A failed source: shown as an error, its figures left out (never guessed). */
export const failed = (service: string, message: string): SourceResult => ({
	lines: [],
	status: { service, state: 'error', message }
});

export const noKey = (service: string, key: string): SourceResult => ({
	lines: [],
	status: { service, state: 'no-key', message: `חסר ${key}` }
});

/** GET with a timeout; throws with the HTTP status on failure. */
export async function get(url: string, headers: Record<string, string>): Promise<Response> {
	const res = await fetch(url, { headers, signal: AbortSignal.timeout(10_000) });
	if (!res.ok) throw new HttpError(res.status, await res.text().catch(() => ''));
	return res;
}

export class HttpError extends Error {
	constructor(
		readonly status: number,
		readonly body: string
	) {
		super(`HTTP ${status}`);
	}
}

/** A short, key-free reason for the page. */
export function reason(e: unknown): string {
	if (e instanceof HttpError) {
		if (e.status === 401 || e.status === 403) return 'המפתח נדחה (חסרה הרשאה?)';
		return `השירות החזיר ${e.status}`;
	}
	if (e instanceof Error && e.name === 'TimeoutError') return 'לא ענה בזמן';
	if (e instanceof Error && e.name === 'ZodError') return 'תשובה בפורמט לא צפוי';
	return 'שגיאה בקריאה';
}
