// Vercel's bill (FOCUS records, JSON lines): hosting plan, usage and AI Gateway charges by service.
// On the Hobby plan there are no charges: the API answers 404 costs_not_found, shown as "nothing billed".
import { z } from 'zod';
import { env } from '$env/dynamic/private';
import { failed, get, HttpError, noKey, reason, type Source } from './types';

const Charge = z.object({
	BilledCost: z.coerce.number(),
	BillingCurrency: z.string(),
	ServiceName: z.string()
});

export const vercel: Source = async ({ month }) => {
	const service = 'Vercel';
	if (!env.VERCEL_TOKEN || !env.VERCEL_TEAM_ID)
		return noKey(service, 'VERCEL_TOKEN / VERCEL_TEAM_ID');
	const query = new URLSearchParams({
		teamId: env.VERCEL_TEAM_ID,
		from: month.start.toISOString(),
		to: new Date(Math.min(Date.now(), month.end.getTime())).toISOString()
	});
	try {
		const res = await get(`https://api.vercel.com/v1/billing/charges?${query}`, {
			authorization: `Bearer ${env.VERCEL_TOKEN}`
		});
		const byService = new Map<string, number>();
		for (const raw of (await res.text()).split('\n')) {
			if (!raw.trim()) continue;
			const c = Charge.parse(JSON.parse(raw));
			if (c.BillingCurrency !== 'USD') return failed(service, `מטבע לא צפוי: ${c.BillingCurrency}`);
			byService.set(c.ServiceName, (byService.get(c.ServiceName) ?? 0) + c.BilledCost);
		}
		return {
			lines: [...byService].map(([label, amount]) => ({
				service,
				label,
				amount,
				currency: 'USD' as const,
				origin: 'billed' as const
			})),
			status: { service, state: byService.size ? 'ok' : 'empty' }
		};
	} catch (e) {
		if (e instanceof HttpError && e.status === 404 && e.body.includes('costs_not_found')) {
			return {
				lines: [],
				status: { service, state: 'empty', message: 'אין חיובים (מסלול Hobby)' }
			};
		}
		return failed(service, reason(e));
	}
};
