import { fail, redirect } from '@sveltejs/kit';
import { add, entries, NewEntry } from '$lib/server/ledger';
import { buildReport, history } from '$lib/server/report';
import { signOut } from '$lib/server/session';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const [report, past, ledger] = await Promise.all([
		buildReport(),
		history().catch(() => null),
		entries().catch(() => null)
	]);
	return { email: locals.user?.email ?? '', report, past, ledger };
};

export const actions: Actions = {
	// Hooks already require staff here; checked again in the action itself.
	add: async ({ request, locals }) => {
		if (!locals.user) redirect(303, '/login');
		const entry = NewEntry.safeParse(Object.fromEntries(await request.formData()));
		if (!entry.success) return fail(400, { addError: true });
		await add(entry.data, locals.user.email);
		return { added: true };
	},
	logout: async ({ cookies }) => {
		await signOut(cookies);
		redirect(303, '/login');
	}
};
