import {expect, test} from '@playwright/test';

test('reports the clicked rating and updates it with arrow keys', async ({page}) => {
  await page.goto('/RatingGroup');

  const stars = page.locator('[data-part="item"]');
  await expect(stars).toHaveCount(5);
  await stars.nth(3).click();
  await expect(page.locator('output')).toHaveText('4');
  await stars.nth(3).press('ArrowLeft');
  await expect(page.locator('output')).toHaveText('3');
});
