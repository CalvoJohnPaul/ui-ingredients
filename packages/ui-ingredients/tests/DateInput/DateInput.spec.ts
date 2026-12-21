import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('arrow keys edit the day and update the submitted date', async ({page}) => {
  await page.goto('/DateInput');
  const day = page.locator('[data-type=day]');
  await day.press('ArrowUp');
  await expect(day).toHaveAttribute('aria-valuenow', '13');
  await expect(page.locator('input[name=arrival]')).toHaveValue('2026-05-13');
  await day.press('ArrowRight');
  await expect(page.locator('[data-type=year]')).toBeFocused();
});
test('range endpoints have distinct labels, IDs and submitted values', async ({page}) => {
  await page.goto('/DateInput?field&range');
  const departure = page.getByRole('group', {name: 'Departure'});
  await page.getByText('Departure').click();
  await expect(departure.getByRole('spinbutton').first()).toBeFocused();
  await departure.locator('[data-type=day]').press('ArrowUp');
  await expect(page.locator('#field-control')).toHaveValue('2026-05-12');
  await expect(page.locator('[id="field-control:1"]')).toHaveValue('2026-05-19');
  expect(await page.evaluate(() => Object.fromEntries(new FormData(document.forms[0])))).toEqual({
    'arrival[0]': '2026-05-12',
    'arrival[1]': '2026-05-19',
  });
});
test('accessibility', async ({page}) => {
  await page.goto('/DateInput');
  await expect(page.getByRole('spinbutton')).toHaveCount(3);
  await checkAccessibility(page);
});

test('inherits Field validation, descriptions and read-only state', async ({page}) => {
  await page.goto('/DateInput?field');
  const group = page.getByRole('group', {name: 'Arrival'});
  const control = page.locator('[data-type=day]');
  await expect(group).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(group).toHaveAccessibleDescription('Check your value. Choose a value.');
  await expect(control).toHaveAttribute('aria-invalid', 'true');
  await page.getByText('Toggle read-only').click();
  await expect(control).toHaveAttribute('aria-readonly', 'true');
  await checkAccessibility(page, 'invalid and read-only');
});
test('inherits Fieldset disabled state without a Field and excludes disabled form values', async ({
  page,
}) => {
  await page.goto('/DateInput?fieldset');
  const control = page.locator('[data-type=day]');
  await expect(control).toBeDisabled();
  const submitted = () => page.evaluate(() => Array.from(new FormData(document.forms[0]).keys()));
  expect(await submitted()).toEqual([]);
  await page.getByText('Toggle fieldset').click();
  await expect(control).toBeEnabled();
  expect(await submitted()).toEqual(['arrival']);
});
