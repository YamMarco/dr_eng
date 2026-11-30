// Client actions shared by home's lesson card and the lessons screen.
import { apiFetch } from '$lib/api';
import { lessonCalendar, type LessonSlot } from '$lib/liveLesson';

/** Opens the latest recording in a new tab. The link is short-lived, so it's asked on click;
 *  the tab opens first, inside the click, so it isn't blocked as a popup. False on failure. */
export async function openLatestRecording(): Promise<boolean> {
	const tab = window.open('', '_blank');
	if (tab) tab.opener = null;
	const response = await apiFetch('/api/lessons/recording').catch(() => null);
	const url = response?.ok ? ((await response.json()) as { url: string }).url : null;
	if (url && tab) {
		tab.location.href = url;
		return true;
	}
	tab?.close();
	return false;
}

/** A weekly event in the student's calendar (.ics), linking back to the app. */
export function downloadLessonCalendar(slot: LessonSlot, text: { title: string; note: string }) {
	const appUrl = `${import.meta.env.VITE_API_BASE || location.origin}/app/lessons`;
	const ics = lessonCalendar(slot, text, appUrl);
	const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
	const link = document.createElement('a');
	link.href = url;
	link.download = 'engup-lesson.ics';
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}
