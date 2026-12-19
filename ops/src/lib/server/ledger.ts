import { z } from 'zod';
import type { LedgerEntry } from '$lib/types';
import { db } from './db';

export const NewEntry = z.object({
	paidOn: z.iso.date(),
	what: z.string().trim().min(1).max(200),
	amount: z.coerce.number().positive().max(1_000_000),
	currency: z.enum(['ILS', 'USD', 'EUR']),
	paidBy: z.enum(['yam', 'emil']),
	transfer: z.preprocess((v) => v === 'on' || v === true, z.boolean())
});

export const EntryId = z.uuid();

export async function entries(): Promise<LedgerEntry[]> {
	const rows = await db()`
		select id, paid_on::text, what, amount::float8 as amount, currency, paid_by, transfer
		from ops.ledger order by paid_on desc, created_at desc`;
	return rows.map((r) => ({
		id: r.id,
		paidOn: r.paid_on,
		what: r.what,
		amount: r.amount,
		currency: r.currency,
		paidBy: r.paid_by,
		transfer: r.transfer
	}));
}

export async function add(entry: z.infer<typeof NewEntry>, by: string) {
	await db()`
		insert into ops.ledger (paid_on, what, amount, currency, paid_by, transfer, created_by)
		values (${entry.paidOn}, ${entry.what}, ${entry.amount}, ${entry.currency}, ${entry.paidBy},
			${entry.transfer}, ${by})`;
}

export async function update(id: string, entry: z.infer<typeof NewEntry>) {
	await db()`
		update ops.ledger set paid_on = ${entry.paidOn}, what = ${entry.what}, amount = ${entry.amount},
			currency = ${entry.currency}, paid_by = ${entry.paidBy}, transfer = ${entry.transfer}
		where id = ${id}`;
}

export async function remove(id: string) {
	await db()`delete from ops.ledger where id = ${id}`;
}
