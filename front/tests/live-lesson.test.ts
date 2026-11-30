// The weekly group lesson: join window, next lesson, date label, Israel time, calendar file,
// name rule.
// Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	dayLabel,
	fromIsraelLocal,
	israelDateTime,
	israelLocal,
	joinOpen,
	joinWindow,
	lessonCalendar,
	lessonOver,
	lessonsOn,
	lessonTimes,
	lessonWhen,
	nextSlot,
	monthGrid,
	NAME_PATTERN,
	parseDateTime,
	teacherName,
	weeksLater
} from '../src/lib/liveLesson.ts';

// Thursday 12.11.2026, 18:00 Israel time (UTC+2 in November).
const slot = { start: '2026-11-12T16:00:00Z', minutes: 60 };
const at = (iso: string) => new Date(iso).getTime();
const words = { today: 'היום', tomorrow: 'מחר' };

test('join opens 10 minutes before and closes 30 minutes after the end', () => {
	assert.equal(joinOpen(slot, at('2026-11-12T15:49:00Z')), false);
	assert.equal(joinOpen(slot, at('2026-11-12T15:50:00Z')), true);
	assert.equal(joinOpen(slot, at('2026-11-12T17:30:00Z')), true);
	assert.equal(joinOpen(slot, at('2026-11-12T17:31:00Z')), false);
});

test('join window: the room opens and closes with the join button', () => {
	assert.deepEqual(joinWindow(slot), {
		opens: at('2026-11-12T15:50:00Z'),
		closes: at('2026-11-12T17:30:00Z')
	});
});

test('Israel wall-clock time round-trips, in winter and summer', () => {
	assert.equal(fromIsraelLocal('2026-11-12T18:00'), at('2026-11-12T16:00:00Z'));
	assert.equal(fromIsraelLocal('2026-07-02T18:00'), at('2026-07-02T15:00:00Z'));
	assert.equal(israelLocal(at('2026-11-12T16:00:00Z')), '2026-11-12T18:00');
	assert.equal(israelLocal(at('2026-07-02T15:00:00Z')), '2026-07-02T18:00');
});

test('staff dates: d/m/yyyy and 24h in, real dates only', () => {
	assert.equal(parseDateTime('12/11/2026', '18:00'), '2026-11-12T18:00');
	assert.equal(parseDateTime(' 2/3/2027 ', '9:05'), '2027-03-02T09:05');
	assert.equal(parseDateTime('31/2/2027', '18:00'), null);
	assert.equal(parseDateTime('12/11/26', '18:00'), null);
	assert.equal(parseDateTime('12/11/2026', '24:00'), null);
	assert.equal(parseDateTime('12/11/2026', '6pm'), null);
	assert.deepEqual(israelDateTime(at('2026-11-12T16:00:00Z')), {
		date: '12/11/2026',
		time: '18:00'
	});
});

test('a weekly series keeps the wall-clock time across a DST switch', () => {
	// Israel leaves DST on the last Sunday of October (25.10.2026).
	const first = '2026-10-22T18:00';
	assert.equal(weeksLater(first, 1), '2026-10-29T18:00');
	assert.equal(fromIsraelLocal(first), at('2026-10-22T15:00:00Z'));
	assert.equal(fromIsraelLocal(weeksLater(first, 1)), at('2026-10-29T16:00:00Z'));
});

test('next lesson: the earliest one still ahead or still joinable', () => {
	const later = { start: '2026-11-19T16:00:00Z', minutes: 60 };
	assert.equal(nextSlot([later, slot], at('2026-11-10T10:00:00Z')), slot);
	assert.equal(nextSlot([later, slot], at('2026-11-12T17:20:00Z')), slot);
	assert.equal(nextSlot([later, slot], at('2026-11-12T18:00:00Z')), later);
	assert.equal(nextSlot([slot], at('2026-11-13T00:00:00Z')), null);
});

test('date label in Israel time: today, tomorrow, else weekday and date', () => {
	assert.equal(lessonWhen(slot.start, at('2026-11-12T08:00:00Z'), words), 'היום · 18:00');
	assert.equal(lessonWhen(slot.start, at('2026-11-11T08:00:00Z'), words), 'מחר · 18:00');
	assert.equal(
		lessonWhen(slot.start, at('2026-11-09T08:00:00Z'), words),
		'יום חמישי 12/11/2026 · 18:00'
	);
	// 23:30 UTC on the 11th is already the 12th in Israel.
	assert.equal(lessonWhen(slot.start, at('2026-11-11T23:30:00Z'), words), 'היום · 18:00');
});

test('calendar: weekly, Israel wall-clock time, links to the app, text escaped', () => {
	const ics = lessonCalendar(slot, { title: 'שיעור, קבוצתי', note: 'נכנסים:' }, 'https://x.co/app');
	assert.match(ics, /DTSTART;TZID=Asia\/Jerusalem:20261112T180000\r\n/);
	assert.match(ics, /DTEND;TZID=Asia\/Jerusalem:20261112T190000\r\n/);
	assert.match(ics, /RRULE:FREQ=WEEKLY\r\n/);
	assert.match(ics, /SUMMARY:שיעור\\, קבוצתי\r\n/);
	assert.match(ics, /URL:https:\/\/x\.co\/app\r\n/);
});

test('lesson name: letters in any script, no symbols or links', () => {
	for (const ok of ['דנה כ.', 'Noa B', "ג'ורג'", 'אבו-סאלח', 'ליאור ש׳'])
		assert.ok(NAME_PATTERN.test(ok), ok);
	for (const bad of [' דנה', '.דנה', 'a@b.com', 'http://x', 'דנה 2', '<b>'])
		assert.ok(!NAME_PATTERN.test(bad), bad);
});

test('month grid: Sunday first, blanks before the 1st', () => {
	// 1/11/2026 is a Sunday; 1/10/2026 a Thursday.
	const november = monthGrid(2026, 11);
	assert.equal(november[0], '2026-11-01');
	assert.equal(november.length, 30);
	const october = monthGrid(2026, 10);
	assert.deepEqual(october.slice(0, 5), [null, null, null, null, '2026-10-01']);
	assert.equal(october.at(-1), '2026-10-31');
});

test('lessons on a day (Israel), their times, and when one is over', () => {
	const late = { start: '2026-11-11T22:30:00Z', minutes: 45 }; // 00:30 on the 12th in Israel
	assert.deepEqual(lessonsOn([slot, late], '2026-11-12'), [late, slot]);
	assert.deepEqual(lessonsOn([slot, late], '2026-11-11'), []);
	assert.equal(lessonTimes(slot), '18:00-19:00');
	assert.equal(lessonOver(slot, at('2026-11-12T17:30:00Z')), false);
	assert.equal(lessonOver(slot, at('2026-11-12T17:31:00Z')), true);
	assert.equal(dayLabel('2026-11-02'), '2/11/2026');
});

test('a lesson a host closed is over: no join, not next, even inside its window', () => {
	const during = at('2026-11-12T16:20:00Z');
	const closed = { ...slot, ended: true };
	assert.equal(joinOpen(closed, during), false);
	assert.equal(lessonOver(closed, during), true);
	const nextWeek = { start: '2026-11-19T16:00:00Z', minutes: 60 };
	assert.equal(nextSlot([closed, nextWeek], during), nextWeek);
	// Not closed: still joinable then.
	assert.equal(joinOpen(slot, during), true);
});

test('teacher mark: first, so a typed name can never imitate it', () => {
	assert.equal(teacherName('ד״ר הלון'), '🎓 מורה · ד״ר הלון');
	assert.equal(NAME_PATTERN.test(teacherName('דנה')), false);
});
