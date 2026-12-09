import { redirect, type Handle } from '@sveltejs/kit';
import { current } from '$lib/server/session';

// Everything is staff-only except the login page and the snapshot job (which checks CRON_SECRET).
// Matched on route.id, never the raw path (an encoded path routes to the same page).
const PUBLIC_ROUTES = new Set(['/login', '/api/cron/snapshot']);

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = null;
	const id = event.route.id;
	if (!id || !PUBLIC_ROUTES.has(id)) {
		event.locals.user = await current(event.cookies);
		if (!event.locals.user) redirect(303, '/login');
	}
	const response = await resolve(event);
	// Money figures: never kept by the browser or a shared cache.
	response.headers.set('cache-control', 'no-store');
	return response;
};
