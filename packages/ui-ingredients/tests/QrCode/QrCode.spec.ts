import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('regenerates the pattern for new content and downloads a PNG', async ({page}) => {
  await page.goto('/QrCode');

  const path = page.locator('svg path');
  await expect(path).toHaveAttribute('d', /.+/);
  const original = await path.getAttribute('d');
  await page.getByText('Regenerate').click();
  await expect(path).not.toHaveAttribute('d', original ?? '');
  const pending = page.waitForEvent('download');
  await page.getByText('Download').click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe('invite.png');
  expect(await download.failure()).toBeNull();
});

test('accessibility', async ({page}) => {
  await page.goto('/QrCode');
  await checkAccessibility(page);
});
