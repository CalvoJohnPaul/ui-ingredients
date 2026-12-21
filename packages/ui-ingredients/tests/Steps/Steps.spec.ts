import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('moves through the configured steps and completes', async ({page}) => {
  await page.goto('/Steps');

  await expect(page.getByText('Enter name')).toBeVisible();
  await page.getByText('Next').click();
  await expect(page.getByText('Confirm name')).toBeVisible();
  await page.getByText('Next').click();
  await expect(page.getByText('Finished')).toBeVisible();
  await expect(page.getByText('Confirm name')).toHaveCount(0);
});

test('presence unmounts only after the exit animation on each cycle', async ({page}) => {
  await page.goto('/Steps');
  const panel = page.getByTestId('panel');
  await expect(panel).toHaveCount(0);
  await page.addStyleTag({
    content: `
        [data-testid="panel"][data-state="open"] { animation-duration: 60ms !important }
        [data-testid="panel"][data-state="closed"] { animation: fade-out 120ms !important }
      `,
  });
  for (let cycle = 0; cycle < 2; cycle++) {
    await page.getByText('Next').click();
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
    await page.getByText('Back').click();
    await panel.waitFor({state: 'detached'});
    await expect(page.locator('body')).toHaveAttribute('data-exits', String(cycle + 1));
  }
});

test('accessibility', async ({page}) => {
  await page.goto('/Steps');
  await checkAccessibility(page);
  await page.getByText('Next').click();
  await expect(page.getByText('Confirm name')).toBeVisible();
  await checkAccessibility(page, 'second step');
});
