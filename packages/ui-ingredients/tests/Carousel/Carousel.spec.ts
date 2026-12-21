import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('tracks the active slide and disables controls at the boundaries', async ({page}) => {
  await page.goto('/Carousel');

  const prev = page.getByText('Previous');
  const next = page.getByText('Next');
  await expect(prev).toBeDisabled();
  await next.click();
  await expect(page.locator('output')).toHaveText('2');
  await expect(page.getByText('Second')).toHaveAttribute('data-inview', '');
  await next.click();
  await expect(page.locator('output')).toHaveText('3');
  await expect(next).toBeDisabled();
  await prev.click();
  await expect(page.locator('output')).toHaveText('2');
});

test('accessibility', async ({page}) => {
  await page.goto('/Carousel');
  await checkAccessibility(page);
});
