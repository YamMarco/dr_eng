// Server only: reads and rewrites one content file for the staff editors. In dev that is the
// local disk; on the deployed site (no writable filesystem) a commit through the GitHub API.
import { dev } from '$app/environment';
import { env } from '$env/dynamic/private';
import { error } from '@sveltejs/kit';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { getGithubFile, putGithubFile } from './github';

const reason = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** `relPath` is relative to front/, e.g. "src/lib/content/rules.json". */
export async function readContentFile(relPath: string): Promise<string> {
	if (dev) return readFileSync(join(process.cwd(), relPath), 'utf8');
	try {
		return (await getGithubFile(`front/${relPath}`)).content;
	} catch (e) {
		// GitHub's reason (e.g. 401 = expired GITHUB_TOKEN) instead of an opaque 500.
		throw error(502, `GitHub read failed: ${reason(e)}`);
	}
}

/** Rewrites the file from its current content. `message` is the commit's. */
export async function writeContentFile(
	relPath: string,
	transform: (raw: string) => string | Promise<string>,
	message: string
): Promise<{ committed: boolean }> {
	if (dev) {
		const abs = join(process.cwd(), relPath);
		writeFileSync(abs, await transform(readFileSync(abs, 'utf8')));
		return { committed: false };
	}
	const githubPath = `front/${relPath}`;
	const prefix = env.CONTENT_EDIT_AUTHOR ? `[${env.CONTENT_EDIT_AUTHOR}] ` : '';
	let lastError: unknown;
	// One retry if another save landed in between and made our sha stale.
	for (let attempt = 0; attempt < 2; attempt++) {
		const { content, sha } = await getGithubFile(githubPath);
		const next = await transform(content);
		try {
			await putGithubFile(githubPath, next, sha, prefix + message);
			return { committed: true };
		} catch (e) {
			lastError = e;
			if (!String(e).includes('409')) break;
		}
	}
	throw error(502, `GitHub commit failed: ${reason(lastError)}`);
}
