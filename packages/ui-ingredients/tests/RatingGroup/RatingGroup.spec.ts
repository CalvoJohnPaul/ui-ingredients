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

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/RatingGroup?fieldset');
  const control = page.locator('[data-part=item]').nth(3);
  await expect(control).toHaveAttribute('data-disabled', '');
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).not.toHaveAttribute('data-disabled');
  await control.click();
  await expect(page.locator('output')).toHaveText('4');
});
