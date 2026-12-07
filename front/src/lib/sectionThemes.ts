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

// One accent (docs/design-guide.md): every section's nodes are sage, from the theme
// tokens, so dark mode follows on its own. Sections are told apart by their divider.
const PALETTE: SectionTheme[] = [
	{
		node: 'bg-brand text-white',
		nodeFace: 'var(--color-brand)',
		nodeShadow: 'var(--color-brand-deep)',
		soft: 'bg-brand-soft text-brand-dark'
	}
];

export function themeForSectionIndex(index: number): SectionTheme {
	return PALETTE[index % PALETTE.length];
}
