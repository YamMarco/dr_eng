// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			/** Supabase user id on every /api route, once accounts are on (see hooks.server.ts). */
			userId?: string;
			isAdmin?: boolean;
			/** Teaches the group lessons (app_metadata.teacher): hosts them and edits their schedule. */
			isTeacher?: boolean;
			/** From the verified token (feedback reports reply to it). */
			email?: string;
		}
		// interface PageData {}
		interface PageState {
			/** A lesson runner is open on the module's path page (its own history entry, so Back closes it). */
			runner?: boolean;
		}
		// interface Platform {}
	}
}

export {};
