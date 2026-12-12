import { error, fail, redirect } from '@sveltejs/kit';
import {
	addTask,
	deleteTask,
	listTasks,
	NewTitle,
	TaskId,
	TaskPatch,
	updateTask
} from '$lib/server/kanban';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ tasks: await listTasks() });

/** Hooks already require staff; checked again in each action. */
async function fields(request: Request, locals: App.Locals) {
	if (!locals.user) redirect(303, '/login');
	return request.formData();
}

function id(form: FormData): string {
	const parsed = TaskId.safeParse(form.get('id'));
	if (!parsed.success) error(404, 'no such task');
	return parsed.data;
}

export const actions: Actions = {
	add: async ({ request, locals }) => {
		const title = NewTitle.safeParse((await fields(request, locals)).get('title'));
		if (!title.success) return fail(400);
		return { task: await addTask(title.data) };
	},
	update: async ({ request, locals }) => {
		const form = await fields(request, locals);
		const patch = TaskPatch.safeParse(form.get('patch'));
		if (!patch.success) return fail(400);
		if (!(await updateTask(id(form), patch.data))) error(404, 'no such task');
	},
	remove: async ({ request, locals }) => {
		await deleteTask(id(await fields(request, locals)));
	}
};
