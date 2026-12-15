// Feedback framework: rule cascade and the Layer-1 / Layer-2 mark plumbing.
// Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clearBelow, resolveRules } from '../src/lib/feedback/rules.ts';
import { applyFixes, locateMarks, mergeMarks } from '../src/lib/feedback/merge.ts';
import { FATAL_TAGS, TAGS, TAG_IDS } from '../src/lib/feedback/tags.ts';
import type { Mark } from '../src/lib/feedback/types.ts';
import { readFileSync } from 'node:fs';
import { applyLength, mechanicsCount } from '../src/lib/feedback/exam.ts';
import { MODULE_RULES, readingDeductions } from '../src/lib/content/rubrics/modules.ts';
import { examParts } from '../src/lib/quiz/examParts.ts';
import { dQuizzes } from '../src/lib/quiz/d/index.ts';
import { fQuizzes } from '../src/lib/quiz/f/index.ts';

test('nearest level wins, screen overrides section', () => {
	const r = resolveRules([{ llmGrade: true, maxTypos: 3 }, undefined, { maxTypos: 0 }, {}]);
	assert.equal(r.llmGrade, true);
	assert.equal(r.maxTypos, 0);
	assert.equal(r.capitalIsError, true);
});

test('bulk clear spares locked levels', () => {
	const kids = [{ maxTypos: 2 }, { maxTypos: 5, rulesLock: true }, { llmGrade: true }];
	assert.equal(clearBelow(kids, ['maxTypos']), 1);
	assert.equal(kids[0].maxTypos, undefined);
	assert.equal(kids[1].maxTypos, 5);
	assert.equal(kids[2].llmGrade, true);
});

test('prompt files, tag list and Hebrew labels stay in step', () => {
	const short = readFileSync('src/lib/server/prompts/grade-short.md', 'utf8');
	const essay = readFileSync('src/lib/server/prompts/grade-essay.md', 'utf8');
	const reading = readFileSync('src/lib/server/prompts/grade-reading.md', 'utf8');
	const literature = readFileSync('src/lib/server/prompts/grade-literature.md', 'utf8');
	const he = readFileSync('src/lib/i18n/locales/he.ts', 'utf8');
	// the bullet block right after "use only these ids:"
	const listed = (md: string) => {
		const block = md.split('use only these ids:\n')[1].split('\n\n')[0];
		return [...block.matchAll(/^- ([a-z-]+)( \(FATAL\))?:/gm)];
	};
	const ids = TAGS.map((t) => t.id).sort();
	assert.equal(TAG_IDS.size, ids.length);
	for (const md of [short, essay, reading, literature])
		assert.deepEqual(
			listed(md)
				.map((m) => m[1])
				.sort(),
			ids
		);
	assert.deepEqual(
		listed(short)
			.filter((m) => m[2])
			.map((m) => m[1])
			.sort(),
		[...FATAL_TAGS].sort()
	);
	for (const id of ids) assert.ok(he.includes(`'${id}':`) || he.includes(`${id}:`), id);
});

const typo = (start: number, end: number, text: string, fix: string): Mark => ({
	tag: 'typo',
	source: 'l1',
	start,
	end,
	text,
	suggestions: [fix]
});

test('LLM spans map back onto the original text across a length-changing fix', () => {
	const text = 'I recieve a gift form my friend';
	const l1 = [typo(2, 9, 'recieve', 'receive')];
	const corrected = applyFixes(text, l1);
	assert.equal(corrected.text, 'I receive a gift form my friend');
	const [m] = locateMarks(text, corrected, [{ span: 'form', tag: 'wrong-word' }]);
	assert.equal(text.slice(m.start, m.end), 'form');
	// a span that contains the fixed word snaps to the original word's edges
	const [w] = locateMarks(text, corrected, [{ span: 'receive a gift', tag: 'unclear' }]);
	assert.equal(text.slice(w.start, w.end), 'recieve a gift');
});

test('nth picks the right repeat; unknown spans are dropped', () => {
	const text = 'I like it and I like her';
	const c = applyFixes(text, []);
	const out = locateMarks(text, c, [
		{ span: 'I like', tag: 'repeats', nth: 2 },
		{ span: 'nowhere', tag: 'unclear' }
	]);
	assert.equal(out.length, 1);
	assert.equal(out[0].start, 14);
});

test('merge keeps the local mark where both cover the same spot', () => {
	const l1: Mark[] = [typo(0, 3, 'teh', 'the')];
	const l2: Mark[] = [
		{ tag: 'wrong-word', source: 'l2', start: 1, end: 2, text: 'e' },
		{ tag: 'tense', source: 'l2', start: 10, end: 14, text: 'went' }
	];
	const merged = mergeMarks(l1, l2);
	assert.deepEqual(
		merged.map((m) => m.tag),
		['typo', 'tense']
	);
});

test('length deduction starts with Content and carries over', () => {
	const scores = { content: 7, vocabulary: 5, language: 5, mechanics: 2 };
	const order = ['content', 'vocabulary', 'language', 'mechanics'];
	assert.deepEqual(applyLength(scores, order, 3), { ...scores, content: 4 });
	assert.deepEqual(applyLength(scores, order, 10), {
		content: 0,
		vocabulary: 2,
		language: 5,
		mechanics: 2
	});
	assert.deepEqual(applyLength(scores, order, 0), scores);
});

test('mechanics count buckets by kind', () => {
	assert.deepEqual(
		mechanicsCount([
			{ rule: 'typo', area: 'mechanics' },
			{ rule: 'typo', area: 'mechanics' },
			{ rule: 'run-on', area: 'mechanics' },
			{ rule: 'capital-start', area: 'mechanics' },
			{ rule: 'agreement', area: 'language' }
		]),
		{ spelling: 2, punctuation: 1, runOn: 1 }
	);
});

for (const id of ['c', 'g'] as const)
	test(`Module ${id.toUpperCase()} rubric file matches its rules in modules.ts`, () => {
		const rubric = JSON.parse(
			readFileSync(`src/lib/content/rubrics/module-${id}-writing.json`, 'utf8')
		) as {
			totalPoints: number;
			requiredWords: { min: number; max: number };
			criteria: { max: number }[];
			lengthDeductions: { minWords: number; maxWords: number; pointsOff: number }[];
		};
		assert.equal(
			rubric.criteria.reduce((n, c) => n + c.max, 0),
			rubric.totalPoints
		);
		const length = MODULE_RULES[id].essay!.length;
		assert.deepEqual(
			[length.min, length.max],
			[rubric.requiredWords.min, rubric.requiredWords.max]
		);
		for (const { minWords, maxWords, pointsOff } of rubric.lengthDeductions) {
			// the whole-task row is the zero line
			if (pointsOff >= rubric.totalPoints) assert.equal(length.zeroBelow, maxWords + 1);
			else
				assert.ok(
					length.rows.some(([from, off]) => from === minWords && off === pointsOff),
					`${minWords}: -${pointsOff}`
				);
		}
	});

test('open answers lose the official points for grammar and spelling, per module', () => {
	// C: 5-7 pts -1, 8-10 pts -1..-2, spelling free
	assert.deepEqual(readingDeductions('c', 7, 'major', 3), { grammar: 1, spelling: 0 });
	assert.deepEqual(readingDeductions('c', 8, 'minor', 0), { grammar: 1, spelling: 0 });
	assert.deepEqual(readingDeductions('c', 8, 'major', 0), { grammar: 2, spelling: 0 });
	// E: 5-7 pts -1..-2, 8-10 pts -2..-3, spelling free
	assert.deepEqual(readingDeductions('e', 7, 'minor', 2), { grammar: 1, spelling: 0 });
	assert.deepEqual(readingDeductions('e', 8, 'major', 0), { grammar: 3, spelling: 0 });
	// G: same grammar as E, 1 point for any spelling mistake in the answer
	assert.deepEqual(readingDeductions('g', 8, 'none', 1), { grammar: 0, spelling: 1 });
	assert.deepEqual(readingDeductions('g', 6, 'minor', 0), { grammar: 1, spelling: 0 });
	// outside the handbook's ranges: the nearest row
	assert.deepEqual(readingDeductions('c', 3, 'major', 0), { grammar: 1, spelling: 0 });
	assert.deepEqual(readingDeductions('g', 12, 'major', 0), { grammar: 3, spelling: 0 });
});

test('every exam module has its prompt sections', () => {
	const base = (kind: string) => readFileSync(`src/lib/server/prompts/grade-${kind}.md`, 'utf8');
	assert.ok(base('reading').includes('{{MODULE}}'));
	assert.ok(base('essay').includes('{{MODULE}}'));
	assert.ok(base('literature').includes('{{MODULE}}'));
	for (const [id, rules] of Object.entries(MODULE_RULES)) {
		if (rules.reading)
			assert.ok(readFileSync(`src/lib/server/prompts/grade-reading-${id}.md`, 'utf8').trim(), id);
		if (rules.literature)
			assert.ok(
				readFileSync(`src/lib/server/prompts/grade-literature-${id}.md`, 'utf8').trim(),
				id
			);
		if (rules.essay)
			assert.ok(readFileSync(`src/lib/server/prompts/grade-essay-${id}.md`, 'utf8').trim(), id);
	}
});

test('literature (D, F): rubric criteria make 20, every answer graded in one literature part', () => {
	for (const m of ['d', 'f'] as const) {
		const rubric = JSON.parse(
			readFileSync(`src/lib/content/rubrics/module-${m}-literature.json`, 'utf8')
		) as { totalPoints: number; criteria: { id: string; max: number }[] };
		assert.equal(MODULE_RULES[m].literature?.rubric, `lit-${m}`);
		assert.equal(
			rubric.criteria.reduce((sum, c) => sum + c.max, 0),
			rubric.totalPoints
		);
		const prompt = readFileSync(`src/lib/server/prompts/grade-literature-${m}.md`, 'utf8');
		for (const c of rubric.criteria) assert.ok(prompt.includes(`- ${c.id} (0-${c.max})`), c.id);
	}
	for (const quiz of [...dQuizzes, ...fQuizzes]) {
		assert.deepEqual([...examParts(quiz)], [['questions', 'literature']], quiz.id);
		const points = quiz.parts.flatMap((p) => p.screens).map((s) => ('points' in s ? s.points : 0));
		assert.equal(
			points.reduce((a, b) => (a ?? 0) + (b ?? 0), 0),
			100,
			quiz.id
		);
	}
});
