import {expect, test} from '@playwright/test';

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
