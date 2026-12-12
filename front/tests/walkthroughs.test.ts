// Guided exam solutions (quiz/walkthrough): every script matches its exam's text.
// Method and authoring: .claude/skills/solve-reading-exam. Run: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { walkthroughs } from '../src/lib/quiz/walkthrough/walkthroughs.ts';
import { flatText as flat, spotCount } from '../src/lib/quiz/walkthrough/marks.ts';
import { cQuizzes } from '../src/lib/quiz/c/index.ts';
import { gQuizzes } from '../src/lib/quiz/g/index.ts';

const quizzes = [...cQuizzes, ...gQuizzes];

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

		assert.deepEqual(problems, []);
	});
}
