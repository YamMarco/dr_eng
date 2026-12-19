// Shapes shared by the server and the page.

export type Currency = 'USD' | 'ILS' | 'EUR';

/** billed: from the service's own bill. computed: usage × a unit price. manual: typed in config. */
export type Origin = 'billed' | 'computed' | 'manual';

export type Line = {
	service: string;
	label: string;
	amount: number;
	currency: Currency;
	origin: Origin;
	note?: string;
};

/** ok: read. no-key: its key isn't set. empty: read, nothing billed (e.g. a free plan). error: failed. */
export type Status = {
	service: string;
	state: 'ok' | 'no-key' | 'empty' | 'error';
	message?: string;
};

export type Report = {
	/** 'YYYY-MM'. */
	month: string;
	takenAt: string;
	/** Shekels per unit; null when no rate could be read. */
	rates: Record<Currency, number> | null;
	lines: Line[];
	statuses: Status[];
	/** Running usage counters (e.g. AI Gateway's total spend), for next month's deltas. */
	counters: Record<string, number>;
};

export type Partner = 'yam' | 'emil';
export const partnerName: Record<Partner, string> = { yam: 'ים', emil: 'אמיל' };

export type LedgerEntry = {
	id: string;
	paidOn: string;
	what: string;
	amount: number;
	currency: Currency;
	paidBy: Partner;
	/** A transfer to the other partner, not a shared cost. */
	transfer: boolean;
};
