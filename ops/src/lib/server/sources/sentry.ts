// Sentry: plan price (config); this month's accepted errors shown against the plan's quota.
import { z } from 'zod';
import { env } from '$env/dynamic/private';
import { plans } from '../config';
import { failed, get, noKey, reason, type Source } from './types';

const Stats = z.object({
	groups: z.array(
		z.object({
			by: z.object({ category: z.string() }),
			totals: z.object({ 'sum(quantity)': z.coerce.number() })
		})
	)
});

export const sentry: Source = async ({ month }) => {
	const service = 'Sentry';
	const plan = plans.sentry;
	const line = (note?: string) => ({
		service,
		label: `מסלול ${plan.name}`,
		amount: plan.price,
		currency: 'USD' as const,
		origin: 'manual' as const,
		note
	});
	if (!env.SENTRY_TOKEN || !env.SENTRY_ORG)
		return { ...noKey(service, 'SENTRY_TOKEN / SENTRY_ORG'), lines: [line()] };
	try {
		const query = new URLSearchParams({
			field: 'sum(quantity)',
			groupBy: 'category',
			outcome: 'accepted',
			interval: '1d',
			start: month.start.toISOString(),
			end: new Date(Math.min(Date.now(), month.end.getTime())).toISOString()
		});
		const res = await get(
			`https://sentry.io/api/0/organizations/${encodeURIComponent(env.SENTRY_ORG)}/stats_v2/?${query}`,
			{ authorization: `Bearer ${env.SENTRY_TOKEN}` }
		);
		const errors = Stats.parse(await res.json())
			.groups.filter((g) => g.by.category === 'error')
			.reduce((sum, g) => sum + g.totals['sum(quantity)'], 0);
		return {
			lines: [
				line(
					`${errors.toLocaleString('he-IL')} שגיאות מתוך ${plan.errorQuota.toLocaleString('he-IL')}`
				)
			],
			status: { service, state: 'ok' }
		};
	} catch (e) {
		return { ...failed(service, reason(e)), lines: [line()] };
	}
};
