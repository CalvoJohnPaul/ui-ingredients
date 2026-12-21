import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('updates matches without dropping surrounding text', async ({page}) => {
  await page.goto('/Highlight');

  const matches = page.locator('mark');
  await expect(matches).toHaveText(['Red', 'red']);
  await page.getByRole('textbox').fill('blue');
  await expect(matches).toHaveText(['blue']);
  await page.getByRole('textbox').clear();
  await expect(matches).toHaveCount(0);
  await expect(page.getByText('Red, red, blue', {exact: true})).toBeVisible();
});

test('accessibility', async ({page}) => {
  await page.goto('/Highlight');
  await checkAccessibility(page);
});
