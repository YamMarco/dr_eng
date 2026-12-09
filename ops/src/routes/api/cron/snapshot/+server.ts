// Daily (vercel.json crons): Vercel sends `Bearer CRON_SECRET`. Saves this month's figures.
import { timingSafeEqual } from 'node:crypto';
import { error, json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { buildReport, saveSnapshot } from '$lib/server/report';
import type { RequestHandler } from './$types';

function authorized(header: string | null): boolean {
	if (!env.CRON_SECRET) return false; // fails closed
	const expected = Buffer.from(`Bearer ${env.CRON_SECRET}`);
	const got = Buffer.from(header ?? '');
	return got.length === expected.length && timingSafeEqual(got, expected);
}

export const GET: RequestHandler = async ({ request }) => {
	if (!authorized(request.headers.get('authorization'))) error(401, 'unauthorized');
	const now = new Date();
	// On the 1st, close last month too: its last run was a day ago, before its final hours.
	if (now.getUTCDate() === 1)
		await saveSnapshot(await buildReport(new Date(now.getTime() - 86_400_000)));
	const report = await buildReport(now);
	await saveSnapshot(report);
	return json({
		month: report.month,
		errors: report.statuses.filter((s) => s.state === 'error').length
	});
};
