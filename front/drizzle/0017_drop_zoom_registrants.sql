-- Group lessons moved from Zoom to Daily: no per-student registration to keep.
-- Deleting a user no longer touches the old table (see 0012, 0013).
CREATE OR REPLACE FUNCTION app_private.purge_user_data() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
	DELETE FROM public.progress WHERE user_id = OLD.id;
	DELETE FROM public.llm_usage WHERE user_id = OLD.id;
	DELETE FROM public.exam_attempts WHERE user_id = OLD.id;
	DELETE FROM public.push_subscriptions WHERE user_id = OLD.id;
	RETURN OLD;
END;
$$;
--> statement-breakpoint
DROP TABLE "zoom_registrants" CASCADE;
