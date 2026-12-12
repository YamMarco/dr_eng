// The staff kanban board: input schemas and queries (table public.kanban_tasks, drizzle/0025).
import { z } from 'zod';
import { PEOPLE, STATUSES, TAGS_MAX, TAG_MAX, TITLE_MAX, type Task } from '$lib/kanban';
import { db } from './db';

const tags = z
	.array(z.string().trim().min(1).max(TAG_MAX))
	.max(TAGS_MAX)
	.transform((list) => [...new Set(list)]);

/** Every editable field; zod strips anything else. */
const taskFields = z.object({
	title: z.string().trim().min(1).max(TITLE_MAX),
	status: z.enum(STATUSES),
	priority: z.union([z.literal(1), z.literal(2), z.literal(3)]),
	assignee: z.enum(PEOPLE).nullable(),
	tags
});

export const NewTitle = taskFields.shape.title;
export const TaskId = z.uuid();
/** A change to some fields, sent as JSON in the form's `patch` field. */
export const TaskPatch = z
	.string()
	.max(10_000)
	.transform((raw, ctx) => {
		try {
			return JSON.parse(raw);
		} catch {
			ctx.addIssue({ code: 'custom', message: 'not JSON' });
			return z.NEVER;
		}
	})
	.pipe(taskFields.partial().refine((patch) => Object.keys(patch).length > 0));

type Row = Omit<Task, 'createdAt' | 'updatedAt'> & { created_at: Date; updated_at: Date };

const toTask = ({ created_at, updated_at, ...rest }: Row): Task => ({
	...rest,
	createdAt: created_at.toISOString(),
	updatedAt: updated_at.toISOString()
});

const COLUMNS = 'id, title, status, priority, assignee, tags, created_at, updated_at';

export async function listTasks(): Promise<Task[]> {
	const rows = await db().unsafe<Row[]>(
		`select ${COLUMNS} from public.kanban_tasks order by priority desc, created_at asc`
	);
	return rows.map(toTask);
}

export async function addTask(title: string): Promise<Task> {
	const [row] = await db().unsafe<Row[]>(
		`insert into public.kanban_tasks (title) values ($1) returning ${COLUMNS}`,
		[title]
	);
	return toTask(row);
}

/** False when there is no such task. */
export async function updateTask(id: string, patch: z.infer<typeof TaskPatch>): Promise<boolean> {
	const sql = db();
	const rows = await sql`
		update public.kanban_tasks set ${sql(patch)}, updated_at = now()
		where id = ${id} returning id`;
	return rows.length > 0;
}

export async function deleteTask(id: string) {
	await db()`delete from public.kanban_tasks where id = ${id}`;
}
