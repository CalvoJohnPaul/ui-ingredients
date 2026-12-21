import {expect, test} from '@playwright/test';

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
