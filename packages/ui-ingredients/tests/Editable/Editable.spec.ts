import {expect, test} from '@playwright/test';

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
