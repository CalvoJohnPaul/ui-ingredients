import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('commits tags, prevents duplicates and removes individual tags', async ({page}) => {
  await page.goto('/TagsInput');

  const input = page.getByPlaceholder('Add tag');
  for (const tag of ['red', 'red', 'blue']) {
    await input.fill(tag);
    await input.press('Enter');
  }
  await expect(page.getByText('red', {exact: true})).toHaveCount(1);
  await page.getByText('Remove').first().click();
  await expect(page.getByText('red', {exact: true})).toHaveCount(0);
  await expect(page.getByText('blue', {exact: true})).toBeVisible();
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/TagsInput?fieldset');
  const control = page.getByPlaceholder('Add tag');
  await expect(control).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await control.fill('blue');
  await control.press('Enter');
  await expect(page.getByText('blue', {exact: true})).toBeVisible();
});

test('connects Field helper and error text to the interactive control', async ({page}) => {
  await page.goto('/TagsInput?field');
  const control = page.getByPlaceholder('Add tag');
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
  await expect(control).toHaveAttribute('id', 'field-control');
});

test('accessibility', async ({page}) => {
  await page.goto('/TagsInput');
  await checkAccessibility(page);
  await page.getByPlaceholder('Add tag').fill('blue');
  await page.getByPlaceholder('Add tag').press('Enter');
  await expect(page.getByText('blue', {exact: true})).toBeVisible();
  await checkAccessibility(page, 'with tag');
});
