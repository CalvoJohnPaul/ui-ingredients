import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('rejects letters, advances focus and completes a numeric PIN', async ({page}) => {
  await page.goto('/PinInput');

  const digits = page.getByRole('textbox');
  await expect(digits).toHaveCount(4);
  await digits.first().click();
  await page.keyboard.type('a1');
  await expect(digits.first()).toHaveValue('1');
  await expect(digits.nth(1)).toBeFocused();
  await page.keyboard.type('234');
  await expect(page.locator('output')).toHaveText('1234');
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/PinInput?fieldset');
  const control = page.getByRole('textbox').first();
  await expect(control).toBeDisabled();
  await expect(page.getByRole('textbox').last()).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await control.focus();
  await page.keyboard.type('1234');
  await expect(page.locator('output')).toHaveText('1234');
});

test('connects Field helper and error text to the interactive control', async ({page}) => {
  await page.goto('/PinInput?field');
  const control = page.getByRole('group', {name: 'Code'});
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
});

test('accessibility', async ({page}) => {
  await page.goto('/PinInput');
  await checkAccessibility(page);
});
