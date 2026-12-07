// Part C clip files for the exam editor (staff), in the private `cobe-clips` bucket.
// POST { kind, type, size }: a signed upload link; the browser uploads the file straight to the
// bucket (too big for a function request). GET ?path=…: short-lived links to play stored files.
import { error, json } from '@sveltejs/kit';
import { z } from 'zod';
import { checkAuth } from '$lib/content-edit/auth';
import { jsonBody } from '$lib/server/llmRoute';
import { CLIP_PREFIX, CLIP_TYPES, MAX_CLIP_BYTES, isStoredClip } from '$lib/cobe/clips';
import { clipStorage, signedClipUrls } from '$lib/server/cobeClips';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, locals }) => {
	if (!checkAuth(locals)) throw error(403, 'staff only');
	const req = await jsonBody(
		request,
		z.object({
			kind: z.enum(['video', 'captions', 'audio']),
			type: z.string().max(40),
			size: z.number().int().positive().max(MAX_CLIP_BYTES)
		})
	);
	const ext = (CLIP_TYPES[req.kind] as Record<string, string>)[req.type];
	if (!ext) throw error(415, `unsupported ${req.kind} type`);
	// Audio is only a step to captions: a temp file, deleted once transcribed.
	const name = `${req.kind === 'audio' ? 'tmp' : 'clip'}-${crypto.randomUUID()}.${ext}`;
	const { data, error: e } = await clipStorage().createSignedUploadUrl(name);
	if (e || !data) throw error(502, `upload link failed: ${e?.message}`);
	return json({ path: `${CLIP_PREFIX}${name}`, url: data.signedUrl });
};

export const GET: RequestHandler = async ({ url, locals }) => {
	if (!checkAuth(locals)) throw error(403, 'staff only');
	const paths = url.searchParams.getAll('path').slice(0, 10);
	if (!paths.every(isStoredClip)) throw error(400, 'bad path');
	return json(await signedClipUrls(paths));
};
