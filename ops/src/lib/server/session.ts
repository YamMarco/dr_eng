// Sign-in for the dashboard: the app's own accounts (Supabase Auth), staff (role admin) only.
// The session lives in host-only, httpOnly cookies on ops.engup.co.il; every request re-checks
// the token with Supabase (so a signed-out or deleted account loses access at once) and the role.
import { createClient, type Session } from '@supabase/supabase-js';
import type { Cookies } from '@sveltejs/kit';
import { env } from '$env/dynamic/public';

/** Sign in again after this long, whatever the token refreshes say. */
const MAX_AGE_MS = 12 * 60 * 60 * 1000;
const ACCESS = '__Host-ops_at';
const REFRESH = '__Host-ops_rt';

function client() {
	const { PUBLIC_SUPABASE_URL: url, PUBLIC_SUPABASE_PUBLISHABLE_KEY: key } = env;
	if (!url || !key)
		throw new Error('PUBLIC_SUPABASE_URL / PUBLIC_SUPABASE_PUBLISHABLE_KEY not set');
	return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export type Staff = { id: string; email: string };

/** When the password was typed (the token's `amr`, which a refresh keeps), in ms. */
function signedInAt(accessToken: string): number {
	try {
		const payload = JSON.parse(Buffer.from(accessToken.split('.')[1], 'base64url').toString());
		const times = (payload.amr ?? []).map((a: { timestamp?: number }) => a.timestamp ?? 0);
		return Math.max(0, ...times) * 1000;
	} catch {
		return 0;
	}
}

/** The staff member behind the token, checked with Supabase; null if not valid or not staff. */
async function verify(accessToken: string): Promise<Staff | null> {
	const { data, error } = await client().auth.getUser(accessToken);
	if (error || !data.user) return null;
	// app_metadata is writable only with the secret key, so the role can be trusted.
	if (data.user.app_metadata?.role !== 'admin') return null;
	if (Date.now() - signedInAt(accessToken) > MAX_AGE_MS) return null;
	return { id: data.user.id, email: data.user.email ?? '' };
}

function store(cookies: Cookies, session: Session) {
	const opts = { path: '/', httpOnly: true, secure: true, sameSite: 'strict' as const };
	cookies.set(ACCESS, session.access_token, { ...opts, maxAge: MAX_AGE_MS / 1000 });
	cookies.set(REFRESH, session.refresh_token, { ...opts, maxAge: MAX_AGE_MS / 1000 });
}

export function clear(cookies: Cookies) {
	cookies.delete(ACCESS, { path: '/' });
	cookies.delete(REFRESH, { path: '/' });
}

/** The current staff member, refreshing an expired access token once. */
export async function current(cookies: Cookies): Promise<Staff | null> {
	const access = cookies.get(ACCESS);
	const refresh = cookies.get(REFRESH);
	if (!access || !refresh) return null;
	const staff = await verify(access);
	if (staff) return staff;
	const { data, error } = await client().auth.refreshSession({ refresh_token: refresh });
	const fresh = !error && data.session ? await verify(data.session.access_token) : null;
	if (!fresh || !data.session) {
		clear(cookies);
		return null;
	}
	store(cookies, data.session);
	return fresh;
}

export type LoginResult = 'ok' | 'wrong' | 'not-staff';

export async function signIn(
	cookies: Cookies,
	email: string,
	password: string,
	captchaToken: string | undefined
): Promise<LoginResult> {
	const supabase = client();
	const { data, error } = await supabase.auth.signInWithPassword({
		email,
		password,
		options: { captchaToken }
	});
	if (error || !data.session) return 'wrong';
	if (!(await verify(data.session.access_token))) {
		await supabase.auth.signOut(); // end the session we just opened
		return 'not-staff';
	}
	store(cookies, data.session);
	return 'ok';
}

/** Ends the session at Supabase too, not only in this browser. */
export async function signOut(cookies: Cookies) {
	const access = cookies.get(ACCESS);
	if (access) {
		const { PUBLIC_SUPABASE_URL: url, PUBLIC_SUPABASE_PUBLISHABLE_KEY: key } = env;
		await fetch(`${url}/auth/v1/logout?scope=local`, {
			method: 'POST',
			headers: { apikey: key ?? '', authorization: `Bearer ${access}` }
		}).catch(() => {});
	}
	clear(cookies);
}
