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

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/PasswordInput?fieldset');
  const control = page.getByLabel('Password', {exact: true});
  await expect(control).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await page.getByText('Toggle', {exact: true}).click();
  await expect(control).toHaveAttribute('type', 'text');
});
