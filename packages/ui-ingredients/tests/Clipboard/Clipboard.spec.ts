import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('copies the configured value to the browser clipboard', async ({page}) => {
  await page.goto('/Clipboard');

  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByText('Copy', {exact: true}).click();
  await expect(page.getByText('Copied')).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('Sample text');
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/Clipboard?fieldset');
  const control = page.getByText('Copy', {exact: true});
  await expect(control).toBeDisabled();
  await expect(page.getByRole('textbox')).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await control.click();
  await expect(page.getByText('Copied')).toBeVisible();
});

test('connects Field helper and error text to the interactive control', async ({page}) => {
  await page.goto('/Clipboard?field');
  const control = page.getByRole('textbox');
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
  await expect(control).toHaveAttribute('id', 'field-control');
});

test('accessibility', async ({page}) => {
  await page.goto('/Clipboard');
  await checkAccessibility(page);
});
