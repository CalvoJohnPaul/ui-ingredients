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

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/AngleSlider?fieldset');
  const control = page.getByRole('slider');
  await expect(control).toHaveAttribute('data-disabled', '');
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).not.toHaveAttribute('data-disabled');
  await control.press('ArrowRight');
  await expect(control).toHaveAttribute('aria-valuenow', '35');
});
