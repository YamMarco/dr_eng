// Daily (group lessons video): no bill API, so participant minutes from its meetings list,
// above the free monthly minutes, × the price per minute (config).
import { z } from 'zod';
import { env } from '$env/dynamic/private';
import { plans } from '../config';
import { failed, get, noKey, reason, type Source } from './types';

const Page = z.object({
	data: z.array(
		z.object({
			id: z.string(),
			participants: z.array(z.object({ duration: z.coerce.number().nullish() })).default([])
		})
	)
});

export const daily: Source = async ({ month }) => {
	const service = 'Daily';
	if (!env.DAILY_API_KEY) return noKey(service, 'DAILY_API_KEY');
	try {
		let seconds = 0;
		let after: string | undefined;
		for (let i = 0; i < 50; i++) {
			const query = new URLSearchParams({
				timeframe_start: String(month.start.getTime() / 1000),
				timeframe_end: String(Math.floor(Math.min(Date.now(), month.end.getTime()) / 1000)),
				limit: '100'
			});
			if (after) query.set('starting_after', after);
			const res = await get(`https://api.daily.co/v1/meetings?${query}`, {
				authorization: `Bearer ${env.DAILY_API_KEY}`
			});
			const page = Page.parse(await res.json());
			for (const m of page.data) for (const p of m.participants) seconds += p.duration ?? 0;
			if (page.data.length < 100) break;
			after = page.data.at(-1)?.id;
		}
		const minutes = seconds / 60;
		const { freeMinutes, perMinute } = plans.daily;
		return {
			lines: [
				{
					service,
					label: 'דקות משתתפים',
					amount: Math.max(0, minutes - freeMinutes) * perMinute,
					currency: 'USD',
					origin: 'computed',
					note: `${Math.round(minutes).toLocaleString('he-IL')} מתוך ${freeMinutes.toLocaleString('he-IL')} חינם`
				}
			],
			status: { service, state: 'ok' }
		};
	} catch (e) {
		return failed(service, reason(e));
	}
};
