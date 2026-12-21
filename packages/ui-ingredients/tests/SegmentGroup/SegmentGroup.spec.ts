import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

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

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/SegmentGroup?fieldset');
  const control = page.locator('input[value=Large]');
  await expect(control).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await expect(page.locator('input[value=Medium]')).toBeDisabled();
  await page.getByText('Large').click();
  await expect(control).toBeChecked();
});

test('inherits the field label, validation and read-only state without sharing radio IDs', async ({
  page,
}) => {
  await page.goto('/SegmentGroup?field&label');
  const group = page.getByRole('radiogroup', {name: 'Size'});
  await expect(group).toHaveAttribute('data-scope', 'segment-group');
  await expect(group).toHaveAttribute('aria-required', 'true');
  await expect(group).toHaveAccessibleDescription('Choose a value.');
  const radios = group.getByRole('radio');
  await expect(radios).toHaveCount(3);
  const ids = await radios.evaluateAll((nodes) => nodes.map((node) => node.id));
  expect(new Set(ids).size).toBe(3);
  await expect(radios.first()).toHaveAttribute('required', '');
  await page.getByText('Toggle validation').click();
  await expect(group).toHaveAccessibleDescription('Check your value. Choose a value.');
  await expect(radios.first()).toHaveAttribute('aria-invalid', 'true');
  await page.getByText('Toggle read-only').click();
  await expect(group).toHaveAttribute('aria-readonly', 'true');
  await expect(radios.last()).toBeDisabled();
  await expect(radios.first()).toBeChecked();
  await page.getByText('Toggle read-only').click();
  await page.getByText('Large').click();
  await expect(radios.last()).toBeChecked();
});

test('accessibility', async ({page}) => {
  await page.goto('/SegmentGroup');
  await checkAccessibility(page);
});
