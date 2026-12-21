import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('links navigate the scroll container and update the active heading', async ({page}) => {
  await page.goto('/TableOfContents');
  const link = page.getByRole('link', {name: 'Examples'});
  await expect(link).toHaveAttribute('href', '#examples');
  await link.click();
  await expect(page).toHaveURL(/#examples$/);
  await expect(page.locator('#examples')).toBeInViewport();
  await expect(link).toHaveAttribute('aria-current', 'location');
  await page.locator('[data-part=viewport]').evaluate((node) => (node.scrollTop = 0));
  await expect(page.getByRole('link', {name: 'Setup'})).toHaveAttribute('data-active', '');
  await expect(link).not.toHaveAttribute('aria-current');
});
test('accessibility', async ({page}) => {
  await page.goto('/TableOfContents');
  await expect(page.getByRole('navigation', {name: 'On this page'}).getByRole('link')).toHaveCount(
    3,
  );
  await checkAccessibility(page);
});
