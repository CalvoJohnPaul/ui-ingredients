import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('filters while typing and accepts a keyboard selection', async ({page}) => {
  await page.goto('/Combobox');
  const input = page.getByRole('combobox');
  await input.fill('app');
  await expect(page.getByRole('option')).toHaveCount(1);
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(input).toHaveValue('Apple');
  await expect(page.locator('output')).toHaveText('apple');
  await expect(page.getByTestId('panel')).toHaveCount(0);
});

test('reports the selected option value and exposes disabled items', async ({page}) => {
  await page.goto('/Combobox');
  await page.getByTestId('toggle').click();

  await expect(page.getByText('Lime', {exact: true})).toHaveAttribute('data-disabled', '');
  await page.getByText('Apple', {exact: true}).click();
  await expect(page.locator('output')).toHaveText('apple');
});

test('presence unmounts only after the exit animation on each cycle', async ({page}) => {
  await page.goto('/Combobox');
  const panel = page.getByTestId('panel');
  await expect(panel).toHaveCount(0);
  await page.addStyleTag({
    content: `
        [data-testid="panel"][data-state="open"] { animation-duration: 60ms !important }
        [data-testid="panel"][data-state="closed"] { animation: fade-out 120ms !important }
      `,
  });
  for (let cycle = 0; cycle < 2; cycle++) {
    await page.getByTestId('toggle').click();
    await expect(panel).toHaveAttribute('data-state', 'open');
    await expect(panel).toBeVisible();
    await panel.evaluate(async (node) => {
      await new Promise(requestAnimationFrame);
      await Promise.all(node.getAnimations().map((animation) => animation.finished));
      node.addEventListener('animationend', (event) => {
        if (
          event instanceof AnimationEvent &&
          event.target === node &&
          event.animationName === 'fade-out'
        ) {
          document.body.dataset.exits = String(Number(document.body.dataset.exits ?? 0) + 1);
        }
      });
    });
    await page.keyboard.press('Escape');
    await panel.waitFor({state: 'detached'});
    await expect(page.locator('body')).toHaveAttribute('data-exits', String(cycle + 1));
  }
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/Combobox?fieldset');
  const control = page.getByRole('combobox');
  await expect(control).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await control.fill('app');
  await expect(page.getByRole('option')).toHaveCount(1);
});

test('connects Field helper and error text to the interactive control', async ({page}) => {
  await page.goto('/Combobox?field');
  const control = page.getByRole('combobox');
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
});

test('accessibility', async ({page}) => {
  await page.goto('/Combobox');
  await checkAccessibility(page);
  await page.getByTestId('toggle').click();
  await expect(page.getByTestId('panel')).toBeVisible();
  await checkAccessibility(page, 'open');
});
