import {expect, test} from '@playwright/test';

test.beforeEach(async ({page}) => {
  await page.goto('/createAsyncList');
  await expect(page.getByRole('listitem')).toHaveText(['Tokyo', 'Paris']);
});

test('appends pages, sorts loaded items and reloads when dependencies change', async ({page}) => {
  const items = page.getByRole('listitem');
  await page.getByText('More').click();
  await expect(items).toHaveText(['Tokyo', 'Paris', 'Osaka', 'Rome']);
  await expect(page.getByText('More')).toBeDisabled();
  await page.getByText('Sort').click();
  await expect(items).toHaveText(['Osaka', 'Paris', 'Rome', 'Tokyo']);
  await page.getByText('Reload').click();
  await expect(items).toHaveCount(2);
  await page.getByText('Europe').click();
  await expect(items).toHaveText(['Paris', 'Rome']);
});

test('cancels a pending filter and ignores its late response', async ({page}) => {
  const search = page.getByLabel('Search');
  await search.fill('slow');
  await expect(page.getByText('Loading')).toBeVisible();
  await search.fill('Tok');
  await expect(page.getByText('Aborted: 1')).toBeVisible();
  await page.getByText('Resolve').click();
  await expect(page.getByRole('listitem')).toHaveText(['Tokyo']);
  await search.fill('slow');
  await page.getByRole('button', {name: 'Abort'}).click();
  await expect(page.getByText('Aborted: 2')).toBeVisible();
  await expect(page.getByText('Loading')).toBeHidden();
});

test('reports empty and failed searches and recovers when cleared', async ({page}) => {
  await page.getByLabel('Search').fill('unknown');
  await expect(page.getByText('No results')).toBeVisible();
  await page.getByLabel('Search').fill('error');
  await expect(page.getByRole('alert')).toHaveText('Request failed');
  await page.getByText('Clear').click();
  await expect(page.getByRole('alert')).toBeHidden();
  await expect(page.getByRole('listitem')).toHaveText(['Tokyo', 'Paris']);
});
