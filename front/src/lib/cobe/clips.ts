// Part C clips uploaded from the exam editor: the private `cobe-clips` bucket. Content keeps
// `/cobe-clips/<file>`; players get a short-lived link (the exam's session, or the editor).

export const CLIP_BUCKET = 'cobe-clips';
export const CLIP_PREFIX = `/${CLIP_BUCKET}/`;
/** The bucket's own limit too (migration). */
export const MAX_CLIP_BYTES = 50 * 1024 * 1024;

/** What may be uploaded, by kind: the clip, its captions, or audio to make captions from. */
export const CLIP_TYPES = {
	video: { 'video/mp4': 'mp4', 'video/webm': 'webm' },
	captions: { 'text/vtt': 'vtt' },
	audio: { 'audio/wav': 'wav' }
} as const satisfies Record<string, Record<string, string>>;
export type ClipKind = keyof typeof CLIP_TYPES;

/** A content path to a stored clip file: `/cobe-clips/clip-<id>.<ext>`. */
export const isStoredClip = (path: string | undefined): path is string =>
	!!path && /^\/cobe-clips\/(clip|tmp)-[a-z0-9-]{8,40}\.(mp4|webm|vtt|wav)$/.test(path);

/** The file's name in the bucket. */
export const clipObject = (path: string) => path.slice(CLIP_PREFIX.length);

/** Every stored file (clip, captions) an exam's screens point to. */
export function storedClipPaths(screens: { type: string; src?: string; captions?: string }[]) {
	return screens.flatMap((s) =>
		s.type === 'video' ? [s.src, s.captions].filter(isStoredClip) : []
	);
}
