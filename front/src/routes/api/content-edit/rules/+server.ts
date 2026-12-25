// Rule settings above the screen (module > section > lesson): src/lib/content/rules.json.
// Same storage split as the other content-edit endpoints: disk in dev, a GitHub
// commit in production. The whole (small) file is replaced on save.
import { error, json } from '@sveltejs/kit';
import { z } from 'zod';
import { assertWriteUnlocked, checkAuth } from '$lib/content-edit/auth';
import { readContentFile, writeContentFile } from '$lib/server/contentFile';
import type { RequestHandler } from './$types';

const REL_PATH = 'src/lib/content/rules.json';

const rules = z.strictObject({
	llmGrade: z.boolean().optional(),
	llmFix: z.boolean().optional(),
	maxTypos: z.number().int().min(0).optional(),
	capitalIsError: z.boolean().optional(),
	autoCheck: z.boolean().optional(),
	rulesLock: z.boolean().optional()
});
const fileSchema = z.strictObject({
	modules: z.record(z.string(), rules),
	sections: z.record(z.string(), rules),
	lessons: z.record(z.string(), rules)
});

const serialize = (file: unknown) => JSON.stringify(file, null, '\t') + '\n';

export const GET: RequestHandler = async ({ locals }) => {
	if (!checkAuth(locals)) throw error(403, 'staff only');
	return json(JSON.parse(await readContentFile(REL_PATH)));
};

export const POST: RequestHandler = async ({ request, locals }) => {
	if (!checkAuth(locals)) throw error(403, 'staff only');
	assertWriteUnlocked(request);
	const parsed = fileSchema.safeParse(await request.json().catch(() => null));
	if (!parsed.success) throw error(400, parsed.error.issues[0]?.message ?? 'bad rules file');
	const { committed } = await writeContentFile(
		REL_PATH,
		() => serialize(parsed.data),
		'rule settings'
	);
	return json({ ok: true, committed });
};
