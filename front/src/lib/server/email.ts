// Our own emails, sent through Resend. Server only.
import { env } from '$env/dynamic/private';

/** `message` is Resend's email body (from, to, subject, html...). False when it wasn't sent. */
export async function sendEmail(message: Record<string, unknown>): Promise<boolean> {
	const res = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
		body: JSON.stringify(message),
		signal: AbortSignal.timeout(15_000)
	}).catch(() => null);
	return !!res?.ok;
}
