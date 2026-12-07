// Replaces a lesson's `content` ({ lessonId, content }), merges a patch of
// changed/removed nodes into a lesson section ({ sectionId, upserts,
// deletes }), or merges a patch of changed/removed exams into a module's
// quiz-content file ({ examModuleId, upserts, deletes }), or merges changed/
// removed Hebrew titles by key into the locale file ({ titles: { upserts,
// deletes } }), or patches Module E words ({ wordDeckId, words } into a list
// file, { wordGlossesAr } into the Arabic meanings) — one save = one
// write/commit, however many screens/nodes changed since the last save.
// Untouched nodes pass through from the file's current content, not from the
// caller's copy, so a save never reverts someone else's already-committed
// changes to a different node. The result is re-serialised in the files'
// hand-written style (`emit`) and then run through Prettier so the on-disk
// diff stays small and lint-clean.
// - In dev: writes straight to the local file (fast, no password needed).
// - Elsewhere (the deployed site): requires a staff account (checkAuth) and
//   commits through the GitHub API instead — there's no writable local
//   filesystem in production. See src/lib/content-edit/README.md.
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { error, json } from '@sveltejs/kit';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import prettier from 'prettier';
import * as z from 'zod';
import { isRecord } from '$lib/storedJson';
import { getLesson } from '$lib/content';
import { assertWriteUnlocked, checkAuth } from '$lib/content-edit/auth';
import { getGithubFile, putGithubFile } from '$lib/server/github';
import {
	splitArrayHead,
	extractArrayLiteral,
	parseArrayLiteral,
	mergeById,
	emit
} from '$lib/content-edit/fileEmit';
import {
	patchGlosses,
	patchWordList,
	wordListFile,
	type WordPatch
} from '$lib/content-edit/wordsFile';
import { lessonContentSchema, lessonNodeSchema, quizNodeSchema } from '$lib/lesson-screens/schema';
import { cobeProblems } from '$lib/cobe/rules';
import type { QuizNode } from '$lib/quiz/types';
import type { RequestHandler } from './$types';

// One request either replaces a single lesson's `content` ({ lessonId,
// content }), merges a patch of changed/removed nodes into a lesson section
// ({ sectionId, upserts, deletes }), or merges a patch of changed/removed
// exams into a module's quiz-content file ({ examModuleId, upserts,
// deletes }) — each array-literal-shaped file (one lesson section, one
// module's exams) is patched the same way. Merging (rather than replacing
// the whole array) means a save only ever touches the nodes it actually
// changed: two people editing different nodes in the same file never stomp
// on each other, in the file or in git history.
type Body =
	| { wordDeckId: string; words: WordPatch[] }
	| { wordGlossesAr: Record<string, string> }
	| {
			titles: { upserts: Record<string, string>; deletes: string[] };
			lessonId?: undefined;
			sectionId?: undefined;
			examModuleId?: undefined;
			content?: undefined;
			upserts?: undefined;
			deletes?: undefined;
	  }
	| {
			lessonId: string;
			content: unknown;
			sectionId?: undefined;
			examModuleId?: undefined;
			upserts?: undefined;
			deletes?: undefined;
	  }
	| {
			sectionId: string;
			upserts: unknown[];
			deletes: string[];
			lessonId?: undefined;
			examModuleId?: undefined;
			content?: undefined;
	  }
	| {
			examModuleId: string;
			upserts: unknown[];
			deletes: string[];
			lessonId?: undefined;
			sectionId?: undefined;
			content?: undefined;
	  };

const MAX_TEXT = 400;
/** A save goes live as is: anything the app can't render is refused here (400). */
function assertValid(schema: z.ZodType, value: unknown, what: string) {
	const r = schema.safeParse(value);
	if (!r.success) {
		const issue = r.error.issues[0];
		throw error(400, `invalid ${what}: ${issue.message} at ${issue.path.join('.')}`);
	}
}

const isText = (v: unknown, required = true): v is string =>
	typeof v === 'string' && v.length <= MAX_TEXT && (!required || v.trim() !== '');

/** A section's lesson file: 'c-3' -> content/c/c-3.ts exporting c3Lessons;
 *  'cobe-1' -> content/cobe/cobe-1.ts exporting cobe1Lessons. */
function sectionFile(sectionId: string) {
	const match = /^([a-z]+)-(\d+)$/.exec(sectionId);
	if (!match) throw error(400, `bad section id: ${sectionId}`);
	const [, module, num] = match;
	return {
		relPath: `src/lib/content/${module}/${sectionId}.ts`,
		arrayName: `${module}${num}Lessons`
	};
}

export const POST: RequestHandler = async ({ request, locals }) => {
	if (!checkAuth(locals)) throw error(403, 'staff only');
	assertWriteUnlocked(request);

	const body = (await request.json().catch(() => null)) as Body | null;
	if (!isRecord(body)) throw error(400, 'expected a JSON object');

	// Which file, and how to transform its `= [ … ];` array literal.
	let relPath: string;
	let label: string;
	let transform: (raw: string) => string;

	if ('wordDeckId' in body) {
		const { wordDeckId, words } = body;
		if (!Array.isArray(words) || !words.length) throw error(400, 'missing words[]');
		for (const p of words)
			if (
				!isText(p?.id) ||
				!isText(p.defEn) ||
				!isText(p.he) ||
				!isText(p.exampleEn) ||
				!p.exampleEn.includes('**')
			)
				throw error(400, `bad word ${String(p?.id)}: definition, Hebrew and a **bold** example`);
		const file = wordListFile(wordDeckId);
		relPath = file.relPath;
		label = `words ${wordDeckId}`;
		transform = (raw) =>
			patchWordList(
				raw,
				file.arrayName,
				words.map(({ id, defEn, he, exampleEn }) => ({ id, defEn, he, exampleEn }))
			);
	} else if ('wordGlossesAr' in body) {
		const upserts = body.wordGlossesAr;
		if (!upserts || typeof upserts !== 'object') throw error(400, 'missing wordGlossesAr{}');
		for (const [id, value] of Object.entries(upserts))
			if (!/^[a-z-]+$/.test(id) || !isText(value, false)) throw error(400, `bad Arabic for ${id}`);
		relPath = 'src/lib/content/e/words.ar.ts';
		label = 'words (ar)';
		transform = (raw) => patchGlosses(raw, 'eGlossAr', upserts);
	} else if ('titles' in body) {
		const { upserts, deletes } = body.titles;
		if (!upserts || typeof upserts !== 'object' || !Array.isArray(deletes))
			throw error(400, 'missing titles.upserts{}/deletes[]');
		relPath = 'src/lib/i18n/locales/titles.he.ts';
		label = 'titles (he)';
		transform = (raw) => {
			const open = raw.indexOf('{', raw.indexOf('export const titlesHe'));
			const close = raw.lastIndexOf('}');
			if (open < 0 || close < open) throw error(500, 'could not locate titlesHe object in file');
			const fresh = parseArrayLiteral(`[${raw.slice(open, close + 1)}]`)[0] as Record<
				string,
				string
			>;
			for (const key of deletes) delete fresh[key];
			for (const [key, value] of Object.entries(upserts)) {
				if (typeof value !== 'string') throw error(400, `title for ${key} must be a string`);
				fresh[key] = value;
			}
			return `${raw.slice(0, open)}${JSON.stringify(fresh)}${raw.slice(close + 1)}`;
		};
	} else if (body.sectionId) {
		const { sectionId, upserts, deletes } = body;
		if (!Array.isArray(upserts) || !Array.isArray(deletes))
			throw error(400, 'missing upserts[]/deletes[]');
		assertValid(z.array(lessonNodeSchema), upserts, 'lesson');
		assertValid(z.array(z.string()), deletes, 'deletes');
		const file = sectionFile(sectionId);
		relPath = file.relPath;
		label = `section ${sectionId}`;
		transform = (raw) => {
			const head = splitArrayHead(raw, file.arrayName);
			const { arrayText, tail } = extractArrayLiteral(raw, head);
			const fresh = parseArrayLiteral(arrayText);
			const merged = mergeById(fresh, upserts, deletes);
			return `${head}${emit(merged, 0)}${tail}`;
		};
	} else if (body.examModuleId) {
		const { examModuleId, upserts, deletes } = body;
		if (!/^[a-z]+$/.test(examModuleId)) throw error(400, `bad exam module id: ${examModuleId}`);
		if (!Array.isArray(upserts) || !Array.isArray(deletes))
			throw error(400, 'missing upserts[]/deletes[]');
		assertValid(z.array(quizNodeSchema), upserts, 'exam');
		assertValid(z.array(z.string()), deletes, 'deletes');
		// A published COBE exam keeps the official structure (drafts may not, yet).
		if (examModuleId === 'cobe')
			for (const quiz of upserts as QuizNode[]) {
				const problem = quiz.draft ? undefined : cobeProblems(quiz)[0];
				if (problem) throw error(400, `${quiz.id}: ${problem.message}`);
			}
		relPath = `src/lib/quiz/${examModuleId}/index.ts`;
		label = `exams (${examModuleId})`;
		transform = (raw) => {
			const head = splitArrayHead(raw, `${examModuleId}Quizzes`);
			const { arrayText, tail } = extractArrayLiteral(raw, head);
			const fresh = parseArrayLiteral(arrayText);
			const merged = mergeById(fresh, upserts, deletes);
			return `${head}${emit(merged, 0)}${tail}`;
		};
	} else {
		const { lessonId, content } = body;
		if (!lessonId || !content) throw error(400, 'missing lessonId/content');
		assertValid(lessonContentSchema, content, 'lesson content');
		const meta = getLesson(lessonId);
		if (!meta) throw error(404, `unknown lesson: ${lessonId}`);
		const file = sectionFile(meta.section);
		relPath = file.relPath;
		label = lessonId;
		transform = (raw) => {
			const head = splitArrayHead(raw, file.arrayName);
			const { arrayText, tail } = extractArrayLiteral(raw, head);
			const lessons = parseArrayLiteral(arrayText);
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const lesson = lessons.find((l: any) => l.id === lessonId);
			if (!lesson) throw error(404, `lesson ${lessonId} not found in ${relPath}`);
			lesson.content = content;
			return `${head}${emit(lessons, 0)}${tail}`;
		};
	}

	// `emit` gets it into house style; Prettier makes it exact (quotes, final
	// line-width calls, trailing commas) so a save never trips `npm run lint`.
	const prettierCfg = await prettier.resolveConfig(join(process.cwd(), relPath)).catch(() => null);
	const rewrite = async (raw: string) =>
		prettier.format(transform(raw), { ...(prettierCfg ?? {}), parser: 'typescript' });

	if (dev) {
		const abs = join(process.cwd(), relPath);
		writeFileSync(abs, await rewrite(readFileSync(abs, 'utf8')));
		return json({ ok: true, file: relPath, committed: false });
	}

	// Production: read -> replace -> commit via the GitHub API. One retry if
	// another save landed in between and made our sha stale.
	const githubPath = `front/${relPath}`;
	let lastError: unknown;
	for (let attempt = 0; attempt < 2; attempt++) {
		const { content: raw, sha } = await getGithubFile(githubPath);
		const next = await rewrite(raw);
		try {
			const author = env.CONTENT_EDIT_AUTHOR;
			const prefix = author ? `[${author}] ` : '';
			await putGithubFile(githubPath, next, sha, `${prefix}content-edit: ${label}`);
			return json({ ok: true, file: relPath, committed: true });
		} catch (e) {
			lastError = e;
			if (!String(e).includes('409')) break;
			// else: stale sha, loop and retry once with a fresh fetch
		}
	}
	throw error(
		502,
		`GitHub commit failed: ${lastError instanceof Error ? lastError.message : String(lastError)}`
	);
};
