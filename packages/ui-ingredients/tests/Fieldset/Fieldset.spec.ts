import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('links a delayed asChild fieldset on each mount', async ({page}) => {
  await page.goto('/Fieldset');
  const toggle = page.getByText('Toggle extra options');
  const group = page.getByRole('group', {name: 'Enable options'});
  for (let cycle = 0; cycle < 2; cycle++) {
    await toggle.click();
    await expect(group).toHaveAccessibleDescription('Choose your options.');
    await expect(group).toHaveAttribute('aria-labelledby', /.+/);
    await toggle.click();
    await expect(group).toHaveCount(0);
  }
});

test('the first legend exempts controls only from its own disabled fieldset', async ({page}) => {
  await page.goto('/Fieldset');
  await page.getByText('Toggle extra options').click();
  const enable = page.locator('input[name=enable]');
  await expect(enable).toBeEnabled();
  await page.getByText('Enable options').click();
  await expect(enable).toBeChecked();
  await expect(page.locator('input[name=nested]')).toHaveAttribute('disabled', '');
});

test('controls inherit disabled through context even with a custom group element', async ({
  page,
}) => {
  await page.goto('/Fieldset');
  const toggle = page.getByText('Toggle disabled');
  const checkbox = page.getByRole('checkbox', {name: 'Updates'});
  const copy = page.getByText('Copy link');
  const color = page.getByTestId('color');
  const date = page.getByTestId('date');
  const slider = page.getByRole('slider');
  const alerts = page.locator('input[name="alerts"]');
  await expect(date).toBeEnabled();
  await toggle.click();
  for (const control of [checkbox, copy, color, date, alerts]) {
    await expect(control).toBeDisabled();
  }
  await expect(slider).toHaveAttribute('data-disabled', '');
  await expect(page.locator('[data-scope="clipboard"][data-part="input"]')).toBeDisabled();
  await page.getByText('Updates').click({force: true});
  await expect(checkbox).not.toBeChecked();
  await toggle.click();
  for (const control of [checkbox, copy, color, date, alerts]) {
    await expect(control).toBeEnabled();
  }
  await expect(page.getByText('Locked')).toBeDisabled();
  await expect(slider).not.toHaveAttribute('data-disabled');
  await page.getByText('Updates').click();
  await expect(checkbox).toBeChecked();
});

test('disables native and Field controls and excludes their values from submission', async ({
  page,
}) => {
  await page.goto('/Fieldset');
  const email = page.getByRole('textbox', {name: 'Email'});
  const phone = page.getByRole('textbox', {name: 'Phone'});
  const submit = () => page.evaluate(() => Object.fromEntries(new FormData(document.forms[0])));
  await email.fill('hello@example.com');
  await phone.fill('123');
  await page.getByText('Toggle disabled').click();
  await expect(email).toBeDisabled();
  await expect(phone).toBeDisabled();
  await expect(email).toHaveAttribute('data-disabled', '');
  await expect(page.getByText('Contact details')).toHaveAttribute('data-disabled', '');
  expect(await submit()).toEqual({});
  await page.getByText('Toggle disabled').click();
  await expect(email).toBeEnabled();
  await expect(email).not.toHaveAttribute('data-disabled');
  expect(await submit()).toEqual({email: 'hello@example.com', phone: '123'});
});

test('keeps group descriptions independent as helper and error text change', async ({page}) => {
  await page.goto('/Fieldset');
  const group = page.getByRole('group', {name: 'Contact details'});
  await expect(group).toHaveAttribute('aria-describedby', 'contact-hint');
  await page.getByText('Toggle hint').click();
  await expect(group).not.toHaveAttribute('aria-describedby');
  await page.getByText('Validate').click();
  await expect(group).toHaveAttribute('aria-invalid', 'true');
  await expect(group).toHaveAccessibleDescription('Both fields are empty.');
  await page.getByText('Toggle hint').click();
  await expect(group).toHaveAccessibleDescription(
    'Both fields are empty. Provide at least one contact method.',
  );
  await expect(page.getByRole('group', {name: 'Preferences'})).toHaveAccessibleDescription(
    'Optional',
  );
  await expect(page.getByLabel('Email')).not.toHaveAttribute('aria-invalid', 'true');
});

test('presence removes the error after exit and clears its description immediately', async ({
  page,
}) => {
  await page.goto('/Fieldset');
  const error = page.getByText('Both fields are empty.');
  const toggle = page.getByText('Validate');
  await expect(error).toHaveCount(0);
  for (let i = 0; i < 2; i++) {
    await toggle.click();
    await expect(error).toBeVisible();
    await toggle.click();
    await expect(error).toHaveAttribute('data-state', 'closed');
    await expect(page.getByRole('group', {name: 'Contact details'})).toHaveAttribute(
      'aria-describedby',
      'contact-hint',
    );
    await error.evaluate((el) => {
      for (const animation of el.getAnimations()) animation.finish();
    });
    await expect(error).toHaveCount(0);
  }
});

test('accessibility', async ({page}) => {
  await page.goto('/Fieldset');
  await checkAccessibility(page);
  await page.getByText('Validate').click();
  await expect(page.getByText('Both fields are empty.')).toBeVisible();
  await checkAccessibility(page, 'invalid');
});
