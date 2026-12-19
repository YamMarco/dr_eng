import { fail, redirect } from '@sveltejs/kit';
import { add, entries, EntryId, NewEntry, remove, update } from '$lib/server/ledger';
import { buildReport, history } from '$lib/server/report';
import { signOut } from '$lib/server/session';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [report, past, ledger] = await Promise.all([
		buildReport(),
		history().catch(() => null),
		entries().catch(() => null)
	]);
	return { report, past, ledger };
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
	edit: async ({ request, locals }) => {
		if (!locals.user) redirect(303, '/login');
		const raw = Object.fromEntries(await request.formData());
		const id = EntryId.safeParse(raw.id);
		const entry = NewEntry.safeParse(raw);
		if (!id.success || !entry.success) return fail(400, { editError: raw.id as string });
		await update(id.data, entry.data);
		return { edited: true };
	},
	remove: async ({ request, locals }) => {
		if (!locals.user) redirect(303, '/login');
		const id = EntryId.safeParse((await request.formData()).get('id'));
		if (!id.success) return fail(400, { editError: '' });
		await remove(id.data);
		return { removed: true };
	},
	logout: async ({ cookies }) => {
		await signOut(cookies);
		redirect(303, '/login');
	}
};
