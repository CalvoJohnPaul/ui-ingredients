import {expect, test} from '@playwright/test';

test('rejects letters, advances focus and completes a numeric PIN', async ({page}) => {
  await page.goto('/PinInput');

  const digits = page.getByRole('textbox');
  await expect(digits).toHaveCount(4);
  await digits.first().click();
  await page.keyboard.type('a1');
  await expect(digits.first()).toHaveValue('1');
  await expect(digits.nth(1)).toBeFocused();
  await page.keyboard.type('234');
  await expect(page.locator('output')).toHaveText('1234');
});
