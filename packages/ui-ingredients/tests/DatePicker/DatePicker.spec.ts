import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('renders six weeks and selects a calendar day', async ({page}) => {
  await page.goto('/DatePicker');

  await page.getByTestId('toggle').click();
  await expect(page.getByRole('row')).toHaveCount(6);
  await page.getByText('15', {exact: true}).click();
  await expect(page.getByRole('textbox')).toHaveValue(/15/);
  await expect(page.getByTestId('panel')).toHaveCount(0);
  await page.getByText('Clear date').click();
  await expect(page.getByRole('textbox')).toHaveValue('');
});

test('presence unmounts only after the exit animation on each cycle', async ({page}) => {
  await page.goto('/DatePicker');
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
  await page.goto('/DatePicker?fieldset');
  const control = page.getByTestId('toggle');
  await expect(control).toBeDisabled();
  await expect(page.getByTestId('panel')).toHaveCount(0);
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await control.click();
  await expect(page.getByTestId('panel')).toBeVisible();
});

test('accessibility', async ({page}) => {
  await page.goto('/DatePicker');
  await checkAccessibility(page);
  await page.getByTestId('toggle').click();
  await expect(page.getByTestId('panel')).toBeVisible();
  await checkAccessibility(page, 'open');
});
