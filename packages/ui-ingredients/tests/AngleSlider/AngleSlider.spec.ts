import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('binds each part ref to its rendered element', async ({page}) => {
  await page.goto('/AngleSlider');
  await expect(page.locator('output')).toHaveText(
    'label,control,thumb,hidden,marker-group,marker,value-text',
  );
});

test('uses the configured step and supports Home', async ({page}) => {
  await page.goto('/AngleSlider');

  const thumb = page.getByRole('slider');
  await expect(thumb).toHaveAttribute('aria-valuenow', '30');
  await thumb.press('ArrowRight');
  await expect(thumb).toHaveAttribute('aria-valuenow', '35');
  await thumb.press('Home');
  await expect(thumb).toHaveAttribute('aria-valuenow', '0');
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/AngleSlider?fieldset');
  const control = page.getByRole('slider');
  await expect(control).toHaveAttribute('data-disabled', '');
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).not.toHaveAttribute('data-disabled');
  await control.press('ArrowRight');
  await expect(control).toHaveAttribute('aria-valuenow', '35');
});

test('excludes disabled values from form submission', async ({page}) => {
  await page.goto('/AngleSlider?fieldset');
  const submitted = () => page.evaluate(() => new FormData(document.forms[0]).get('level'));
  await expect(page.locator('input[name=level]')).toHaveCount(1);
  expect(await submitted()).toBeNull();
  await page.getByText('Toggle fieldset').click();
  expect(await submitted()).toBe('30');
});

test('connects Field helper and error text to the interactive control', async ({page}) => {
  await page.goto('/AngleSlider?field');
  const control = page.getByRole('slider');
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
  await expect(control).toHaveAttribute('aria-labelledby', 'field-label');
  await expect(control).toHaveAttribute('data-invalid', '');
  await page.getByText('Toggle read-only').click();
  await expect(control).toHaveAttribute('data-readonly', '');
});

test('accessibility', async ({page}) => {
  await page.goto('/AngleSlider');
  await checkAccessibility(page);
});
