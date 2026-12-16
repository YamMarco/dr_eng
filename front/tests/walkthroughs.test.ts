// Guided exam solutions (quiz/walkthrough): every script matches its exam's text.
// Method and authoring: .claude/skills/solve-reading-exam. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { litWalkthroughs, walkthroughs } from '../src/lib/quiz/walkthrough/walkthroughs.ts';
import { dQuizzes } from '../src/lib/quiz/d/index.ts';
import { fQuizzes } from '../src/lib/quiz/f/index.ts';
import { flatText as flat, spotCount } from '../src/lib/quiz/walkthrough/marks.ts';
import { cQuizzes } from '../src/lib/quiz/c/index.ts';
import { gQuizzes } from '../src/lib/quiz/g/index.ts';
import { eQuizzes } from '../src/lib/quiz/e/index.ts';

const quizzes = [...cQuizzes, ...gQuizzes, ...eQuizzes];

test('every Module E exam has a guided solution', () => {
	for (const q of eQuizzes) assert.ok(walkthroughs[q.id]?.method === 'e', q.id);
});

for (const w of Object.values(walkthroughs)) {
	test(`walkthrough ${w.quizId} matches its exam`, () => {
		const quiz = quizzes.find((q) => q.id === w.quizId);
		assert.ok(quiz, 'exam exists');
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const screens = quiz.parts[0].screens as any[];
		const passage = screens.find((s) => s.type === 'passage');
		const paras: Record<string, string> = Object.fromEntries(
			passage.paragraphs.map((p: { id: string; text: string }) => [p.id, flat(p.text)])
		);
		const problems: string[] = [];

		for (const step of w.scan) {
			const where = step.focus.split(',');
			if (!['title', 'all'].includes(step.focus) && !where.every((id) => paras[id]))
				problems.push(`skim "${step.title}": no paragraph ${step.focus}`);
			for (const m of step.marks)
				if (!paras[m.para]?.includes(m.text)) problems.push(`skim mark ${m.para}: ${m.text}`);
			if (step.spot)
				for (const word of step.spot.words) {
					const n = spotCount(Object.values(paras), { ...step.spot, words: [word] });
					// Limiters come from a fixed lesson list and may be absent from a text.
					if (n === 0 && step.spot.kind !== 'limiter')
						problems.push(`${step.spot.kind} "${word}" not in the text`);
				}
		}

		const questions = screens
			.map((s, i) => ({ s, i }))
			.filter(({ s }) => s.type !== 'passage')
			.map(({ i }) => i);
		assert.deepEqual(
			w.questions.map((q) => q.screen),
			questions,
			'every question, in exam order'
		);

		for (const q of w.questions) {
			const s = screens[q.screen];
			const prompt = s.type === 'sentence-completion' ? `${s.before} ${s.after}` : s.prompt;
			for (const m of q.magnets)
				if (!prompt.includes(m)) problems.push(`Q${q.screen} key word not in question: ${m}`);
			for (const id of q.para.split(','))
				if (!paras[id]) problems.push(`Q${q.screen}: no paragraph ${id}`);
			for (const m of q.marks) {
				if (!q.para.split(',').includes(m.para))
					problems.push(`Q${q.screen} mark outside its paragraphs: ${m.para}`);
				if (!paras[m.para]?.includes(m.text))
					problems.push(`Q${q.screen} mark ${m.para}: ${m.text}`);
			}
			if (!q.marks.some((m) => m.kind === 'evidence')) problems.push(`Q${q.screen}: no evidence`);
			if (s.type === 'writing-task' && !s.modelAnswer && !q.answer?.length)
				problems.push(`Q${q.screen}: no answer (the exam has none)`);
			if (s.type === 'mcq')
				s.options.forEach((o: string | [string, string], i: number) => {
					if (typeof o === 'string' && !q.options?.[i])
						problems.push(`Q${q.screen}: option ${i} has no reason`);
				});
		}

		// Module E Part II: one script per set, one line per definition, its clue inside the definition.
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const sets = (quiz.parts[1]?.screens ?? []) as any[];
		if (w.vocab) {
			assert.deepEqual(
				w.vocab.map((v) => v.screen),
				sets.map((_, i) => i),
				'every vocabulary set, in exam order'
			);
			for (const v of w.vocab) {
				const set = sets[v.screen];
				if (set.type !== 'match-definitions') problems.push(`set ${v.screen}: not a matching set`);
				if (v.defs.length !== set.definitions.length)
					problems.push(
						`set ${v.screen}: ${v.defs.length} lines for ${set.definitions.length} definitions`
					);
				v.defs.forEach((d, i) => {
					if (!set.definitions[i]?.text.includes(d.clue))
						problems.push(`set ${v.screen} definition ${i}: clue "${d.clue}" not in it`);
				});
			}
		}

		assert.deepEqual(problems, []);
	});
}

test('every literature exam has a guided solution', () => {
	for (const q of [...dQuizzes, ...fQuizzes]) assert.ok(litWalkthroughs[q.id], q.id);
});

for (const w of Object.values(litWalkthroughs)) {
	test(`literature walkthrough ${w.quizId} matches its exam`, () => {
		const quiz = [...dQuizzes, ...fQuizzes].find((q) => q.id === w.quizId);
		assert.ok(quiz, 'exam exists');
		const screens = quiz.parts[0].screens.filter((s) => s.type === 'writing-task');
		assert.equal(w.questions.length, screens.length, 'one script per question');
		w.questions.forEach((q, i) => {
			const model = screens[i].type === 'writing-task' ? screens[i].modelAnswer : undefined;
			assert.equal(q.build.map((b) => b.text).join(''), model, `Q${i + 1} build = model answer`);
			assert.ok(
				q.build.some((b) => b.role === 'answer'),
				`Q${i + 1} has an answer piece`
			);
			assert.ok(q.build.filter((b) => b.role === 'detail').length >= 1, `Q${i + 1} has details`);
			assert.ok(q.recall.length >= 2, `Q${i + 1} recalls two moments`);
			assert.ok(q.parts.length && q.starters.length && q.trap, `Q${i + 1} complete`);
		});
	});
}
