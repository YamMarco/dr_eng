// Drizzle table definitions. Add tables here, then run `npm run db:generate`
// (writes a migration to /drizzle) and `npm run db:migrate`.
// Column names are written camelCase and stored snake_case (see `casing`).
//
// Every table enables RLS with no policies: Supabase exposes the public schema
// to the publishable key, and RLS keeps it closed. Its migration also revokes
// the API roles' grants (see drizzle/0003). The server connects as the
// database owner, which bypasses RLS.
import { sql } from 'drizzle-orm';
import type { PartVerdict } from '$lib/feedback/types';
import type { CobeState } from '$lib/cobe/types';
import {
	bigint,
	boolean,
	date,
	index,
	integer,
	jsonb,
	numeric,
	pgSchema,
	pgTable,
	primaryKey,
	smallint,
	text,
	timestamp,
	uuid
} from 'drizzle-orm/pg-core';

/** Discount codes. Created with scripts/create-coupon.mjs. */
export const coupons = pgTable('coupons', {
	/** Stored upper-case; matched case-insensitively by upper-casing the input. */
	code: text().primaryKey(),
	percentOff: integer().notNull(),
	/** Only this plan; null = any plan (and the in-app code box redeems DEFAULT_PLAN). */
	planId: text(),
	/** null = unlimited. Counts completed orders only. */
	maxRedemptions: integer(),
	expiresAt: timestamp({ withTimezone: true }),
	note: text(),
	createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
}).enableRLS();

/**
 * One row per product bought (a checkout of the app plan + COBE makes two, one checkoutId).
 * Access = a `paid` or `free` order whose accessUntil is still ahead. `pending` waits for the
 * payment provider (not wired yet). Per product, the latest-ending `paid` order is its
 * subscription: it renews unless renewCancelledAt.
 */
export const orders = pgTable(
	'orders',
	{
		id: uuid().primaryKey().defaultRandom(),
		/** Supabase auth user id (no FK: auth.users is outside our schema). */
		userId: uuid().notNull(),
		planId: text().notNull(),
		/** Amounts in agorot. */
		price: integer().notNull(),
		discount: integer().notNull().default(0),
		total: integer().notNull(),
		couponCode: text().references(() => coupons.code),
		status: text({ enum: ['pending', 'paid', 'free', 'failed'] }).notNull(),
		provider: text(),
		providerRef: text(),
		accessUntil: timestamp({ withTimezone: true }),
		createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
		completedAt: timestamp({ withTimezone: true }),
		/** Set when the student turns auto-renewal off (a `paid` order renews until then). */
		renewCancelledAt: timestamp({ withTimezone: true }),
		/** The renewal reminder email went out (7 days before accessUntil). */
		renewalRemindedAt: timestamp({ withTimezone: true }),
		/** Orders placed together (one product each) share it, and one payment. */
		checkoutId: uuid()
	},
	(table) => [
		index().on(table.userId),
		index().on(table.checkoutId),
		index()
			.on(table.couponCode)
			.where(sql`${table.status} in ('paid', 'free')`)
	]
).enableRLS();

/** Today in Israel: the day the LLM quotas reset (midnight, not UTC). */
export const israelToday = sql`(now() at time zone 'Asia/Jerusalem')::date`;

/** LLM calls per user, day and activity, for the quotas in server/llmGuard.ts. */
export const llmUsage = pgTable(
	'llm_usage',
	{
		userId: uuid().notNull(),
		day: date().notNull().default(israelToday),
		/** An `Activity` of server/llmGuard.ts. */
		activity: text().notNull(),
		calls: integer().notNull().default(0)
	},
	(table) => [primaryKey({ columns: [table.userId, table.day, table.activity] })]
).enableRLS();

/** Each user's latest attempt per exam, for the 24h retake lock (server/examLock.ts). */
export const examAttempts = pgTable(
	'exam_attempts',
	{
		userId: uuid().notNull(),
		quizId: text().notNull(),
		/** The client's submit time (ms): the attempt's id. */
		attempt: bigint({ mode: 'number' }).notNull(),
		/** The attempt's graded parts, by part id (quiz/examParts): never graded twice. */
		grades: jsonb().$type<Record<string, PartVerdict>>().notNull().default({}),
		/** When its first part was graded: an attempt that never finished locks from here. */
		startedAt: timestamp({ withTimezone: true }),
		/** When every part it sent came back graded (the exam is done); the lock runs from here. */
		doneAt: timestamp({ withTimezone: true })
	},
	(table) => [primaryKey({ columns: [table.userId, table.quizId] })]
).enableRLS();

/** A COBE exam being taken (server/cobe.ts): where the student is, so any device continues it.
 *  The latest recording per set lives in the private `cobe-audio` bucket until grading. */
export const cobeSessions = pgTable(
	'cobe_sessions',
	{
		userId: uuid().notNull(),
		quizId: text().notNull(),
		/** The client's start time (ms): the attempt's id, as in exam_attempts. */
		attempt: bigint({ mode: 'number' }).notNull(),
		/** The server's clock for the 30 minutes. */
		startedAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
		state: jsonb().$type<CobeState>().notNull()
	},
	(table) => [primaryKey({ columns: [table.userId, table.quizId] })]
).enableRLS();

/** The student's progress, one row per synced localStorage key ($lib/progressSync). */
export const progress = pgTable(
	'progress',
	{
		userId: uuid().notNull(),
		key: text().notNull(),
		value: jsonb().notNull(),
		/** When it last changed on the device that wrote it (ms); newer-copy keys compare it. */
		at: bigint({ mode: 'number' }).notNull().default(0),
		updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow()
	},
	(table) => [primaryKey({ columns: [table.userId, table.key] })]
).enableRLS();

/** Web Push subscriptions for the daily practice reminder (one per device). */
export const pushSubscriptions = pgTable(
	'push_subscriptions',
	{
		endpoint: text().primaryKey(),
		userId: uuid().notNull(),
		p256dh: text().notNull(),
		auth: text().notNull(),
		/** Israel hour (0-23) the student chose for the reminder. */
		remindHour: smallint().notNull().default(17),
		/** Israel date of the last reminder sent: at most one a day. */
		lastSentDay: date(),
		createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
	},
	(table) => [index().on(table.userId)]
).enableRLS();

/** Staff kanban board of project tasks, on the ops app (ops/src/routes/kanban; drizzle/0025). */
export const kanbanTasks = pgTable('kanban_tasks', {
	id: uuid().primaryKey().defaultRandom(),
	title: text().notNull(),
	status: text({ enum: ['todo', 'doing', 'done'] })
		.notNull()
		.default('todo'),
	/** 1 = low, 2 = medium, 3 = high. */
	priority: integer().notNull().default(2),
	/** Who made it / it's assigned to; null = nobody yet. */
	assignee: text({ enum: ['yam', 'emil'] }),
	tags: text().array().notNull().default([]),
	createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp({ withTimezone: true }).notNull().defaultNow()
}).enableRLS();

/** The group lesson schedule, one row per lesson (staff edit it on /lessons). Each lesson has
 *  its own Daily room (server/daily.ts). A cancelled lesson stays, so it can be counted. */
export const lessons = pgTable('lessons', {
	id: uuid().primaryKey().defaultRandom(),
	startsAt: timestamp({ withTimezone: true }).notNull(),
	minutes: integer().notNull(),
	cancelled: boolean().notNull().default(false),
	/** A host closed it for everyone: nobody can join again. Past its window counts as over too. */
	ended: boolean().notNull().default(false),
	createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
}).enableRLS();

/** Staff costs dashboard (the separate ops/ app, ops.engup.co.il). Its own schema, not exposed by
 *  the Supabase API, read and written only by the restricted ops_app user (drizzle/0024). */
export const ops = pgSchema('ops');

/** One row per month: the latest daily snapshot of that month's costs (the last one = the month's record). */
export const opsSnapshots = ops
	.table('snapshots', {
		/** 'YYYY-MM'. */
		month: text().primaryKey(),
		takenAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
		report: jsonb().notNull(),
		/** Running usage counters at the month's first snapshot (set once), the base for usage deltas. */
		startCounters: jsonb().notNull()
	})
	.enableRLS();

/** Who paid what (split 50/50): a shared cost one partner paid, or a transfer between them. */
export const opsLedger = ops
	.table('ledger', {
		id: uuid().primaryKey().defaultRandom(),
		paidOn: date().notNull(),
		what: text().notNull(),
		amount: numeric({ precision: 12, scale: 2 }).notNull(),
		currency: text({ enum: ['ILS', 'USD', 'EUR'] }).notNull(),
		paidBy: text({ enum: ['yam', 'emil'] }).notNull(),
		transfer: boolean().notNull().default(false),
		createdBy: text().notNull(),
		createdAt: timestamp({ withTimezone: true }).notNull().defaultNow()
	})
	.enableRLS();
