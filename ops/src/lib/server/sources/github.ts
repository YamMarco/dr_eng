// GitHub's billing usage report for a personal account (fine-grained token, "Plan" read-only).
import { z } from 'zod';
import { env } from '$env/dynamic/private';
import { failed, get, noKey, reason, type Source } from './types';

const Report = z.object({
	usageItems: z.array(z.object({ product: z.string(), netAmount: z.coerce.number() }))
});

export const github: Source = async ({ month }) => {
	const service = 'GitHub';
	if (!env.GITHUB_BILLING_TOKEN || !env.GITHUB_BILLING_USER)
		return noKey(service, 'GITHUB_BILLING_TOKEN / GITHUB_BILLING_USER');
	try {
		const query = new URLSearchParams({ year: String(month.year), month: String(month.month) });
		const res = await get(
			`https://api.github.com/users/${encodeURIComponent(env.GITHUB_BILLING_USER)}/settings/billing/usage?${query}`,
			{
				authorization: `Bearer ${env.GITHUB_BILLING_TOKEN}`,
				accept: 'application/vnd.github+json',
				'x-github-api-version': '2022-11-28'
			}
		);
		const byProduct = new Map<string, number>();
		for (const item of Report.parse(await res.json()).usageItems)
			byProduct.set(item.product, (byProduct.get(item.product) ?? 0) + item.netAmount);
		const lines = [...byProduct]
			.filter(([, amount]) => amount !== 0)
			.map(([label, amount]) => ({
				service,
				label,
				amount,
				currency: 'USD' as const,
				origin: 'billed' as const
			}));
		return {
			lines,
			status: {
				service,
				state: lines.length ? 'ok' : 'empty',
				message: lines.length ? undefined : 'אין חיובים'
			}
		};
	} catch (e) {
		return failed(service, reason(e));
	}
};
