declare global {
	namespace App {
		interface Locals {
			/** The signed-in staff member (role admin); null on /login and the cron route. */
			user: { id: string; email: string } | null;
		}
	}
}

export {};
