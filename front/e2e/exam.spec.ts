// Phase 3: an exam from start to report, with mocked grading (good, weak, error, quota).
import { test, expect, he } from './fixtures';

const q = he.quiz;

test('leaving mid-exam asks first, then nothing is kept', async ({ page }) => {
	await page.goto('/app/unit/4/module/c/exam/c-exam-2');
	await page.getByRole('button', { name: q.startButton }).click();
	await page.getByRole('button', { name: q.exitLabel }).click();
	const prompt = page.getByRole('dialog', { name: q.exitPromptTitle });
	await prompt.getByRole('button', { name: q.exitConfirm }).click();
	await expect(prompt).toBeHidden();
	await page.goto('/app/unit/4/module/c/exam/c-exam-2');
	await expect(page.getByRole('button', { name: q.startButton })).toBeVisible();
});

test('when time runs out the exam is submitted', async ({ page }) => {
	await page.clock.install();
	await page.goto('/app/unit/4/module/c/exam/c-exam-2');
	await page.getByRole('button', { name: q.startButton }).click();
	// Phone: the passage is its own first screen; desktop shows it beside question 1.
	const next = page.getByRole('dialog').getByRole('button', { name: q.nextButton, exact: true });
	if (await next.isEnabled()) await next.click();
	await page.getByRole('main').getByRole('button').first().click();
	await page.clock.fastForward(91 * 60_000);
	await expect(
		page
			.getByRole('heading', { name: q.passedTitle })
			.or(page.getByRole('heading', { name: q.failedTitle }))
	).toBeVisible({ timeout: 15_000 });
});

test('passage lines keep the printed line breaks (no wrapping)', async ({ page }) => {
	await page.goto('/app/unit/4/module/c/exam/c-exam-2');
	await page.getByRole('button', { name: q.startButton }).click();
	const wrapped = await page
		.locator('p[data-line-key]')
		.evaluateAll(
			(ps) =>
				ps.filter(
					(p) => p.getBoundingClientRect().height > parseFloat(getComputedStyle(p).lineHeight) * 1.5
				).length
		);
	expect(wrapped).toBe(0);
});
