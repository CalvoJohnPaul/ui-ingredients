import {expect, test} from '@playwright/test';

test('detects overflow and updates edge flags on scroll', async ({page}) => {
  await page.goto('/ScrollArea');

  const viewport = page.locator('[data-part=viewport]');
  await expect(viewport).toHaveAttribute('data-overflow-y', '');
  await expect(viewport).toHaveAttribute('data-at-top', '');
  await viewport.hover();
  await page.mouse.wheel(0, 3000);
  await expect(viewport).toHaveAttribute('data-at-bottom', '');
  await expect(viewport).not.toHaveAttribute('data-at-top', '');
  await page.mouse.wheel(0, -3000);
  await expect(viewport).toHaveAttribute('data-at-top', '');
});
