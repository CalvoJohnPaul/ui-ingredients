import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('uses the provider target, honors disabled and cleans up on unmount', async ({page}) => {
  await page.goto('/Portal');

  const target = page.locator('aside');
  await expect(target).toHaveText('Portaled');
  await expect(page.getByRole('main').getByText('Inline')).toBeVisible();
  await page.getByText('Remove').click();
  await expect(target).toBeEmpty();
  await expect(page.getByText('Inline')).toHaveCount(0);
});

test('accessibility', async ({page}) => {
  await page.goto('/Portal');
  await checkAccessibility(page);
});
