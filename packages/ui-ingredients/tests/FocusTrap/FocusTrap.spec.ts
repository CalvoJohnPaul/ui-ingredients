import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('wraps Tab in both directions and restores focus on unmount', async ({page}) => {
  await page.goto('/FocusTrap');

  const start = page.getByText('Start');
  await start.click();
  const first = page.getByText('First');
  const last = page.getByText('Last');
  await expect(first).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(last).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(first).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(last).toBeFocused();
  await last.click();
  await expect(start).toBeFocused();
});

test('accessibility', async ({page}) => {
  await page.goto('/FocusTrap');
  await checkAccessibility(page);
  await page.getByText('Start').click();
  await expect(page.getByText('First')).toBeVisible();
  await checkAccessibility(page, 'active');
});
