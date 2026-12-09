import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { current, signIn } from '$lib/server/session';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
	if (await current(cookies)) redirect(303, '/');
};

const Form = z.object({
	email: z.email().max(200),
	password: z.string().min(1).max(200),
	'cf-turnstile-response': z.string().max(4000).optional()
});

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form = Form.safeParse(Object.fromEntries(await request.formData()));
		if (!form.success) return fail(400, { error: 'wrong' as const, email: '' });
		const { email, password } = form.data;
		const result = await signIn(cookies, email, password, form.data['cf-turnstile-response']);
		// Same answer for a wrong password and a non-staff account: no hint which emails are staff.
		if (result !== 'ok') return fail(401, { error: 'wrong' as const, email });
		redirect(303, '/');
	}
};
