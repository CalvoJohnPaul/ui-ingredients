import {expect, test} from '@playwright/test';

test('links the label and toggles the required field error', async ({page}) => {
  await page.goto('/Field');

  const input = page.getByRole('textbox', {name: 'Email'});
  await expect(input).toHaveAttribute('required', '');
  const error = page.getByText('Enter an email');
  await expect(error).toHaveCount(0);
  for (let i = 0; i < 2; i++) {
    await page.getByText('Validate').click();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(error).toBeVisible();
    await page.getByText('Validate').click();
    await expect(error).toHaveCount(0);
    await expect(input).not.toHaveAttribute('aria-invalid', 'true');
  }
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/Field?fieldset');
  const control = page.getByLabel('Email');
  await expect(control).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await expect(control).toHaveAttribute('required', '');
  await control.fill('hello@example.com');
  await expect(control).toHaveValue('hello@example.com');
});
