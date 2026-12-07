// Color theming for the continuous lesson path (see
// routes/.../lessons/+page.svelte).

export type SectionTheme = {
	/** Node circle background + text when unlocked. */
	node: string;
	/** The node's own fill, as a CSS var — the .puck-3d lip color (--puck-lip)
	 *  for an unlocked node, matching `node`'s Tailwind shade. */
	nodeFace: string;
	/** Darker shade for the .puck-3d ring/border (--puck-border) under an
	 *  unlocked node. */
	nodeShadow: string;
	/** Soft pastel background + text — completed nodes, and reused as a
	 *  module/unit identity chip elsewhere. */
	soft: string;
};

// Chapters are told apart by hue: sage first (the brand), then calm sky, plum, clay and
// iris from the theme tokens, so dark mode follows on its own. They repeat after five.
const PALETTE: SectionTheme[] = [
	{
		node: 'bg-brand text-white',
		nodeFace: 'var(--color-brand)',
		nodeShadow: 'var(--color-brand-deep)',
		soft: 'bg-brand-soft text-brand-dark'
	},
	{
		node: 'bg-sky text-white',
		nodeFace: 'var(--color-sky)',
		nodeShadow: 'var(--color-sky-deep)',
		soft: 'bg-sky-soft text-sky-ink'
	},
	{
		node: 'bg-plum text-white',
		nodeFace: 'var(--color-plum)',
		nodeShadow: 'var(--color-plum-deep)',
		soft: 'bg-plum-soft text-plum-ink'
	},
	{
		node: 'bg-clay text-white',
		nodeFace: 'var(--color-clay)',
		nodeShadow: 'var(--color-clay-deep)',
		soft: 'bg-clay-soft text-clay-ink'
	},
	{
		node: 'bg-iris text-white',
		nodeFace: 'var(--color-iris)',
		nodeShadow: 'var(--color-iris-deep)',
		soft: 'bg-iris-soft text-iris-ink'
	}
];

export function themeForSectionIndex(index: number): SectionTheme {
	return PALETTE[index % PALETTE.length];
}
