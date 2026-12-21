import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('resizes via keyboard and respects both panel minimums', async ({page}) => {
  await page.goto('/Splitter');

  const handle = page.getByRole('separator');
  await expect(handle).toHaveAttribute('aria-valuenow', '50');
  await handle.press('ArrowRight');
  await expect(handle).toHaveAttribute('aria-valuenow', '55');
  await handle.press('End');
  await expect(handle).toHaveAttribute('aria-valuenow', '75');
  await handle.press('Home');
  await expect(handle).toHaveAttribute('aria-valuenow', '25');
});

test('accessibility', async ({page}) => {
  await page.goto('/Splitter');
  await checkAccessibility(page);
});
