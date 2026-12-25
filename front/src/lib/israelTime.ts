// Israel's calendar, the one the app keeps dates in, whatever the device's zone.
export const ZONE = 'Asia/Jerusalem';

/** The Israel calendar day of a moment: 2026-11-12. */
export const israelDayKey = (time: number) =>
	new Date(time).toLocaleDateString('en-CA', { timeZone: ZONE });

/** A moment's Israel date as the app writes it: 12/11/2026. */
export const formatDay = (at: Date | string) =>
	new Intl.DateTimeFormat('en-GB', {
		timeZone: ZONE,
		day: 'numeric',
		month: 'numeric',
		year: 'numeric'
	}).format(new Date(at));
