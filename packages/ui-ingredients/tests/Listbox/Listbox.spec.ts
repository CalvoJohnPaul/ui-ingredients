import {expect, test} from '@playwright/test';

test('reports the selected option value and exposes disabled items', async ({page}) => {
  await page.goto('/Listbox');

  await expect(page.getByText('Lime', {exact: true})).toHaveAttribute('data-disabled', '');
  await page.getByText('Apple', {exact: true}).click();
  await expect(page.locator('output')).toHaveText('apple');
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/Listbox?fieldset');
  const control = page.getByText('Apple', {exact: true});
  await expect(control).toHaveAttribute('data-disabled', '');
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).not.toHaveAttribute('data-disabled');
  await expect(page.getByText('Lime', {exact: true})).toHaveAttribute('data-disabled', '');
  await control.click();
  await expect(page.locator('output')).toHaveText('apple');
});
