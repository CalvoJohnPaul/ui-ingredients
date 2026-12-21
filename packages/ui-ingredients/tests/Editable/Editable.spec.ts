import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('cancels an edit and commits the next one', async ({page}) => {
  await page.goto('/Editable');

  const input = page.getByRole('textbox');
  await page.getByText('Edit', {exact: true}).click();
  await input.fill('Discard');
  await input.press('Escape');
  await expect(page.getByText('Draft')).toBeVisible();
  await page.getByText('Edit', {exact: true}).click();
  await input.fill('Final');
  await page.getByText('Save').click();
  await expect(page.getByText('Final')).toBeVisible();
  await expect(input).toBeHidden();
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/Editable?fieldset');
  const control = page.getByText('Edit', {exact: true});
  await expect(control).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await control.click();
  await expect(page.getByRole('textbox')).toBeVisible();
});

test('accessibility', async ({page}) => {
  await page.goto('/Editable');
  await checkAccessibility(page);
  await page.getByText('Edit', {exact: true}).click();
  await expect(page.getByRole('textbox')).toBeVisible();
  await checkAccessibility(page, 'editing');
});
