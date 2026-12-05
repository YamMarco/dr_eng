# Handoff: COBE grading models (not verified yet)

COBE recordings are graded in three steps (`server/speaking.ts`, roles in `server/llmModels.ts`):

1. `transcribe-speaking` (`openai/gpt-transcribe`): speech to text, via the gateway's `/v4/ai/transcription-model` endpoint (OpenAI's `/audio/transcriptions` as the fallback).
2. `grade-speaking` (`openai/gpt-6.1-terra`): grades the transcript on all four criteria.
3. `hear-speaking` (`openai/gpt-realtime-mini`): listens for delivery only (pronunciation, fluency); its band replaces the transcript's delivery band. When it fails, the transcript's band stands and the report says so.

## Not verified

None of the three calls has run against the live gateway yet (the dev key had expired). Before `COBE_OPEN`:

- One real exam end to end on a preview: a webm (Chrome) and an mp4 (Safari) recording.
- Step 3 is the risk: whether the gateway's chat completions accept an audio `file` part in webm/mp4 for `gpt-realtime-mini`, and whether that model takes `response_format` and `reasoning_effort`. If not: another audio model, or drop the step (delivery from the transcript only).
- Compare 10-20 recordings with teacher marks; tune `prompts/grade-speaking.md` and `hear-speaking.md`.
- Re-check `COBE_MONTHLY_CAP` and the `speak` daily cap against the real cost per set.

## On the day COBE opens

Run the migration (`0022_cobe_sessions`: table + private `cobe-audio` bucket), flip `COBE_OPEN`, delete this handoff.
