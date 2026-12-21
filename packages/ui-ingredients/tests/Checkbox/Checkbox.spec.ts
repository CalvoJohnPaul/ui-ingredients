import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('form reset restores defaultChecked and the submitted value', async ({page}) => {
  await page.goto('/Checkbox');
  const submitted = () => page.evaluate(() => new FormData(document.forms[0]).has('updates'));
  await page.getByText('Updates').click();
  expect(await submitted()).toBe(false);
  await page.getByText('Reset').click();
  await expect(page.locator('input[name=updates]')).toBeChecked();
  await expect.poll(submitted).toBe(true);
});

test('supports label and keyboard toggles and respects disabled', async ({page}) => {
  await page.goto('/Checkbox');

  const input = page.locator('input[name="updates"]');
  await expect(input).toBeChecked();
  await page.getByText('Updates').click();
  await expect(input).not.toBeChecked();
  await input.press('Space');
  await expect(input).toBeChecked();
  await expect(page.locator('input').last()).toBeDisabled();
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/Checkbox?fieldset');
  const control = page.locator('input[name=updates]');
  await expect(control).toBeDisabled();
  await expect(control).toBeChecked();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await expect(page.locator('input').last()).toBeDisabled();
  await page.getByText('Updates').click();
  await expect(control).not.toBeChecked();
});

test('connects Field helper and error text to the interactive control', async ({page}) => {
  await page.goto('/Checkbox?field');
  const control = page.locator('input[name=updates]');
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
});

test('accessibility', async ({page}) => {
  await page.goto('/Checkbox');
  await checkAccessibility(page);
  await page.getByText('Updates').click();
  await expect(page.locator('input[name=updates]')).not.toBeChecked();
  await checkAccessibility(page, 'unchecked');
});
