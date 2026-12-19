import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emilOwesYam, toIls, totalIls } from '../src/lib/money.ts';
import { monthOf, previousKey } from '../src/lib/server/month.ts';
import type { LedgerEntry, Line } from '../src/lib/types.ts';

const rates = { ILS: 1, USD: 3.5, EUR: 4 };

test('converts to shekels, or null without rates', () => {
	assert.equal(toIls(10, 'USD', rates), 35);
	assert.equal(toIls(10, 'ILS', null), 10);
	assert.equal(toIls(10, 'USD', null), null);
});

test('totals mixed currencies', () => {
	const lines: Line[] = [
		{ service: 'a', label: '', amount: 2, currency: 'USD', origin: 'billed' },
		{ service: 'b', label: '', amount: 3, currency: 'ILS', origin: 'manual' }
	];
	assert.equal(totalIls(lines, rates), 10);
	assert.equal(totalIls(lines, null), null);
});

test('split: shared cost credits half, transfer credits all', () => {
	const e = (paidBy: 'yam' | 'emil', amount: number, transfer = false): LedgerEntry => ({
		id: 'x',
		paidOn: '2026-12-01',
		what: 'x',
		amount,
		currency: 'ILS',
		paidBy,
		transfer
	});
	// The real seed: domain 94 by Yam, Emil returned 47, Gemini 15 by Yam.
	assert.equal(emilOwesYam([e('yam', 94), e('emil', 47, true), e('yam', 15)], rates), 7.5);
	assert.equal(emilOwesYam([e('emil', 20)], rates), -10);
});

test('months in UTC, across the year boundary', () => {
	const m = monthOf(new Date('2026-01-15T12:00:00Z'));
	assert.equal(m.key, '2026-01');
	assert.equal(m.end.toISOString(), '2026-02-01T00:00:00.000Z');
	assert.equal(previousKey('2026-01'), '2025-12');
});
