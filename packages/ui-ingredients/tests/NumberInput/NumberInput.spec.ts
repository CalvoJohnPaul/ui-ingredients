import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('steps by two and stops at both limits', async ({page}) => {
  await page.goto('/NumberInput');

  const input = page.getByRole('spinbutton');
  await expect(input).toHaveValue('2');
  await page.getByText('More').click();
  await expect(input).toHaveValue('4');
  await input.press('ArrowUp');
  await expect(input).toHaveValue('6');
  await expect(page.getByText('More')).toBeDisabled();
  await input.press('Home');
  await expect(input).toHaveValue('0');
  await expect(page.getByText('Less')).toBeDisabled();
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/NumberInput?fieldset');
  const control = page.getByRole('spinbutton');
  await expect(control).toBeDisabled();
  await expect(page.getByText('More')).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await page.getByText('More').click();
  await expect(control).toHaveValue('4');
});

test('accessibility', async ({page}) => {
  await page.goto('/NumberInput');
  await checkAccessibility(page);
});
