// Vercel AI Gateway credits: its API gives a running total spent, so the month's cost is that total
// minus its value when the month began (kept by the daily snapshot).
import { z } from 'zod';
import { env } from '$env/dynamic/private';
import { failed, get, noKey, reason, type Source } from './types';

const Credits = z.object({ balance: z.coerce.number(), total_used: z.coerce.number() });
const COUNTER = 'aiGatewayUsed';

export const aiGateway: Source = async ({ baseline }) => {
	const service = 'Vercel AI Gateway';
	if (!env.AI_GATEWAY_API_KEY) return noKey(service, 'AI_GATEWAY_API_KEY');
	try {
		const res = await get('https://ai-gateway.vercel.sh/v1/credits', {
			authorization: `Bearer ${env.AI_GATEWAY_API_KEY}`
		});
		const { balance, total_used } = Credits.parse(await res.json());
		const start = baseline[COUNTER];
		return {
			lines: [
				{
					service,
					label: 'שימוש במודלים',
					amount: start === undefined ? 0 : Math.max(0, total_used - start),
					currency: 'USD',
					origin: 'computed',
					note:
						(start === undefined ? 'נמדד מהצילום הראשון; החודש הבא יהיה מלא. ' : '') +
						`יתרת קרדיט: $${balance.toFixed(2)}`
				}
			],
			status: { service, state: 'ok' },
			counters: { [COUNTER]: total_used }
		};
	} catch (e) {
		return failed(service, reason(e));
	}
};
