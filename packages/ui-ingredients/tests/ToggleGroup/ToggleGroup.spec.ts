import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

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

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/ToggleGroup?fieldset');
  const control = page.getByText('Italic');
  await expect(control).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await control.click();
  await expect(control).toHaveAttribute('aria-pressed', 'true');
});

test('accessibility', async ({page}) => {
  await page.goto('/ToggleGroup');
  await checkAccessibility(page);
});
