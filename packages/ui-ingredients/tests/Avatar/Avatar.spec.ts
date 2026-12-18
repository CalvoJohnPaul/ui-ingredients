import {expect, test} from '@playwright/test';

test('displays initials when a loaded image is replaced with a broken source', async ({page}) => {
  await page.goto('/Avatar');

  const image = page.getByAltText('Ada Lovelace');
  await expect(image).toBeVisible();
  await expect(page.getByText('AL', {exact: true})).toBeHidden();
  await page.getByText('Break image').click();
  await expect(image).toBeHidden();
  await expect(page.getByText('AL', {exact: true})).toBeVisible();
});
