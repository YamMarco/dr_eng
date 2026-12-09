// OpenAI's Costs API (an organization admin key, read-only scope): daily cost buckets for the month.
import { z } from 'zod';
import { env } from '$env/dynamic/private';
import { failed, get, noKey, reason, type Source } from './types';

const Page = z.object({
	data: z.array(
		z.object({
			results: z.array(
				z.object({ amount: z.object({ value: z.coerce.number(), currency: z.string() }) })
			)
		})
	),
	has_more: z.boolean(),
	next_page: z.string().nullish()
});

export const openai: Source = async ({ month }) => {
	const service = 'OpenAI';
	if (!env.OPENAI_ADMIN_KEY) return noKey(service, 'OPENAI_ADMIN_KEY');
	try {
		let total = 0;
		let page: string | undefined;
		for (let i = 0; i < 5; i++) {
			const query = new URLSearchParams({
				start_time: String(month.start.getTime() / 1000),
				end_time: String(month.end.getTime() / 1000),
				bucket_width: '1d',
				limit: '31'
			});
			if (page) query.set('page', page);
			const res = await get(`https://api.openai.com/v1/organization/costs?${query}`, {
				authorization: `Bearer ${env.OPENAI_ADMIN_KEY}`
			});
			const body = Page.parse(await res.json());
			for (const bucket of body.data)
				for (const r of bucket.results) {
					if (r.amount.currency.toLowerCase() !== 'usd') return failed(service, 'מטבע לא צפוי');
					total += r.amount.value;
				}
			if (!body.has_more || !body.next_page) break;
			page = body.next_page;
		}
		return {
			lines: [{ service, label: 'API', amount: total, currency: 'USD', origin: 'billed' }],
			status: { service, state: total ? 'ok' : 'empty' }
		};
	} catch (e) {
		return failed(service, reason(e));
	}
};
