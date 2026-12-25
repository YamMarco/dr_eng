import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cQuizzes } from '../src/lib/quiz/c/index.ts';
import { entriesFor, matchParagraph } from '../src/lib/quiz/wordHelp/match.ts';
import { poolC } from '../src/lib/quiz/wordHelp/poolC.ts';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

function paragraphs(examId: string) {
	const quiz = cQuizzes.find((q) => q.id === examId)!;
	for (const part of quiz.parts)
		for (const screen of part.screens)
			if (screen.type === 'passage')
				return screen.paragraphs.map((p) => p.text.replace(/\n/g, ' '));
	throw new Error('no passage in ' + examId);
}

test('every pool entry matches its paragraph', () => {
	for (const [examId, pool] of Object.entries(poolC)) {
		const texts = paragraphs(examId);
		for (const [en, , paras] of [...pool.regular, ...pool.support]) {
			for (const roman of paras.split(',')) {
				const spans = matchParagraph(texts[ROMAN.indexOf(roman)], roman, [[en, '', roman]]);
				assert.ok(spans.length > 0, `${examId} ${roman}: "${en}" not found`);
			}
		}
	}
});

test('longest phrase wins and exam level shows nothing', () => {
	const pool = poolC['c-exam-3'];
	const text = paragraphs('c-exam-3')[0];
	const spans = matchParagraph(text, 'I', entriesFor(pool, 'practice'));
	assert.ok(spans.some((s) => s.en === 'protect each other'));
	assert.ok(!spans.some((s) => s.en === 'protect' || s.en === 'each other'));
	assert.equal(entriesFor(pool, 'exam').length, 0);
});
