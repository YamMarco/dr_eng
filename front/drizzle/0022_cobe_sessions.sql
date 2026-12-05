CREATE TABLE "cobe_sessions" (
	"user_id" uuid NOT NULL,
	"quiz_id" text NOT NULL,
	"attempt" bigint NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"state" jsonb NOT NULL,
	CONSTRAINT "cobe_sessions_user_id_quiz_id_pk" PRIMARY KEY("user_id","quiz_id")
);
--> statement-breakpoint
ALTER TABLE "cobe_sessions" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
-- Server-only table, like the rest (see 0003).
REVOKE ALL ON TABLE "cobe_sessions" FROM anon, authenticated;--> statement-breakpoint
-- Recordings of a COBE exam in progress: private, no policies (only the server, with the secret key).
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('cobe-audio', 'cobe-audio', false, 3145728, ARRAY['audio/webm', 'audio/ogg', 'audio/mp4'])
ON CONFLICT (id) DO NOTHING;
