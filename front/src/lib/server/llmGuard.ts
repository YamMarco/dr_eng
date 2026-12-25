// Who may spend LLM money: every /api/grade, /api/speak, /api/chat-speak and /api/ocr call passes
// here first. hooks.server.ts enforces sign-in; this checks again and fails closed.
// - Outside dev: accounts and the database must be on, and the user signed in.
// - Billing on: a plan with the product is required, the app or COBE (staff always pass).
// - Caps (server/llmLimits.ts), counted in Postgres so they hold across instances: per user per
//   activity per day, app-wide per day, and COBE per user per month.
// - A short burst limiter in memory (per instance) catches loops and scripts.
import * as Sentry from '@sentry/sveltekit';
import { dev } from '$app/environment';
import { error } from '@sveltejs/kit';
import { and, eq, inArray, sql } from 'drizzle-orm';
import { cobeVisible } from '$lib/flags';
import { israelDayKey } from '$lib/israelTime';
import { access, billingEnabled } from './billing';
import { accountsEnabled } from './supabase';
import { db } from './db';
import { israelToday, llmUsage } from './db/schema';
import {
	COBE_ACTIVITIES,
	COBE_MONTHLY_CAP,
	DAILY_CAPS,
	GLOBAL_DAILY_CAP,
	type Activity
} from './llmLimits';

// The app-wide cap cuts AI off for every student: tell the team (Sentry), once a day per instance.
let capReportedOn = '';
function reportCapOnce() {
	const today = israelDayKey(Date.now());
	if (capReportedOn === today) return;
	capReportedOn = today;
	Sentry.captureMessage(`LLM app-wide daily cap reached (${GLOBAL_DAILY_CAP})`, 'warning');
}

const BURST_WINDOW_MS = 5 * 60_000;
const BURST_MAX = 30;
const calls = new Map<string, number[]>();

function burstLimited(key: string): boolean {
	const now = Date.now();
	const recent = (calls.get(key) ?? []).filter((t) => now - t < BURST_WINDOW_MS);
	const limited = recent.length >= BURST_MAX;
	if (!limited) recent.push(now);
	calls.set(key, recent);
	return limited;
}

const callsSum = sql<number>`coalesce(sum(${llmUsage.calls}), 0)::int`;

/** Counts these calls and returns the user's total for this activity today. */
async function countToday(userId: string, activity: Activity, calls: number): Promise<number> {
	const [row] = await db!
		.insert(llmUsage)
		.values({ userId, activity, calls })
		.onConflictDoUpdate({
			target: [llmUsage.userId, llmUsage.day, llmUsage.activity],
			set: { calls: sql`${llmUsage.calls} + ${calls}` }
		})
		.returning({ calls: llmUsage.calls });
	return row.calls;
}

async function cobeThisMonth(userId: string): Promise<number> {
	const [row] = await db!
		.select({ calls: callsSum })
		.from(llmUsage)
		.where(
			and(
				eq(llmUsage.userId, userId),
				inArray(llmUsage.activity, COBE_ACTIVITIES),
				sql`${llmUsage.day} >= date_trunc('month', ${israelToday})`
			)
		);
	return row.calls;
}

async function countAllToday(): Promise<number> {
	const [row] = await db!
		.select({ calls: callsSum })
		.from(llmUsage)
		.where(sql`${llmUsage.day} = ${israelToday}`);
	return row.calls;
}

/** Throws 402 (no plan with the product) or 429 (over a limit); otherwise counts the `calls`
 *  this request makes (an exam: one per part still to grade; 0 = nothing to count). */
export async function guardLlm(
	locals: App.Locals,
	clientAddress: string,
	activity: Activity,
	calls = 1
): Promise<void> {
	const { userId, isAdmin } = locals;
	const cobe = COBE_ACTIVITIES.includes(activity);
	// Without accounts or the database there's no plan or quota to check: deny.
	if (!dev && (!accountsEnabled || !db)) throw error(503, 'accounts are not configured');
	if (accountsEnabled && !userId) throw error(401, 'sign in required');
	if (burstLimited(userId ?? clientAddress)) throw error(429, 'too many requests');
	if (!dev && cobe && !cobeVisible(isAdmin)) throw error(403, 'not open yet');
	if (!userId || isAdmin || !db || calls === 0) return;
	if (billingEnabled && !(await access(userId))[cobe ? 'cobe' : 'app'])
		throw error(402, 'no active plan');
	if ((await countAllToday()) >= GLOBAL_DAILY_CAP) {
		reportCapOnce();
		throw error(503, 'service is busy');
	}
	if (cobe && (await cobeThisMonth(userId)) >= COBE_MONTHLY_CAP)
		throw error(429, 'monthly limit reached');
	const count = await countToday(userId, activity, calls);
	if (count > (DAILY_CAPS[activity] ?? Infinity)) throw error(429, 'daily limit reached');
}
