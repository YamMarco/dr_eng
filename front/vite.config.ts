import tailwindcss from '@tailwindcss/vite';
import adapterStatic from '@sveltejs/adapter-static';
import adapterAuto from '@sveltejs/adapter-auto';
import type { KitConfig } from '@sveltejs/kit';
import { sveltekit } from '@sveltejs/kit/vite';
import { sentrySvelteKit } from '@sentry/sveltekit/vite';
import { SENTRY_INGEST } from './src/lib/sentry.ts';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { writeLessonMeta } from './scripts/lesson-meta.mjs';
import { execSync } from 'node:child_process';

// One version id for the whole build. Kit's default (a timestamp) can be computed twice in one
// local build, so the pages and the JS read different `__sveltekit_<id>` globals and nothing starts.
const VERSION =
	process.env.VERCEL_GIT_COMMIT_SHA ||
	(() => {
		try {
			return execSync('git rev-parse HEAD').toString().trim();
		} catch {
			return 'local';
		}
	})();

// The Svelte inspector's "open in editor" action shells out via
// `launch-editor`, which tries LAUNCH_EDITOR first, then guesses from the
// editors currently running, and only then reads EDITOR/VISUAL. Setting
// LAUNCH_EDITOR here makes it always open VS Code, whatever else is running.
process.env.LAUNCH_EDITOR = 'code';

// Two targets from one codebase:
// - web (default): the whole site - public pages, /app, admin tools, /api.
// - mobile (`vite build --mode mobile`): a static SPA.
//   Server routes drop out; the app calls the web deployment's /api instead
//   (VITE_API_BASE in .env.mobile).
// CSP: the real defence for the Supabase session in localStorage (XSS = token theft).
// Built pages only (the dev server's HMR needs more). Kit adds nonces/hashes for its own
// scripts. Inline style attributes stay allowed (text colours, Svelte style bindings).
function csp(mode: string): KitConfig['csp'] {
	const env = loadEnv(mode, process.cwd(), 'VITE_');
	type Host = `https://${string}.${string}`;
	const origin = (url?: string): Host[] => (url ? [new URL(url).origin as Host] : []);
	const supabase = origin(env.VITE_SUPABASE_URL);
	// Turnstile (login CAPTCHA): its script and challenge iframe.
	const turnstile: Host[] = env.VITE_TURNSTILE_SITE_KEY
		? ['https://challenges.cloudflare.com']
		: [];
	// Daily (group lessons): the video call screen, embedded on /app/lesson.
	const daily: Host[] = ['https://*.daily.co'];
	// YouTube clips (COBE Part C), privacy-enhanced embed: no cookies until played.
	const youtube: Host[] = ['https://www.youtube-nocookie.com'];
	return {
		mode: 'auto',
		directives: {
			'default-src': ['self'],
			'script-src': ['self', ...turnstile],
			'frame-src': ['self', ...turnstile, ...daily, ...youtube],
			'style-src': ['self', 'unsafe-inline'],
			'img-src': ['self', 'data:', 'blob:', ...supabase],
			'media-src': ['self', 'blob:', ...supabase],
			'font-src': ['self', 'data:'],
			'connect-src': ['self', ...supabase, ...origin(env.VITE_API_BASE), SENTRY_INGEST as Host],
			'object-src': ['none'],
			'base-uri': ['self'],
			'form-action': ['self'],
			'frame-ancestors': ['none']
		}
	};
}

// src/lib/content/meta.generated.ts (the lessons without their screens, for the student shell)
// is built from the lesson files: at start, and again whenever one of them changes in dev.
function lessonMeta(): Plugin {
	const isLessonFile = (file: string) =>
		/[\\/]src[\\/]lib[\\/]content[\\/][a-z]+[\\/][\w-]+\.ts$/.test(file) &&
		!/[\\/]content[\\/]e[\\/](list-|words)/.test(file);
	return {
		name: 'lesson-meta',
		async buildStart() {
			await writeLessonMeta();
		},
		async handleHotUpdate({ file }) {
			if (isLessonFile(file)) await writeLessonMeta(String(Date.now()));
		}
	};
}

export default defineConfig(({ mode, command }) => ({
	// Pre-bundle up front: deps discovered mid-load trigger a re-optimize that leaves open tabs
	// holding stale hashes (504 Outdated Optimize Dep -> 500 page).
	optimizeDeps: { include: ['@lucide/svelte', 'zod', 'nspell'] },
	plugins: [
		lessonMeta(),
		tailwindcss(),
		// Before sveltekit(). Source maps are made, uploaded and deleted from the build only when
		// SENTRY_AUTH_TOKEN is set (Vercel build env); otherwise none are generated.
		sentrySvelteKit({
			org: 'anglit',
			project: 'engup',
			authToken: process.env.SENTRY_AUTH_TOKEN,
			autoUploadSourceMaps: mode !== 'mobile' && Boolean(process.env.SENTRY_AUTH_TOKEN),
			autoInstrument: false,
			telemetry: false
		}),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			adapter:
				mode === 'mobile'
					? adapterStatic({ pages: 'build-mobile', fallback: 'index.html' })
					: // Host-agnostic: picks the Vercel/Netlify/Cloudflare adapter at build time.
						adapterAuto(),
			...(command === 'build' && { csp: csp(mode) }),
			// Install + push reminders are a web feature (src/service-worker.ts).
			serviceWorker: { register: mode !== 'mobile' },
			// Polling lets Kit see a newer deploy and do a full reload on the next navigation, instead of
			// importing chunks of the old build that no longer exist.
			version: { name: VERSION, pollInterval: mode === 'mobile' ? 0 : 300_000 },

			// Svelte inspector: hold Alt (Option on Mac) and click any element in
			// the dev server to jump straight to its source in your editor.
			vitePlugin: {
				inspector: true
			}
		})
	]
}));
