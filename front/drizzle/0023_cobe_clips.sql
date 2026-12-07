-- Part C clips uploaded from the exam editor: private, no policies (only the server, with the
-- secret key; players get short-lived links). 50 MB per file; tmp-*.wav is audio for captions.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('cobe-clips', 'cobe-clips', false, 52428800, ARRAY['video/mp4', 'video/webm', 'text/vtt', 'audio/wav'])
ON CONFLICT (id) DO NOTHING;
