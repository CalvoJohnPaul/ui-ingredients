import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('updates linear and circular progress and exposes indeterminate state', async ({page}) => {
  await page.goto('/Progress');

  const bars = page.getByRole('progressbar');
  await expect(bars).toHaveCount(2);
  await expect(page.getByText('25%', {exact: true})).toBeVisible();
  await page.getByText('Complete').click();
  for (const bar of await bars.all()) await expect(bar).toHaveAttribute('aria-valuenow', '200');
  await page.getByText('Unknown').click();
  for (const bar of await bars.all()) await expect(bar).not.toHaveAttribute('aria-valuenow', /.+/);
});

test('accessibility', async ({page}) => {
  await page.goto('/Progress');
  await checkAccessibility(page);
});
