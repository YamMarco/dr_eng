// Daily (daily.co) video rooms for the group lessons (platform.md, "Group lessons"). One
// private room per lesson, open only around its time; a student gets in with a short-lived
// token we mint after checking their plan. Nothing to sync or revoke: no token, no entry.
// Off until DAILY_API_KEY is set.
import { createHash } from 'node:crypto';
import { env } from '$env/dynamic/private';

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

/** Creates the lesson's room, or updates its window if the lesson moved. Returns its URL. */
export async function ensureRoom(lessonId: string, opens: number, closes: number): Promise<string> {
	// No recording setting here: Daily refuses one without a card on file. The owner's token
	// carries it (joinToken).
	const properties = { nbf: seconds(opens), exp: seconds(closes), eject_at_room_exp: true };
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

/** A join token for one person, valid until the room closes. The id Daily sees is a hash. */
export async function joinToken(input: {
	lessonId: string;
	userId: string;
	name: string;
	owner: boolean;
	closes: number;
}): Promise<string> {
	const response = await daily('/meeting-tokens', {
		method: 'POST',
		body: JSON.stringify({
			properties: {
				room_name: roomName(input.lessonId),
				user_name: input.name,
				user_id: createHash('sha256').update(input.userId).digest('hex').slice(0, 20),
				is_owner: input.owner,
				exp: seconds(input.closes),
				eject_at_token_exp: true,
				...(input.owner ? { enable_recording: 'cloud' } : {})
			}
		})
	});
	if (!response.ok) throw new DailyError(response.status);
	return ((await response.json()) as { token: string }).token;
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
