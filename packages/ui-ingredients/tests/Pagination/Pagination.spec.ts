import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('includes a partial last page and prevents out-of-range navigation', async ({page}) => {
  await page.goto('/Pagination');

  await expect(page.getByText('Previous')).toBeDisabled();
  await page.getByText('Next').click();
  await expect(page.locator('output')).toHaveText('Page 2');
  await page.getByText('3', {exact: true}).click();
  await expect(page.getByText('Next')).toBeDisabled();
  await expect(page.getByText('3', {exact: true})).toHaveAttribute('aria-current', 'page');
  await page.getByText('Previous').click();
  await expect(page.locator('output')).toHaveText('Page 2');
});

test('accessibility', async ({page}) => {
  await page.goto('/Pagination');
  await checkAccessibility(page);
});
