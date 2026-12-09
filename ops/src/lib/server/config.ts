// Edited by hand: plan prices, unit prices for usage-based costs, and fixed costs with no API.
// Check the numbers against each service's pricing page when a plan changes.
import type { Currency } from '$lib/types';

export const plans = {
	/** Free: hard limits, no overage. Pro: $25/month, the included quota, then per unit. */
	supabase: {
		name: 'Free',
		price: 0,
		included: { dbGb: 0.5, storageGb: 1, mau: 50_000 },
		/** USD per unit above the quota; 0 on Free (it stops instead). Pro: 0.125 / 0.021 / 0.00325. */
		overage: { dbGb: 0, storageGb: 0, mau: 0 }
	},
	/** Daily video: free participant minutes a month, then USD per participant minute. */
	daily: { freeMinutes: 10_000, perMinute: 0.004 },
	/** Sentry: plan price; usage (errors) is shown against the plan's monthly quota. */
	sentry: { name: 'Developer', price: 0, errorQuota: 5_000 }
} as const;

export type ManualCost = {
	service: string;
	label: string;
	amount: number;
	currency: Currency;
	/** A yearly cost counts a twelfth each month. */
	cycle: 'month' | 'year';
};

/** Costs no API reports. */
export const manual: ManualCost[] = [
	{ service: 'דומיין', label: 'engup.co.il', amount: 94, currency: 'ILS', cycle: 'year' },
	{
		service: 'Resend',
		label: 'מסלול Free (3,000 מיילים בחודש)',
		amount: 0,
		currency: 'USD',
		cycle: 'month'
	},
	{ service: 'Cloudflare Turnstile', label: 'חינם', amount: 0, currency: 'USD', cycle: 'month' }
];
