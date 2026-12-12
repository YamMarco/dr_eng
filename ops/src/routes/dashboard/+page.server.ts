import { db } from '$lib/server/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	// ops.user_count(): non-staff accounts only (drizzle/0025).
	const users = await db()`select ops.user_count()::int as count`
		.then((rows) => rows[0].count as number)
		.catch(() => null);
	return { users };
};
