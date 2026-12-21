import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('pauses, resumes, completes once and resets a countdown', async ({page}) => {
  await page.clock.install();
  await page.goto('/Timer');
  await page.getByText('Start').click();
  await page.clock.runFor(1100);
  await page.getByText('Pause').click();
  await page.getByText('Reset').click();
  await expect(page.locator('[data-part=item-value]')).toHaveText('03');
  await page.getByText('Start').click();
  await page.clock.runFor(1100);
  await page.getByText('Pause').click();
  await page.clock.runFor(4000);
  await expect(page.locator('output')).toHaveText('0');
  await page.getByText('Resume').click();
  await page.clock.runFor(3500);
  await expect(page.locator('output')).toHaveText('1');
  await expect(page.locator('[data-part=item-value]')).toHaveText('00');
});

test('accessibility', async ({page}) => {
  await page.goto('/Timer');
  await checkAccessibility(page);
});
