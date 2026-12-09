import type { Currency, LedgerEntry, Line, Report } from './types';

/** Amount in shekels, or null with no rate. */
export function toIls(amount: number, currency: Currency, rates: Report['rates']): number | null {
	if (currency === 'ILS') return amount;
	return rates ? amount * rates[currency] : null;
}

/** The report's total in shekels; null if any line can't be converted. */
export function totalIls(lines: Line[], rates: Report['rates']): number | null {
	let sum = 0;
	for (const line of lines) {
		const ils = toIls(line.amount, line.currency, rates);
		if (ils === null) return null;
		sum += ils;
	}
	return sum;
}

/** How much Emil owes Yam in shekels (negative: Yam owes Emil). A shared cost credits its payer
 *  half; a transfer credits its sender all of it. Each entry uses the given (current) rates. */
export function emilOwesYam(ledger: LedgerEntry[], rates: Report['rates']): number | null {
	let sum = 0;
	for (const e of ledger) {
		const ils = toIls(e.amount, e.currency, rates);
		if (ils === null) return null;
		const credit = e.transfer ? ils : ils / 2;
		sum += e.paidBy === 'yam' ? credit : -credit;
	}
	return sum;
}

const formatters = new Map<string, Intl.NumberFormat>();
export function money(amount: number, currency: Currency): string {
	let f = formatters.get(currency);
	if (!f) {
		f = new Intl.NumberFormat(currency === 'ILS' ? 'he-IL' : 'en-US', {
			style: 'currency',
			currency,
			maximumFractionDigits: 2
		});
		formatters.set(currency, f);
	}
	return f.format(amount);
}
