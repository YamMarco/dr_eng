import type { LayoutServerLoad } from './$types';

// null on /login (no staff yet): the layout shows no nav there.
export const load: LayoutServerLoad = ({ locals }) => ({ email: locals.user?.email ?? null });
