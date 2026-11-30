// Marks existing accounts as teachers of the group lessons (app_metadata.teacher, writable only
// with the secret key): they host the lessons (straight in, the "🎓 מורה" mark, mute, remove,
// let people in, close the lesson) and edit the schedule on /lessons. Staff role is untouched.
//
//   node --env-file=.env.local scripts/set-teacher.mjs a@example.com [b@example.com ...]
//   node --env-file=.env.local scripts/set-teacher.mjs --remove a@example.com
//
// The mark reaches the app on the user's next sign-in or token refresh (within the hour).
import { createClient } from '@supabase/supabase-js';

const args = process.argv.slice(2);
const remove = args.includes('--remove');
const emails = args.filter((a) => a !== '--remove').map((e) => e.trim().toLowerCase());
if (!emails.length) throw new Error('usage: set-teacher.mjs [--remove] <email> [<email>...]');

const admin = createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
	auth: { persistSession: false, autoRefreshToken: false }
}).auth.admin;

const { data: list, error: listError } = await admin.listUsers({ perPage: 1000 });
if (listError) throw listError;

for (const email of emails) {
	const user = list.users.find((u) => u.email?.toLowerCase() === email);
	if (!user) throw new Error(`${email}: no such account (sign up first)`);
	// Explicit false on removal: Supabase may merge app_metadata rather than replace it.
	const app_metadata = { ...user.app_metadata, teacher: !remove };
	const { error } = await admin.updateUserById(user.id, { app_metadata });
	if (error) throw new Error(`${email}: ${error.message}`);
	console.log(`${remove ? 'not a teacher' : 'teacher'}: ${email}`);
}
