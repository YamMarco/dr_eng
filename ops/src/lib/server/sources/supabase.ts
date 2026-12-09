// Supabase: no bill API, so the plan price (config) plus usage above the plan's quota × unit price.
// Usage is read from our own database (ops.usage): its size, file storage and monthly active users.
// Data transfer (egress) isn't measurable from here and isn't included.
import { db } from '../db';
import { plans } from '../config';
import { failed, reason, type Source } from './types';
import type { Line } from '$lib/types';

const GB = 1024 ** 3;

export const supabase: Source = async ({ month }) => {
	const service = 'Supabase';
	try {
		const [u] = await db()`select db_bytes, storage_bytes, mau from ops.usage(${month.start})`;
		const usage = {
			dbGb: Number(u.db_bytes) / GB,
			storageGb: Number(u.storage_bytes) / GB,
			mau: Number(u.mau)
		};
		const plan = plans.supabase;
		const lines: Line[] = [
			{
				service,
				label: `מסלול ${plan.name}`,
				amount: plan.price,
				currency: 'USD',
				origin: 'manual'
			}
		];
		const items = [
			['dbGb', 'מסד נתונים', 'GB'],
			['storageGb', 'אחסון קבצים', 'GB'],
			['mau', 'משתמשים פעילים', '']
		] as const;
		for (const [key, label, unit] of items) {
			const over = Math.max(0, usage[key] - plan.included[key]);
			const fmt = (n: number) => (unit ? n.toFixed(2) : Math.round(n).toLocaleString('he-IL'));
			lines.push({
				service,
				label,
				amount: over * plan.overage[key],
				currency: 'USD',
				origin: 'computed',
				note: `${fmt(usage[key])} מתוך ${fmt(plan.included[key])} ${unit}`.trim()
			});
		}
		return { lines, status: { service, state: 'ok', message: 'ללא תעבורת רשת (egress)' } };
	} catch (e) {
		return failed(
			service,
			e instanceof Error && e.message.includes('OPS_DATABASE_URL')
				? 'חסר OPS_DATABASE_URL'
				: reason(e)
		);
	}
};
