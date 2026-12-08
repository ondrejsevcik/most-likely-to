import { expect, test } from '@playwright/test';

test('start screen explains the game', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Most Likely To' })).toBeVisible();
	await expect(page.getByText('talk about who fits best').first()).toBeVisible();
	await expect(page.getByRole('button', { name: 'Start' })).toBeVisible();
});

test('"Start" shows a question', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: 'Start' }).click();
	await expect(page.locator('.question')).toContainText('Most likely');
	await expect(page.getByRole('button', { name: 'See next' })).toBeFocused();
});

test('"See next" shows a different question', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: 'Start' }).click();
	const question = page.locator('.question');
	await expect(question).toContainText('Most likely');
	const first = await question.textContent();

	await page.getByRole('button', { name: 'See next' }).click();
	await expect(question).not.toHaveText(first ?? '');
	await expect(question).toContainText('Most likely');
});

test('Family friendly is the default and only shows family questions', async ({ page }) => {
	const { questions } = await import('../src/lib/questions');
	await page.goto('/');
	await expect(page.getByRole('button', { name: 'Family friendly' })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await expect(page.getByRole('button', { name: 'Adults only' })).toHaveAttribute(
		'aria-pressed',
		'false'
	);
	await page.getByRole('button', { name: 'Start' }).click();
	const question = page.locator('.question');
	for (let i = 0; i < 20; i++) {
		await expect(question).toContainText('Most likely');
		expect(questions.family).toContain(await question.textContent());
		await page.getByRole('button', { name: 'See next' }).click();
	}
});

test('the last selected level cannot be turned off', async ({ page }) => {
	await page.goto('/');
	const family = page.getByRole('button', { name: 'Family friendly' });
	await family.click();
	await expect(family).toHaveAttribute('aria-pressed', 'true');
});

test('picking Adults only shows adult questions and is remembered', async ({ page }) => {
	const { questions } = await import('../src/lib/questions');
	await page.goto('/');
	await page.getByRole('button', { name: 'Adults only' }).click();
	await page.getByRole('button', { name: 'Family friendly' }).click();
	await page.getByRole('button', { name: 'Start' }).click();
	const question = page.locator('.question');
	await expect(question).toContainText('Most likely');
	expect(questions.adult).toContain(await question.textContent());

	await page.getByRole('button', { name: 'Change spiciness' }).click();
	await expect(page.getByRole('button', { name: 'Start' })).toBeVisible();

	await page.reload();
	await expect(page.getByRole('button', { name: 'Adults only' })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await expect(page.getByRole('button', { name: 'Family friendly' })).toHaveAttribute(
		'aria-pressed',
		'false'
	);
});
