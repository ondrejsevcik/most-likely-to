import { expect, test } from '@playwright/test';

test('homepage loads and shows a question', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('text=Most likely')).toBeVisible();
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
