import {expect, test} from '@playwright/test';

test('reveals and masks a password without losing its value', async ({page}) => {
  await page.goto('/PasswordInput');

  const input = page.getByLabel('Password', {exact: true});
  await expect(input).toHaveAttribute('type', 'password');
  await input.fill('example');
  await page.getByText('Toggle').click();
  await expect(input).toHaveAttribute('type', 'text');
  await page.getByText('Toggle').click();
  await expect(input).toHaveAttribute('type', 'password');
  await expect(input).toHaveValue('example');
});
