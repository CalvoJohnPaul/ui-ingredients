import {expect, test} from '@playwright/test';

test('copies the configured value to the browser clipboard', async ({page}) => {
  await page.goto('/Clipboard');

  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByText('Copy', {exact: true}).click();
  await expect(page.getByText('Copied')).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('Sample text');
});
