// Shekel rates from the Bank of Israel's public API (no key). Saved in each snapshot, so a past
// month keeps the rate it was recorded with.
import { z } from 'zod';
import type { Currency } from '$lib/types';

const Rates = z.object({
	exchangeRates: z.array(
		z.object({ key: z.string(), currentExchangeRate: z.number(), unit: z.number() })
	)
});

export async function ilsRates(): Promise<Record<Currency, number> | null> {
	try {
		const res = await fetch('https://boi.org.il/PublicApi/GetExchangeRates?asJson=true', {
			signal: AbortSignal.timeout(8_000)
		});
		if (!res.ok) return null;
		const list = Rates.parse(await res.json()).exchangeRates;
		const rate = (key: string) => {
			const r = list.find((x) => x.key === key);
			return r ? r.currentExchangeRate / r.unit : NaN;
		};
		const rates = { ILS: 1, USD: rate('USD'), EUR: rate('EUR') };
		return Number.isFinite(rates.USD) && Number.isFinite(rates.EUR) ? rates : null;
	} catch {
		return null;
	}
}
