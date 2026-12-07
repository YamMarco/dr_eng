// The private `cobe-clips` bucket (Part C clips uploaded from the exam editor). Only the server
// touches it (secret key): staff upload through signed upload links, players get short-lived links.
import { error } from '@sveltejs/kit';
import { CLIP_BUCKET, clipObject, isStoredClip } from '$lib/cobe/clips';
import { adminClient } from './supabase';

/** Long enough for a 30-minute exam with a late start on the clip. */
const LINK_SECONDS = 60 * 60;

export function clipStorage() {
	const client = adminClient();
	if (!client) throw error(503, 'storage is not configured');
	return client.storage.from(CLIP_BUCKET);
}

/** Short-lived links to stored clip files, by content path (`/cobe-clips/<file>`). */
export async function signedClipUrls(paths: string[]): Promise<Record<string, string>> {
	const stored = [...new Set(paths.filter(isStoredClip))];
	if (!stored.length) return {};
	const { data } = await clipStorage().createSignedUrls(stored.map(clipObject), LINK_SECONDS);
	const urls: Record<string, string> = {};
	data?.forEach((d, i) => d.signedUrl && (urls[stored[i]] = d.signedUrl));
	return urls;
}
