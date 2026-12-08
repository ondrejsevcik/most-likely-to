import { expect, test, type Page } from '@playwright/test';

/** Opens the start screen and waits until the app is hydrated, so clicks are not lost. */
async function open(page: Page) {
	await page.goto('/');
	await expect(page.locator('.intro[data-ready]')).toBeVisible();
}

test('start screen explains the game', async ({ page }) => {
	await open(page);
	await expect(page.getByRole('heading', { name: 'Most Likely To' })).toBeVisible();
	await expect(page.getByText('talk about who fits best').first()).toBeVisible();
	await expect(page.getByRole('button', { name: 'Start' })).toBeVisible();
});

test('"Start" shows a question', async ({ page }) => {
	await open(page);
	await page.getByRole('button', { name: 'Start' }).click();
	await expect(page.locator('.question')).toContainText('Most likely');
	await expect(page.getByRole('button', { name: 'See next' })).toBeFocused();
});

test('"See next" shows a different question', async ({ page }) => {
	await open(page);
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
	await open(page);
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
	let previous = '';
	for (let i = 0; i < 20; i++) {
		await expect(question).not.toHaveText(previous);
		await expect(question).toContainText('Most likely');
		previous = (await question.textContent()) ?? '';
		expect(questions.family).toContain(previous);
		await page.getByRole('button', { name: 'See next' }).click();
	}
});

test('the last selected level cannot be turned off', async ({ page }) => {
	await open(page);
	const family = page.getByRole('button', { name: 'Family friendly' });
	const spicy = page.getByRole('button', { name: 'Spicy' });
	await expect(family).toHaveAttribute('aria-disabled', 'true');

	await spicy.click();
	await expect(spicy).toHaveAttribute('aria-pressed', 'true');
	await family.click();
	await expect(family).toHaveAttribute('aria-pressed', 'false');

	// aria-disabled makes Playwright refuse the click, but a real tap still fires it.
	await spicy.click({ force: true });
	await expect(spicy).toHaveAttribute('aria-pressed', 'true');
	await expect(spicy).toHaveAttribute('aria-disabled', 'true');
});

test('picking Adults only shows adult questions and is remembered', async ({ page }) => {
	const { questions } = await import('../src/lib/questions');
	await open(page);
	await page.getByRole('button', { name: 'Adults only' }).click();
	await page.getByRole('button', { name: 'Family friendly' }).click();
	await page.getByRole('button', { name: 'Start' }).click();
	const question = page.locator('.question');
	await expect(question).toContainText('Most likely');
	expect(questions.adult).toContain(await question.textContent());

	await page.getByRole('button', { name: 'Change spiciness' }).click();
	await expect(page.getByRole('button', { name: 'Start' })).toBeFocused();

	await page.reload();
	await expect(page.locator('.intro[data-ready]')).toBeVisible();
	await expect(page.getByRole('button', { name: 'Adults only' })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await expect(page.getByRole('button', { name: 'Family friendly' })).toHaveAttribute(
		'aria-pressed',
		'false'
	);
});
