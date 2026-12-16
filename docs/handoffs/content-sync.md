# Handoff: content sync (exams first)

A staff-only pipeline that notices when an exam changed and reworks everything built on it. Students never see it: no UI, no student-facing data. Status: agreed with the owner, not built.

## Scope

Every exam, whatever its module (C, D, E, F, G, COBE). Each exam has a **scan job**: the work that must follow a content change.

| Exams | Scan job |
|---|---|
| C, G, E | guided solution (`quiz/walkthrough/<exam-id>.ts`), method in `.claude/skills/solve-reading-exam` |
| D, F | literature guided solution (`walkthrough/<exam-id>.ts` or `lit-<work>.ts`) |
| COBE | none yet: dates are tracked, the scan only reports the change |

Later items (lessons, decks) join by adding a fingerprint and a scan job; nothing below is exam-only by design.

## The two data points

| | Where | Written by |
|---|---|---|
| **Last updated** + content fingerprint | on the exam node: `updatedAt` (ISO), `contentHash` | the /edit save, or the stamp command after a code change |
| **Last scanned** + the fingerprint it matched | internal file `front/src/lib/quiz/sync.json`: `{ [examId]: { scannedAt, scannedHash, scannedCommit } }` | the scan only |

An exam is **stale** when `scannedHash !== contentHash`, or it has no entry (new exam). Dates are stored ISO; reports show d/m/y 24h.

## Fingerprint

One function, used by everything (save, test, stamp, scan): a hash of the exam's content in a fixed key order.
- **Counts:** passage titles and text, glossary, prompts, options, correct answers, model answers, vocabulary items and definitions, part and question order.
- **Ignored:** feedback and explanation wording, hints, `gradingNotes`, points, timers, draft flags. A wording tweak there must not trigger a rework.
- Changing what the fingerprint covers changes every hash. Ship such a change with a re-stamp of every exam and of `sync.json` in the same commit, so nothing turns stale by itself.

## Flows

```
exam saved in /edit (local or production)
  new fingerprint != stored one -> set updatedAt = now, contentHash = new, in the same file write / commit
  equal -> leave both

exam changed in code (agent, developer)
  test: every exam's computed fingerprint == its contentHash, else fail naming the exam
  fix: run the stamp command -> updatedAt = now, contentHash = new for the changed exams only

scan (skill, run by hand for now)
  1 list exams: stale ones with their last updated / last scanned dates, the rest counted as in sync
  2 per stale exam:
      show what changed: git diff scannedCommit..HEAD of the exam's file, narrowed to this exam (which questions, passage lines, answers)
      run its scan job on the changed parts: re-solve with the module's method, update the script
      run the walkthrough test; on failure stop this exam and report it
      check the answer key against the text; a key the text doesn't support is reported, not edited
      write sync.json: scannedAt = now, scannedHash = contentHash, scannedCommit = HEAD
  3 update docs/handoffs/guided-solutions.md only if the method or structure changed
  4 commit (with graphify-out), message naming the exams reworked
  5 report: reworked, in sync, needs a human (and why)
```

Example: e-exam-2 paragraph III gets a typo fix in /edit. Its `updatedAt` becomes 16/12/2026 14:05 and its hash changes; `sync.json` still holds the old hash, so the scan lists it, re-checks the marks quoting paragraph III, and stamps 16/12/2026 14:20.

## Build steps

1. The fingerprint function (pure, beside `quiz/screenIds.ts`), with tests: a feedback edit keeps the hash, an option edit changes it.
2. `updatedAt` / `contentHash` on `QuizNode` (type, schema, the editor keeps them read-only), stamped by `/api/content-edit` for each upserted exam whose fingerprint changed.
3. The stamp command (`front/scripts/`), and the test that fails on an unstamped exam.
4. A one-time baseline: stamp every exam, and write `sync.json` with each exam's current hash and commit (today's solutions match today's exams).
5. The scan skill under `.claude/skills/`, following the flow above; it reads `solve-reading-exam` for the solving itself.

## Watch out for

- **Positional answer ids.** Saved answers are keyed by question position (`screenIds.ts`). Reordering or inserting questions mixes up answers in the review right after a submit; stored attempts keep only score and time, so past results are safe. The scan should flag reorders.
- **Arabic.** A Hebrew string change leaves its Arabic entry stale (it falls back to Hebrew). Report it, don't translate (no new Arabic until release).
- **Renamed or deleted exams.** Drop or rename their `sync.json` entry in the same commit.
- **Concurrent edits.** A save that lands while the scan runs changes the hash; the scan stamps the hash it actually solved, so the exam simply shows stale again.
- **Out of scope for now:** a scheduled run and any UI. A later scheduled run should open a pull request rather than commit to main, because a rework changes what students see.
