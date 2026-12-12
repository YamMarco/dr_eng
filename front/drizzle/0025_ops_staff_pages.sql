-- The staff board and dashboard moved to the ops app (ops.engup.co.il). ops_app gets the
-- board's table and a user count, nothing more. Additive: the app keeps working until deploy.
GRANT USAGE ON SCHEMA "public" TO ops_app;--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON "public"."kanban_tasks" TO ops_app;--> statement-breakpoint
CREATE POLICY "ops_app kanban" ON "public"."kanban_tasks" FOR ALL TO ops_app USING (true) WITH CHECK (true);--> statement-breakpoint
-- Non-staff accounts, without giving ops_app any access to auth.users itself.
CREATE FUNCTION "ops"."user_count"()
RETURNS bigint
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
	SELECT count(*) FROM auth.users u WHERE coalesce(u.raw_app_meta_data->>'role', '') <> 'admin'
$$;--> statement-breakpoint
REVOKE ALL ON FUNCTION "ops"."user_count"() FROM PUBLIC, anon, authenticated;--> statement-breakpoint
GRANT EXECUTE ON FUNCTION "ops"."user_count"() TO ops_app;
