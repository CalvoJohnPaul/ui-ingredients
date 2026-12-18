import {expect, test} from '@playwright/test';

test('supports label and keyboard toggles and respects disabled', async ({page}) => {
  await page.goto('/Switch');

  const input = page.locator('input[name="updates"]');
  await expect(input).toBeChecked();
  await page.getByText('Updates').click();
  await expect(input).not.toBeChecked();
  await input.press('Space');
  await expect(input).toBeChecked();
  await expect(page.locator('input').last()).toBeDisabled();
});
