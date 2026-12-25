// A student's feedback report (the "משוב" sheet): emailed to support@ via Resend, with the
// page URL, the lesson screen and an optional screenshot. Nothing is stored. Signed-in only,
// with an in-memory limit per user (per instance: it stops loops and casual flooding, not a
// determined script; Resend's own daily quota is the backstop).
import { rateLimiter } from '$lib/server/rateLimit';
import { sendEmail } from '$lib/server/email';
import { env } from '$env/dynamic/private';
import { error, json } from '@sveltejs/kit';
import { z } from 'zod';
import { feedbackHtml, feedbackSubject } from '$lib/server/feedbackEmail';
import type { RequestHandler } from './$types';

const WINDOW_MS = 60 * 60_000;
const PER_WINDOW = 5;
const TO = 'support@engup.co.il';
const FROM = 'EngUp <team@engup.co.il>';
const JPEG_PREFIX = 'data:image/jpeg;base64,';

const body = z.object({
	message: z.string().trim().max(2000),
	url: z.url().max(500),
	screen: z.string().max(200),
	viewport: z.string().max(40),
	language: z.string().max(10),
	// ~1.5 MB of JPEG; the client sends at most 1280 px wide.
	screenshot: z
		.string()
		.max(2_000_000)
		.regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/)
		.optional()
});

/** Records this report unless the user already sent PER_WINDOW in the last hour. */
const allowed = rateLimiter(WINDOW_MS, PER_WINDOW);

export const POST: RequestHandler = async ({ request, locals }) => {
	if (!locals.userId) error(401, 'sign in required');
	if (!env.RESEND_API_KEY) error(503, 'feedback is off');
	const parsed = body.safeParse(await request.json().catch(() => null));
	if (!parsed.success) error(400, 'invalid');
	const report = parsed.data;
	if (!report.message && !report.screenshot) error(400, 'empty');

	if (!allowed(locals.userId)) return json({ error: 'limit' }, { status: 429 });

	const email = {
		...report,
		userId: locals.userId,
		email: locals.email,
		userAgent: (request.headers.get('user-agent') ?? '').slice(0, 300),
		screenshot: !!report.screenshot
	};
	const sentOk = await sendEmail({
		from: FROM,
		to: [TO],
		reply_to: locals.email ? [locals.email] : undefined,
		subject: feedbackSubject(email),
		html: feedbackHtml(email, new Date()),
		attachments: report.screenshot
			? [
					{
						filename: 'screenshot.jpg',
						content: report.screenshot.slice(JPEG_PREFIX.length),
						content_id: 'screenshot'
					}
				]
			: undefined
	});
	if (!sentOk) error(502, 'send failed');
	return json({ ok: true });
};
