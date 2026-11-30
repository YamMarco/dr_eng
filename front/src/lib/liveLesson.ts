// The weekly group lesson: what /api/lessons answers, and the pure rules the home card, the
// lesson screen and the staff schedule use (join window, Israel time, calendar file).
// Shared by client and server.

/** One lesson: start (ISO) and length. `ended`: a host closed it for everyone. */
export type LessonSlot = { start: string; minutes: number; ended?: boolean };

/** A lesson as students see it on the calendar: a cancelled one stays, crossed out. */
export type CalendarLesson = LessonSlot & { cancelled: boolean; ended: boolean };

/** A row of the staff schedule (/lessons). */
export type ScheduledLesson = CalendarLesson & { id: string };

export type LessonsInfo =
	| { status: 'locked' }
	| {
			status: 'open';
			/** From about a month back to a few months ahead, earliest first. */
			lessons: CalendarLesson[];
			/** The latest lesson recording's start, if there is one (the link is asked apart). */
			recording: { start: string } | null;
	  };

/** What the lesson screen gets to join the call: the room, its pass, which lesson (its start) and
 *  whether this person hosts it (may close it for everyone). */
export type LessonJoin = { url: string; token: string; start: string; host: boolean };

/** How a teacher shows in the call: the mark comes first, so nobody can pass as one. */
export const teacherName = (name: string) => `🎓 מורה · ${name}`;

export const NAME_MIN = 2;
export const NAME_MAX = 30;
/** Letters (any script), spaces, apostrophe / geresh, dot and hyphen. */
export const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} '׳.-]*$/u;

/** Lesson lengths the staff can pick, and the longest series they can add at once. */
export const MINUTES_MIN = 15;
export const MINUTES_MAX = 180;
export const SERIES_MAX = 40;

/** The join button opens this long before the start, and stays until this long after the end. */
const EARLY_MS = 10 * 60_000;
const LATE_MS = 30 * 60_000;

const startOf = (slot: LessonSlot) => new Date(slot.start).getTime();
const endOf = (slot: LessonSlot) => startOf(slot) + slot.minutes * 60_000;

/** When the lesson's room opens and closes (ms): 10 minutes before the start, 30 after the end. */
export function joinWindow(slot: LessonSlot): { opens: number; closes: number } {
	return { opens: startOf(slot) - EARLY_MS, closes: endOf(slot) + LATE_MS };
}

/** Joinable now: inside the join window, and not closed by a host. */
export function joinOpen(slot: LessonSlot, now: number): boolean {
	const { opens, closes } = joinWindow(slot);
	return !slot.ended && now >= opens && now <= closes;
}

/** The first lesson still ahead or still joinable. */
export function nextSlot(slots: LessonSlot[], now: number): LessonSlot | null {
	return (
		slots
			.filter((slot) => !lessonOver(slot, now))
			.sort((a, b) => startOf(a) - startOf(b))[0] ?? null
	);
}

const ZONE = 'Asia/Jerusalem';
/** The Israel calendar day of a moment: 2026-11-12. */
export const dayKey = (time: number) =>
	new Date(time).toLocaleDateString('en-CA', { timeZone: ZONE });

/** The lessons on an Israel calendar day, earliest first. */
export function lessonsOn<T extends LessonSlot>(lessons: T[], day: string): T[] {
	return lessons
		.filter((lesson) => dayKey(startOf(lesson)) === day)
		.sort((a, b) => startOf(a) - startOf(b));
}

/** Start and end, Israel 24h: "18:00-19:00". */
export function lessonTimes(slot: LessonSlot): string {
	const hm = (time: number) => israelLocal(time).slice(11);
	return `${hm(startOf(slot))}-${hm(endOf(slot))}`;
}

/** What a calendar day holds: a lesson ahead, only ones that are over, or only cancelled. */
export type DayMark = 'lesson' | 'past' | 'cancelled' | null;

/** The mark for a day with these lessons. */
export function dayMark(lessons: CalendarLesson[], now: number): DayMark {
	const held = lessons.filter((lesson) => !lesson.cancelled);
	if (!lessons.length) return null;
	if (!held.length) return 'cancelled';
	return held.some((lesson) => !lessonOver(lesson, now)) ? 'lesson' : 'past';
}

/** Over: closed by a host, or past its join window. */
export const lessonOver = (slot: LessonSlot, now: number) =>
	slot.ended === true || now > joinWindow(slot).closes;

/** A month's grid, Sunday first: day keys, with null for the blanks before the 1st.
 *  `month` is 1-12. */
export function monthGrid(year: number, month: number): (string | null)[] {
	const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
	const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
	const two = (n: number) => String(n).padStart(2, '0');
	return [
		...Array<null>(first).fill(null),
		...Array.from({ length: days }, (_, i) => `${year}-${two(month)}-${two(i + 1)}`)
	];
}

/** A day key as the app writes it: 12/11/2026. */
export function dayLabel(day: string): string {
	const [year, month, date] = day.split('-').map(Number);
	return `${date}/${month}/${year}`;
}

/** "היום · 18:00", "מחר · 18:00", else "יום שלישי 12/11/2026 · 18:00" (Israel time). */
export function lessonWhen(
	start: string,
	now: number,
	words: { today: string; tomorrow: string }
): string {
	const date = new Date(start);
	const time = date.toLocaleTimeString('he-IL', {
		timeZone: ZONE,
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23'
	});
	const day = dayKey(date.getTime());
	if (day === dayKey(now)) return `${words.today} · ${time}`;
	if (day === dayKey(now + 86_400_000)) return `${words.tomorrow} · ${time}`;
	const weekday = date.toLocaleDateString('he-IL', { timeZone: ZONE, weekday: 'long' });
	const [year, month, dayOfMonth] = day.split('-').map(Number);
	return `${weekday} ${dayOfMonth}/${month}/${year} · ${time}`;
}

/** Israel wall-clock parts of a moment. */
function israelParts(time: number): Record<string, string> {
	return Object.fromEntries(
		new Intl.DateTimeFormat('en-GB', {
			timeZone: ZONE,
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
			hourCycle: 'h23'
		})
			.formatToParts(new Date(time))
			.map((p) => [p.type, p.value])
	);
}

/** Israel wall-clock time as iCalendar local time: 20261112T180000. */
function icsLocal(time: number): string {
	const parts = israelParts(time);
	return `${parts.year}${parts.month}${parts.day}T${parts.hour}${parts.minute}${parts.second}`;
}

/** Israel wall-clock time as a datetime-local value: 2026-11-12T18:00. */
export function israelLocal(time: number): string {
	const p = israelParts(time);
	return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** Israel date and time as the app writes them: { date: '12/11/2026', time: '18:00' }. */
export function israelDateTime(time: number): { date: string; time: string } {
	const [ymd, hm] = israelLocal(time).split('T');
	const [year, month, day] = ymd.split('-').map(Number);
	return { date: `${day}/${month}/${year}`, time: hm };
}

/** d/m/yyyy and H:mm (24h) typed by staff, as a datetime-local value; null when not a real
 *  date or time. */
export function parseDateTime(date: string, time: string): string | null {
	const d = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(date.trim());
	const t = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
	if (!d || !t) return null;
	const [day, month, year, hour, minute] = [...d.slice(1), ...t.slice(1)].map(Number);
	const check = new Date(Date.UTC(year, month - 1, day));
	if (check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return null;
	if (hour > 23 || minute > 59) return null;
	const two = (n: number) => String(n).padStart(2, '0');
	return `${year}-${two(month)}-${two(day)}T${two(hour)}:${two(minute)}`;
}

/** Israel's offset from UTC at a moment (ms). */
const israelOffset = (time: number) => Date.parse(israelLocal(time) + 'Z') - time;

/** The moment (ms) of an Israel wall-clock datetime-local value, whatever the device's zone. */
export function fromIsraelLocal(local: string): number {
	const wall = Date.parse(local + 'Z');
	const guess = wall - israelOffset(wall);
	// Near a DST switch the first guess can sit on the other side of it.
	return wall - israelOffset(guess);
}

/** The same Israel wall-clock time `weeks` weeks later (DST doesn't shift it). */
export function weeksLater(local: string, weeks: number): string {
	return new Date(Date.parse(local + 'Z') + weeks * 7 * 86_400_000).toISOString().slice(0, 16);
}

/** iCalendar text value: backslash, comma, semicolon and newline escaped. */
const icsText = (value: string) => value.replace(/[\\,;]/g, '\\$&').replace(/\n/g, '\\n');

/** A weekly calendar event from the next lesson, with a 30-minute alert. It links to the app,
 *  where the lesson opens. Israel time, so DST doesn't shift it. */
export function lessonCalendar(
	slot: LessonSlot,
	text: { title: string; note: string },
	appUrl: string
): string {
	const utc = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
	return [
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		'PRODID:-//EngUp//Lessons//HE',
		'BEGIN:VEVENT',
		`UID:group-lesson-${startOf(slot)}@engup.co.il`,
		`DTSTAMP:${utc}`,
		`DTSTART;TZID=${ZONE}:${icsLocal(startOf(slot))}`,
		`DTEND;TZID=${ZONE}:${icsLocal(endOf(slot))}`,
		'RRULE:FREQ=WEEKLY',
		`SUMMARY:${icsText(text.title)}`,
		`DESCRIPTION:${icsText(`${text.note} ${appUrl}`)}`,
		`URL:${appUrl}`,
		'BEGIN:VALARM',
		'TRIGGER:-PT30M',
		'ACTION:DISPLAY',
		`DESCRIPTION:${icsText(text.title)}`,
		'END:VALARM',
		'END:VEVENT',
		'END:VCALENDAR',
		''
	].join('\r\n');
}
