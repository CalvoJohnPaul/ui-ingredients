import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('toggles pressed state by click and keyboard', async ({page}) => {
  await page.goto('/Toggle');

  const mute = page.getByRole('button', {name: 'Mute'});
  await expect(mute).toHaveAttribute('aria-pressed', 'true');
  await mute.click();
  await expect(mute).toHaveAttribute('aria-pressed', 'false');
  await mute.press('Enter');
  await expect(mute).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Locked')).toBeDisabled();
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/Toggle?fieldset');
  const control = page.getByRole('button', {name: 'Mute'});
  await expect(control).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await expect(page.getByText('Locked')).toBeDisabled();
  await control.click();
  await expect(control).toHaveAttribute('aria-pressed', 'false');
});

test('accessibility', async ({page}) => {
  await page.goto('/Toggle');
  await checkAccessibility(page);
});
