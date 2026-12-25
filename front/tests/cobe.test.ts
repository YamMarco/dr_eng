// COBE grading: the rubric data and the official deductions in code.
// Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gradeSpeaking, lengthPercentOff } from '../src/lib/feedback/speaking.ts';
import type { CobeRubric } from '../src/lib/content/rubrics/index.ts';
import { cobe1Lessons } from '../src/lib/content/cobe/cobe-1.ts';
import { cobe2Lessons } from '../src/lib/content/cobe/cobe-2.ts';
import { cobe3Lessons } from '../src/lib/content/cobe/cobe-3.ts';

const rubric = JSON.parse(
	readFileSync(new URL('../src/lib/content/rubrics/cobe.json', import.meta.url), 'utf8')
) as CobeRubric;

const all = (band: 'high' | 'mid' | 'low' | 'none') => ({
	topic: band,
	delivery: band,
	vocabulary: band,
	language: band
});

test('rubric: weights add up to 100 at both levels, parts to 100 points', () => {
	for (const level of ['4', '5'] as const)
		assert.equal(
			rubric.levels[level].reduce((s, c) => s + c.weight, 0),
			100
		);
	assert.equal(
		rubric.parts.reduce((s, p) => s + p.points, 0),
		100
	);
});

test('length: under 20 s is 0 anywhere; Part B follows the deduction table', () => {
	assert.equal(lengthPercentOff(rubric, 'A', 19), 100);
	assert.equal(lengthPercentOff(rubric, 'A', 25), 0);
	assert.equal(lengthPercentOff(rubric, 'B', 30), 50);
	assert.equal(lengthPercentOff(rubric, 'B', 45), 20);
	assert.equal(lengthPercentOff(rubric, 'B', 60), 0);
	assert.equal(lengthPercentOff(rubric, 'B', 150), 0);
});

test('grade: weights by level, band midpoints, set and length deductions', () => {
	const input = { level: '4' as const, part: 'A' as const, points: 25, seconds: 70 };
	const top = gradeSpeaking(rubric, input, { bands: all('high'), answeredAll: true });
	// 88% of 15 / 2.5 / 5 / 2.5, each rounded to a half point.
	assert.deepEqual(top.criteria, { topic: 13, delivery: 2, vocabulary: 4.5, language: 2 });
	assert.equal(top.earned, 21.5);

	const oneQuestion = gradeSpeaking(rubric, input, { bands: all('high'), answeredAll: false });
	assert.equal(oneQuestion.criteria!.topic, 6.5);
	assert.equal(oneQuestion.criteria!.vocabulary, 4.5);

	const shortB = gradeSpeaking(
		rubric,
		{ ...input, part: 'B', seconds: 45 },
		{ bands: all('high'), answeredAll: true }
	);
	assert.equal(shortB.lengthPercentOff, 20);
	assert.equal(shortB.criteria!.topic, 10.5);

	const tooShort = gradeSpeaking(
		rubric,
		{ ...input, seconds: 10 },
		{ bands: all('high'), answeredAll: true }
	);
	assert.equal(tooShort.earned, 0);

	const five = gradeSpeaking(
		rubric,
		{ ...input, level: '5' },
		{ bands: all('high'), answeredAll: true }
	);
	// 5 points weighs delivery and language more (15% each).
	assert.equal(five.criteria!.delivery, 3.5);
});

// Progress counts rounds per lesson id, so both levels must agree on them.
test('lessons: the 5-point version has the same rounds', () => {
	for (const lesson of [...cobe1Lessons, ...cobe2Lessons, ...cobe3Lessons])
		if (lesson.content5)
			assert.equal(lesson.content5.rounds.length, lesson.content.rounds.length, lesson.id);
});

test('exam: sets in order, Part A topics worth the part, 100 points counted', async () => {
	const { cobeSets } = await import('../src/lib/cobe/exam.ts');
	const { cobeQuizzes } = await import('../src/lib/quiz/cobe/index.ts');
	for (const quiz of cobeQuizzes) {
		const sets = cobeSets(quiz);
		assert.deepEqual([...new Set(sets.map((s) => s.part))], ['A', 'B', 'C'], quiz.id);
		// Part A is "choose one topic": every topic is worth the part.
		const a = quiz.parts[0];
		assert.equal(a.choose, 1, `${quiz.id}: Part A is a topic choice`);
		for (const s of sets.filter((s) => s.part === 'A')) assert.equal(s.points, a.points);
		const counted = sets
			.filter((s) => s.part !== 'A')
			.reduce((n, s) => n + s.points, a.points ?? 0);
		assert.equal(counted, 100, `${quiz.id}: 100 points`);
		// The grader checks Part C against the clip: only Part C's sets carry it.
		for (const s of sets) assert.equal(!!s.clip, s.part === 'C', `${quiz.id} ${s.id}: clip text`);
	}
});

test('exam: only browser audio types are accepted, without codec parameters', async () => {
	const { audioType } = await import('../src/lib/cobe/exam.ts');
	assert.equal(audioType('audio/webm;codecs=opus'), 'audio/webm');
	assert.equal(audioType('audio/mp4'), 'audio/mp4');
	assert.equal(audioType('video/webm'), undefined);
	assert.equal(audioType(null), undefined);
});

// The exam editor: the official structure, fixed set ids, stored clip paths.
import { cobeQuizzes } from '../src/lib/quiz/cobe/index.ts';
import { cobeProblems } from '../src/lib/cobe/rules.ts';
import { cobeSets } from '../src/lib/cobe/exam.ts';
import { isStoredClip, storedClipPaths } from '../src/lib/cobe/clips.ts';
import type { QuizNode } from '../src/lib/quiz/types.ts';

const copy = (q: QuizNode): QuizNode => JSON.parse(JSON.stringify(q));

test('rules: every published COBE exam keeps the official structure', () => {
	for (const quiz of cobeQuizzes.filter((q) => !q.draft))
		assert.deepEqual(cobeProblems(quiz), [], quiz.id);
});

test('rules: a missing transcript, wrong points or a second clip are caught', () => {
	const quiz = copy(cobeQuizzes[0]);
	const c = quiz.parts[2];
	const video = c.screens.find((s) => s.type === 'video')!;
	if (video.type === 'video') video.transcript = '';
	const set = c.screens.find((s) => s.type === 'speak')!;
	if (set.type === 'speak') set.points = 10;
	quiz.parts[1].screens.push({ type: 'video', youtube: 'qcqcctjy9HU' });
	const messages = cobeProblems(quiz)
		.map((p) => p.message)
		.join(' | ');
	assert.match(messages, /מה קורה בסרטון/);
	assert.match(messages, /צריך 50/);
	assert.match(messages, /קליפ רק בחלק C/);
});

test('set ids: a set keeps its fixed id when sets move', () => {
	const quiz = copy(cobeQuizzes[0]);
	const before = cobeSets(quiz).map((s) => s.id);
	// What the editor does on load: freeze today's ids.
	for (const set of cobeSets(quiz)) {
		const screen = quiz.parts[set.partIndex].screens.find(
			(s) => s.type === 'speak' && s.prompt === set.prompt
		);
		if (screen?.type === 'speak') screen.setId = set.id;
	}
	assert.deepEqual(
		cobeSets(quiz).map((s) => s.id),
		before
	);
	quiz.parts[0].screens.reverse();
	const moved = cobeSets(quiz);
	assert.deepEqual(
		moved.filter((s) => s.partIndex === 0).map((s) => s.id),
		['a-1', 'a-0']
	);
	assert.match(moved.find((s) => s.id === 'a-0')!.prompt, /Friendship/);
});

test('clips: only bucket paths the editor makes count as stored files', () => {
	assert.ok(isStoredClip('/cobe-clips/clip-0f8e2c1a-1b2c-4d5e-8f90-123456789abc.mp4'));
	assert.ok(!isStoredClip('/cobe-clips/../secret.mp4'));
	assert.ok(!isStoredClip('https://example.com/clip.mp4'));
	assert.deepEqual(
		storedClipPaths([
			{ type: 'video', src: '/cobe-clips/clip-12345678.mp4', captions: '/media/a.vtt' },
			{ type: 'speak' }
		]),
		['/cobe-clips/clip-12345678.mp4']
	);
});
