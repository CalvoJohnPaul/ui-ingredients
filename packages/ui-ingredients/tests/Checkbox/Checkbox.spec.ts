import {expect, test} from '@playwright/test';

test('form reset restores defaultChecked and the submitted value', async ({page}) => {
  await page.goto('/Checkbox');
  const submitted = () => page.evaluate(() => new FormData(document.forms[0]).has('updates'));
  await page.getByText('Updates').click();
  expect(await submitted()).toBe(false);
  await page.getByText('Reset').click();
  await expect(page.locator('input[name=updates]')).toBeChecked();
  await expect.poll(submitted).toBe(true);
});

test('supports label and keyboard toggles and respects disabled', async ({page}) => {
  await page.goto('/Checkbox');

  const input = page.locator('input[name="updates"]');
  await expect(input).toBeChecked();
  await page.getByText('Updates').click();
  await expect(input).not.toBeChecked();
  await input.press('Space');
  await expect(input).toBeChecked();
  await expect(page.locator('input').last()).toBeDisabled();
});
