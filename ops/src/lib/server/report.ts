// This month's costs from every source, and the monthly history the daily job keeps.
import type { Line, Report } from '$lib/types';
import { manual } from './config';
import { db } from './db';
import { monthOf, previousKey, type Month } from './month';
import { ilsRates } from './rates';
import { aiGateway } from './sources/aiGateway';
import { daily } from './sources/daily';
import { github } from './sources/github';
import { openai } from './sources/openai';
import { sentry } from './sources/sentry';
import { supabase } from './sources/supabase';
import type { SourceResult } from './sources/types';
import { vercel } from './sources/vercel';

const sources = [vercel, aiGateway, openai, supabase, daily, github, sentry];

/** Counters at the month's start: last month's final snapshot, else this month's first. */
async function baseline(month: Month): Promise<Record<string, number>> {
	try {
		const rows = await db()`
			select month, report, start_counters from ops.snapshots
			where month in (${month.key}, ${previousKey(month.key)})`;
		const prev = rows.find((r) => r.month !== month.key);
		if (prev) return (prev.report as Report).counters ?? {};
		return (rows[0]?.start_counters as Record<string, number>) ?? {};
	} catch {
		return {};
	}
}

export async function buildReport(now = new Date()): Promise<Report> {
	const month = monthOf(now);
	const ctx = { month, baseline: await baseline(month) };
	const [rates, ...results] = await Promise.all([
		ilsRates(),
		...sources.map((s) =>
			s(ctx).catch((): SourceResult => ({
				lines: [],
				status: { service: '?', state: 'error', message: 'שגיאה' }
			}))
		)
	]);
	const manualLines: Line[] = manual.map((m) => ({
		service: m.service,
		label: m.label,
		amount: m.cycle === 'year' ? m.amount / 12 : m.amount,
		currency: m.currency,
		origin: 'manual',
		note: m.cycle === 'year' ? 'שנתי, מחולק ל-12' : undefined
	}));
	return {
		month: month.key,
		takenAt: now.toISOString(),
		rates,
		lines: [...results.flatMap((r) => r.lines), ...manualLines],
		statuses: results.map((r) => r.status),
		counters: Object.assign({}, ...results.map((r) => r.counters ?? {}))
	};
}

/** Saves the month's latest figures (the daily job); the first save of a month keeps its counters. */
export async function saveSnapshot(report: Report) {
	const json = db().json(report as never);
	const counters = db().json(report.counters);
	await db()`
		insert into ops.snapshots (month, taken_at, report, start_counters)
		values (${report.month}, ${report.takenAt}, ${json}, ${counters})
		on conflict (month) do update set taken_at = excluded.taken_at, report = excluded.report`;
}

/** Past months, newest first. */
export async function history(limit = 24): Promise<Report[]> {
	const rows = await db()`
		select report from ops.snapshots where month < ${monthOf(new Date()).key}
		order by month desc limit ${limit}`;
	return rows.map((r) => r.report as Report);
}
