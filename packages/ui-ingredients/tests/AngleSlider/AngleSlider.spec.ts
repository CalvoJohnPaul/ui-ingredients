import {expect, test} from '@playwright/test';

test('uses the configured step and supports Home', async ({page}) => {
  await page.goto('/AngleSlider');

  const thumb = page.getByRole('slider');
  await expect(thumb).toHaveAttribute('aria-valuenow', '30');
  await thumb.press('ArrowRight');
  await expect(thumb).toHaveAttribute('aria-valuenow', '35');
  await thumb.press('Home');
  await expect(thumb).toHaveAttribute('aria-valuenow', '0');
});
