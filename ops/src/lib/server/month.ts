/** A calendar month in UTC (the services bill by UTC days). */
export type Month = { key: string; start: Date; end: Date; year: number; month: number };

export function monthOf(date: Date): Month {
	const year = date.getUTCFullYear();
	const month = date.getUTCMonth() + 1;
	return {
		key: `${year}-${String(month).padStart(2, '0')}`,
		start: new Date(Date.UTC(year, month - 1, 1)),
		end: new Date(Date.UTC(year, month, 1)),
		year,
		month
	};
}

export function previousKey(key: string): string {
	const [y, m] = key.split('-').map(Number);
	return monthOf(new Date(Date.UTC(y, m - 2, 1))).key;
}
