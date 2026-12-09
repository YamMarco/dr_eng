CREATE SCHEMA "ops";
--> statement-breakpoint
CREATE TABLE "ops"."ledger" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"paid_on" date NOT NULL,
	"what" text NOT NULL,
	"amount" numeric(12, 2) NOT NULL,
	"currency" text NOT NULL,
	"paid_by" text NOT NULL,
	"transfer" boolean DEFAULT false NOT NULL,
	"created_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "ops"."ledger" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "ops"."snapshots" (
	"month" text PRIMARY KEY NOT NULL,
	"taken_at" timestamp with time zone DEFAULT now() NOT NULL,
	"report" jsonb NOT NULL,
	"start_counters" jsonb NOT NULL
);
--> statement-breakpoint
ALTER TABLE "ops"."snapshots" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
-- The dashboard's own database user: these two tables and one usage function, nothing else.
-- Created without a password (can't log in); turn it on once in the SQL editor (docs/ops.md).
DO $$ BEGIN
	IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'ops_app') THEN
		CREATE ROLE ops_app NOLOGIN NOINHERIT;
	END IF;
END $$;--> statement-breakpoint
REVOKE ALL ON SCHEMA "ops" FROM PUBLIC, anon, authenticated;--> statement-breakpoint
REVOKE ALL ON ALL TABLES IN SCHEMA "ops" FROM PUBLIC, anon, authenticated;--> statement-breakpoint
GRANT USAGE ON SCHEMA "ops" TO ops_app;--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE ON "ops"."snapshots" TO ops_app;--> statement-breakpoint
GRANT SELECT, INSERT ON "ops"."ledger" TO ops_app;--> statement-breakpoint
CREATE POLICY "ops_app snapshots" ON "ops"."snapshots" FOR ALL TO ops_app USING (true) WITH CHECK (true);--> statement-breakpoint
CREATE POLICY "ops_app ledger" ON "ops"."ledger" FOR ALL TO ops_app USING (true) WITH CHECK (true);--> statement-breakpoint
-- Supabase usage for the month (database size, file storage, active users), without giving
-- ops_app any access to the users or files themselves. Runs as its owner; only ops_app may call it.
CREATE FUNCTION "ops"."usage"(month_start timestamptz)
RETURNS TABLE (db_bytes bigint, storage_bytes bigint, mau bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
	SELECT
		pg_catalog.pg_database_size(pg_catalog.current_database()),
		(SELECT coalesce(sum((o.metadata->>'size')::bigint), 0)::bigint FROM storage.objects o),
		(SELECT count(*) FROM auth.users u WHERE u.last_sign_in_at >= month_start)
$$;--> statement-breakpoint
REVOKE ALL ON FUNCTION "ops"."usage"(timestamptz) FROM PUBLIC, anon, authenticated;--> statement-breakpoint
GRANT EXECUTE ON FUNCTION "ops"."usage"(timestamptz) TO ops_app;--> statement-breakpoint
-- The payments already recorded by hand (front/src/lib/server/finance.ts), dated at the move.
INSERT INTO "ops"."ledger" ("paid_on", "what", "amount", "currency", "paid_by", "transfer", "created_by") VALUES
	(current_date, 'דומיין', 94, 'ILS', 'yam', false, 'migration'),
	(current_date, 'החזר חצי דומיין (מזומן)', 47, 'ILS', 'emil', true, 'migration'),
	(current_date, 'Gemini API (טעינה ראשונה)', 15, 'ILS', 'yam', false, 'migration');
