import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('reports the selected option value and exposes disabled items', async ({page}) => {
  await page.goto('/Select');
  await page.getByTestId('toggle').click();

  await expect(page.getByTestId('panel').getByText('Lime')).toHaveAttribute('data-disabled', '');
  await page.getByTestId('panel').getByText('Apple').click();
  await expect(page.locator('output')).toHaveText('apple');
});

test('keyboard selection is submitted with the form and can be cleared', async ({page}) => {
  await page.goto('/Select');
  const trigger = page.getByTestId('toggle');
  await trigger.press('Enter');
  await page.keyboard.press('Home');
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveText('Pear');
  const fruit = () => page.evaluate(() => new FormData(document.forms[0]).get('fruit'));
  await expect.poll(fruit).toBe('pear');
  await page.getByText('Clear').click();
  await expect(trigger).toHaveText('Choose a fruit');
  await expect.poll(fruit).toBeNull();
});

test('presence unmounts only after the exit animation on each cycle', async ({page}) => {
  await page.goto('/Select');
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
  await page.goto('/Select?fieldset');
  const control = page.getByTestId('toggle');
  await expect(control).toBeDisabled();
  await expect(page.getByTestId('panel')).toHaveCount(0);
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await control.click();
  await expect(page.getByTestId('panel')).toBeVisible();
});

test('connects Field helper and error text to the interactive control', async ({page}) => {
  await page.goto('/Select?field');
  const control = page.getByTestId('toggle');
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
});

test('accessibility', async ({page}) => {
  await page.goto('/Select');
  await checkAccessibility(page);
  await page.getByTestId('toggle').click();
  await expect(page.getByTestId('panel')).toBeVisible();
  await checkAccessibility(page, 'open');
});
