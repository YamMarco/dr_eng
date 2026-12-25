import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import { plugin as shadcn } from '@shadcn/lint';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	ts.configs.recommended,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: {
			// typescript-eslint strongly recommend that you do not use the no-undef lint rule on TypeScript projects.
			// see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser
			}
		}
	},
	{
		// Colors come from the tokens in src/routes/layout.css (docs/design.md, "Color").
		// The staff authoring tools are exempt: they use stock Tailwind colors on purpose.
		files: ['src/**/*.svelte'],
		ignores: ['src/lib/content-edit/**', 'src/routes/(admin)/**'],
		plugins: { shadcn },
		rules: {
			'shadcn/no-raw-colors': 'error',
			'shadcn/no-arbitrary-values': ['error', { deny: ['color'] }]
		}
	},
	{
		// `{' '}` is deliberate here: it keeps the space Svelte would trim at an element's edge.
		files: ['src/lib/feedback/MarkedText.svelte'],
		rules: { 'svelte/no-useless-mustaches': 'off' }
	},
	{
		// Override or add rule settings here, such as:
		// 'svelte/button-has-type': 'error'
		rules: {
			// `_x` marks an intentionally unused name ({#each list as _item, i}, callback args).
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none' }
			]
		}
	}
);
