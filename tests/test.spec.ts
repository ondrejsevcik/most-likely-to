import { expect, test } from '@playwright/test';

test('homepage loads and shows a question', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('.question')).toContainText('Most likely');
});

test('"See next" shows a different question', async ({ page }) => {
	await page.goto('/');
	const question = page.locator('.question');
	await expect(question).toContainText('Most likely');
	const first = await question.textContent();

	await page.getByRole('button', { name: 'See next' }).click();
	await expect(question).not.toHaveText(first ?? '');
	await expect(question).toContainText('Most likely');
});

test('page explains the game', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Most Likely To' })).toBeVisible();
	await expect(page.getByText('everyone points at who fits best')).toBeVisible();
});
