import {expect, test} from '@playwright/test';

test('retains other selections when toggling a format', async ({page}) => {
  await page.goto('/ToggleGroup');

  const bold = page.getByText('Bold');
  const italic = page.getByText('Italic');
  await italic.click();
  await expect(bold).toHaveAttribute('aria-pressed', 'true');
  await expect(italic).toHaveAttribute('aria-pressed', 'true');
  await bold.click();
  await expect(bold).toHaveAttribute('aria-pressed', 'false');
  await expect(italic).toHaveAttribute('aria-pressed', 'true');
});
