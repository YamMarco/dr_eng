// The staff panel's nav. External tools stay in the student app (they need its content or
// are shared with teachers) and open there in a new tab, still guarded by the admin role.
const APP = 'https://www.engup.co.il';

export const NAV = [
	{ label: 'עלויות', href: '/', external: false },
	{ label: 'לוח בקרה', href: '/dashboard', external: false },
	{ label: 'לוח משימות', href: '/kanban', external: false },
	{ label: 'לוח שיעורים', href: `${APP}/lessons`, external: true },
	{ label: 'תמונות מילים', href: `${APP}/vocab-images`, external: true }
] as const;
