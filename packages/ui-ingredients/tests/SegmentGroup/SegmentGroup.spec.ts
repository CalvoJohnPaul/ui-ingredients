import {expect, test} from '@playwright/test';

test('selects one option at a time and skips disabled choices', async ({page}) => {
  await page.goto('/SegmentGroup');

  const small = page.locator('input[value="Small"]');
  const large = page.locator('input[value="Large"]');
  await expect(small).toBeChecked();
  await expect(page.locator('input[value="Medium"]')).toBeDisabled();
  await small.press('ArrowRight');
  await expect(large).toBeChecked();
  await expect(small).not.toBeChecked();
  await page.getByText('Small').click();
  await expect(large).not.toBeChecked();
});
