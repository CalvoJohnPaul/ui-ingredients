import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('reports the selected option value and exposes disabled items', async ({page}) => {
  await page.goto('/Listbox');

  await expect(page.getByText('Lime', {exact: true})).toHaveAttribute('data-disabled', '');
  await page.getByText('Apple', {exact: true}).click();
  await expect(page.locator('output')).toHaveText('apple');
  await expect(page.locator('span[data-part="item-group-label"]')).toHaveText('Fruit');
  await expect(page.locator('span[data-part="item-indicator"]:visible')).toHaveCount(1);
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

test('connects Field helper and error text to the interactive control', async ({page}) => {
  await page.goto('/Listbox?field');
  const control = page.getByRole('listbox');
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
  await expect(control).toHaveAttribute('id', 'field-control');
  await expect(control).toHaveAttribute('aria-labelledby', 'field-label');
});

test('accessibility', async ({page}) => {
  await page.goto('/Listbox');
  await checkAccessibility(page);
});
