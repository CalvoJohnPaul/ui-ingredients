import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('detects overflow and updates edge flags on scroll', async ({page}) => {
  await page.goto('/ScrollArea');

  const viewport = page.locator('[data-part=viewport]');
  await expect(viewport).toHaveAttribute('data-overflow-y', '');
  await expect(viewport).toHaveAttribute('data-at-top', '');
  await page.keyboard.press('Tab');
  await expect(viewport).toBeFocused();
  await page.keyboard.press('PageDown');
  await expect(viewport).not.toHaveAttribute('data-at-top', '');
  await viewport.hover();
  await page.mouse.wheel(0, 3000);
  await expect(viewport).toHaveAttribute('data-at-bottom', '');
  await expect(viewport).not.toHaveAttribute('data-at-top', '');
  await page.mouse.wheel(0, -3000);
  await expect(viewport).toHaveAttribute('data-at-top', '');
});

test('accessibility', async ({page}) => {
  await page.goto('/ScrollArea');
  await checkAccessibility(page);
});
