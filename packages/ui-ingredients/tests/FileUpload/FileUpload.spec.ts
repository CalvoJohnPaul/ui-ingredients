import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('rejects incompatible files and removes accepted files', async ({page}) => {
  await page.goto('/FileUpload');

  await page.locator('input[type=file]').setInputFiles([
    {name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('hello')},
    {name: 'image.png', mimeType: 'image/png', buffer: Buffer.from('image')},
  ]);
  await expect(page.getByText('notes.txt')).toBeVisible();
  await expect(page.locator('output')).toHaveText('1');
  await page.getByText('Remove').click();
  await expect(page.getByText('notes.txt')).toHaveCount(0);
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/FileUpload?fieldset');
  const control = page.getByText('Browse');
  await expect(control).toBeDisabled();
  await expect(page.locator('input[type=file]')).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await page
    .locator('input[type=file]')
    .setInputFiles({name: 'contact.txt', mimeType: 'text/plain', buffer: Buffer.from('Hello')});
  await expect(page.getByText('contact.txt')).toBeVisible();
});

test('connects Field helper and error text to the interactive control', async ({page}) => {
  await page.goto('/FileUpload?field');
  const control = page.getByText('Browse');
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
  await expect(control).toHaveAttribute('data-invalid', '');
  await page.getByText('Toggle read-only').click();
  await expect(control).toHaveAttribute('data-readonly', '');
});

test('accessibility', async ({page}) => {
  await page.goto('/FileUpload');
  await checkAccessibility(page);
});
