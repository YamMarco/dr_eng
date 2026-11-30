// Daily (daily.co) video rooms for the group lessons (platform.md, "Group lessons"). One
// private room per lesson, open only around its time; a student gets in with a short-lived
// token we mint after checking their plan. Nothing to sync or revoke: no token, no entry.
// Off until DAILY_API_KEY is set.
import { createHash } from 'node:crypto';
import { env } from '$env/dynamic/private';
import { teacherName } from '$lib/liveLesson';

export const dailyEnabled = Boolean(env.DAILY_API_KEY);

const API = 'https://api.daily.co/v1';
const TIMEOUT_MS = 8000;

export class DailyError extends Error {
	constructor(readonly status: number) {
		super(`daily ${status}`);
	}
}

function daily(path: string, init: RequestInit = {}): Promise<Response> {
	const headers = new Headers(init.headers);
	headers.set('Authorization', `Bearer ${env.DAILY_API_KEY}`);
	if (init.body) headers.set('Content-Type', 'application/json');
	return fetch(API + path, { ...init, headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
}

export const roomName = (lessonId: string) => `lesson-${lessonId}`;

/** Unix seconds. */
const seconds = (ms: number) => Math.floor(ms / 1000);

/** Creates the lesson's room, or updates its window if the lesson moved. Returns its URL.
 *  Everyone starts with the mic and camera off; a waiting room (knocking) for students; the
 *  people list, where hosts mute, remove and let people in. Recording rides on the host's
 *  token. */
export async function ensureRoom(lessonId: string, opens: number, closes: number): Promise<string> {
	const properties = {
		nbf: seconds(opens),
		exp: seconds(closes),
		eject_at_room_exp: true,
		start_audio_off: true,
		start_video_off: true,
		enable_knocking: true,
		enable_people_ui: true
	};
	const name = roomName(lessonId);
	let response = await daily(`/rooms/${name}`, {
		method: 'POST',
		body: JSON.stringify({ properties })
	});
	if (response.status === 404)
		response = await daily('/rooms', {
			method: 'POST',
			body: JSON.stringify({ name, privacy: 'private', properties })
		});
	if (!response.ok) throw new DailyError(response.status);
	return ((await response.json()) as { url: string }).url;
}

/** A join token for one person, valid until the room closes. The id Daily sees is a hash.
 *  A host (staff or teacher) owns the room: straight in, mutes and removes people, lets them
 *  in, shares the screen, records. A teacher's name carries the teacher mark. A student
 *  knocks and waits to be let in, and can't share the screen. */
export async function joinToken(input: {
	lessonId: string;
	userId: string;
	name: string;
	host: boolean;
	teacher: boolean;
	closes: number;
}): Promise<string> {
	const response = await daily('/meeting-tokens', {
		method: 'POST',
		body: JSON.stringify({
			properties: {
				room_name: roomName(input.lessonId),
				user_name: input.teacher ? teacherName(input.name) : input.name,
				user_id: createHash('sha256').update(input.userId).digest('hex').slice(0, 20),
				is_owner: input.host,
				exp: seconds(input.closes),
				eject_at_token_exp: true,
				...(input.host
					? { enable_recording: 'cloud' }
					: { knocking: true, enable_screenshare: false })
			}
		})
	});
	if (!response.ok) throw new DailyError(response.status);
	return ((await response.json()) as { token: string }).token;
}

/** Daily refuses a room closing time that isn't in the future. */
const CLOSE_SOON_MS = 10_000;

/** Closes the lesson's room: its closing time moves to a few seconds from now (Daily then
 *  removes whoever is left, the waiting room too), and everyone in the call is removed at once. */
export async function endCall(lessonId: string): Promise<void> {
	const closed = await daily(`/rooms/${roomName(lessonId)}`, {
		method: 'POST',
		body: JSON.stringify({ properties: { exp: seconds(Date.now() + CLOSE_SOON_MS) } })
	});
	// No room yet: nobody to remove.
	if (closed.status === 404) return;
	if (!closed.ok) throw new DailyError(closed.status);
	const presence = await daily(`/rooms/${roomName(lessonId)}/presence`);
	if (!presence.ok) throw new DailyError(presence.status);
	const { data } = (await presence.json()) as { data: { id: string }[] };
	// Daily takes up to 100 ids a call.
	for (let i = 0; i < data.length; i += 100) {
		const response = await daily(`/rooms/${roomName(lessonId)}/eject`, {
			method: 'POST',
			body: JSON.stringify({ ids: data.slice(i, i + 100).map((p) => p.id) })
		});
		// 404: the call ended meanwhile, nobody left to remove.
		if (!response.ok && response.status !== 404) throw new DailyError(response.status);
	}
}

type Recording = { id: string; room_name: string; start_ts: number; status: string };

/** The latest finished recording changes rarely: one Daily read per instance per 5 min. */
const CACHE_MS = 5 * 60_000;
let cache: { at: number; recording: { id: string; start: string } | null } | null = null;

/** The account's latest finished lesson recording, if the teacher recorded one. */
export async function latestRecording(): Promise<{ id: string; start: string } | null> {
	if (cache && Date.now() - cache.at < CACHE_MS) return cache.recording;
	const response = await daily('/recordings?limit=10');
	if (!response.ok) throw new DailyError(response.status);
	const { data } = (await response.json()) as { data: Recording[] };
	const latest = data.find((r) => r.status === 'finished' && r.room_name.startsWith('lesson-'));
	const recording = latest
		? { id: latest.id, start: new Date(latest.start_ts * 1000).toISOString() }
		: null;
	cache = { at: Date.now(), recording };
	return recording;
}

/** A link to watch a recording, valid for an hour. */
export async function recordingLink(id: string): Promise<string> {
	const response = await daily(`/recordings/${encodeURIComponent(id)}/access-link`);
	if (!response.ok) throw new DailyError(response.status);
	return ((await response.json()) as { download_link: string }).download_link;
}
