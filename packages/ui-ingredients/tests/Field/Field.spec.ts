import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('resolves helper and error text inside the provided shadow root', async ({page}) => {
  await page.goto('/Field?shadow');
  const input = page.getByLabel('Email');
  await expect(input).toHaveAccessibleDescription('Work address');
  await page.getByText('Validate').click();
  await expect(input).toHaveAccessibleDescription('Enter an email Work address');
  await page.getByText('Validate').click();
  await expect(input).toHaveAccessibleDescription('Work address');
});

test('links the first date input and describes both range inputs', async ({page}) => {
  await page.goto('/Field?controls');
  const dates = page.locator('#booking input');
  await page.getByText('Booking dates').click();
  await expect(dates.first()).toBeFocused();
  await expect(dates.first()).toHaveAccessibleName('Booking dates');
  await expect(dates.first()).toHaveAccessibleDescription('Use the local time zone.');
  expect(await dates.first().getAttribute('id')).not.toBe(await dates.last().getAttribute('id'));
  await page.getByText('Validate').click();
  for (const input of [dates.first(), dates.last()]) {
    await expect(input).toHaveAccessibleDescription('Choose valid dates. Use the local time zone.');
  }
});

test('custom root IDs preserve label targets for visible and hidden controls', async ({page}) => {
  await page.goto('/Field?controls');
  await page.getByText('Guests').click();
  await expect(page.locator('#guests input')).toBeFocused();
  await page.getByText('Breakfast').click();
  await expect(page.locator('#breakfast input')).toBeChecked();
});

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

test('accessibility', async ({page}) => {
  await page.goto('/Field');
  await checkAccessibility(page);
  await page.getByText('Validate').click();
  await expect(page.getByText('Enter an email')).toBeVisible();
  await checkAccessibility(page, 'invalid');
});
