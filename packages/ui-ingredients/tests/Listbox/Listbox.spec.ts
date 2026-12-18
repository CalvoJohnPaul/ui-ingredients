import {expect, test} from '@playwright/test';

test('reports the selected option value and exposes disabled items', async ({page}) => {
  await page.goto('/Listbox');

  await expect(page.getByText('Lime', {exact: true})).toHaveAttribute('data-disabled', '');
  await page.getByText('Apple', {exact: true}).click();
  await expect(page.locator('output')).toHaveText('apple');
});
