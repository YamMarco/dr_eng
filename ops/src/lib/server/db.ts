// The ops_app database user: the ops schema's two tables and ops.usage(), nothing else.
import postgres from 'postgres';
import { env } from '$env/dynamic/private';

let sql: postgres.Sql | null = null;

export function db(): postgres.Sql {
	if (!env.OPS_DATABASE_URL) throw new Error('OPS_DATABASE_URL is not set');
	// The transaction pooler doesn't support prepared statements.
	sql ??= postgres(env.OPS_DATABASE_URL, { prepare: false, max: 3, idle_timeout: 20 });
	return sql;
}
