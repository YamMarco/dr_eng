// Part C clip files from the exam editor (api/content-edit/clip): upload straight to the private
// bucket through a signed link, play through short-lived links, make captions from the audio.
// Detachable — part of src/lib/content-edit/.
import { apiFetch } from '$lib/api';
import { MAX_CLIP_BYTES, type ClipKind } from '$lib/cobe/clips';

async function call<T>(path: string, init?: RequestInit): Promise<T> {
	const res = await apiFetch(path, init);
	if (!res.ok) throw new Error((await res.text()) || `${res.status}`);
	return res.json();
}

const postJson = (body: unknown): RequestInit => ({
	method: 'POST',
	headers: { 'content-type': 'application/json' },
	body: JSON.stringify(body)
});

/** Uploads a file; returns its content path (`/cobe-clips/<file>`). */
export async function uploadClipFile(
	file: Blob,
	kind: ClipKind,
	onProgress?: (fraction: number) => void
): Promise<string> {
	if (file.size > MAX_CLIP_BYTES) throw new Error('הקובץ גדול מ-50MB');
	const { path, url } = await call<{ path: string; url: string }>(
		'/api/content-edit/clip',
		postJson({ kind, type: file.type, size: file.size })
	);
	// XHR, not fetch: it reports upload progress.
	await new Promise<void>((resolve, reject) => {
		const xhr = new XMLHttpRequest();
		xhr.open('PUT', url);
		xhr.setRequestHeader('content-type', file.type);
		xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total);
		xhr.onload = () =>
			xhr.status < 300 ? resolve() : reject(new Error(`ההעלאה נכשלה (${xhr.status})`));
		xhr.onerror = () => reject(new Error('ההעלאה נכשלה (רשת)'));
		xhr.send(file);
	});
	return path;
}

/** Short-lived links to stored files, by content path. */
export function clipLinks(paths: string[]): Promise<Record<string, string>> {
	const q = paths.map((p) => `path=${encodeURIComponent(p)}`).join('&');
	return call(`/api/content-edit/clip?${q}`);
}

/** Captions for a stored clip: its audio (16 kHz mono WAV) is transcribed on the server. */
export async function makeCaptions(clipPath: string): Promise<string> {
	const link = (await clipLinks([clipPath]))[clipPath];
	if (!link) throw new Error('הקליפ לא נמצא');
	const video = await (await fetch(link)).arrayBuffer();
	// Decoding in an offline context resamples to its rate.
	const decoded = await new OfflineAudioContext(1, 1, 16_000).decodeAudioData(video);
	const audio = await uploadClipFile(wav(decoded), 'audio');
	return (await call<{ path: string }>('/api/content-edit/clip/captions', postJson({ audio })))
		.path;
}

/** Mono 16-bit PCM WAV (channels averaged). */
function wav(buffer: AudioBuffer): Blob {
	const n = buffer.length;
	const channels = Array.from({ length: buffer.numberOfChannels }, (_, c) =>
		buffer.getChannelData(c)
	);
	const view = new DataView(new ArrayBuffer(44 + n * 2));
	const text = (at: number, s: string) =>
		[...s].forEach((ch, i) => view.setUint8(at + i, ch.charCodeAt(0)));
	text(0, 'RIFF');
	view.setUint32(4, 36 + n * 2, true);
	text(8, 'WAVEfmt ');
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true); // PCM
	view.setUint16(22, 1, true); // mono
	view.setUint32(24, buffer.sampleRate, true);
	view.setUint32(28, buffer.sampleRate * 2, true);
	view.setUint16(32, 2, true);
	view.setUint16(34, 16, true);
	text(36, 'data');
	view.setUint32(40, n * 2, true);
	for (let i = 0; i < n; i++) {
		let sum = 0;
		for (const ch of channels) sum += ch[i];
		const v = Math.max(-1, Math.min(1, sum / channels.length));
		view.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true);
	}
	return new Blob([view], { type: 'audio/wav' });
}
