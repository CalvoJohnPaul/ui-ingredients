import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('advances to the second step and dismisses', async ({page}) => {
  await page.goto('/Tour');

  await page.getByText('Start').click();
  await expect(page.getByText('Welcome')).toBeVisible();
  await page.getByText('Next').click();
  await expect(page.getByText('Finish')).toBeVisible();
  await page.getByText('Close').click();
  await expect(page.getByTestId('panel')).toHaveCount(0);
});

test('presence unmounts only after the exit animation on each cycle', async ({page}) => {
  await page.goto('/Tour');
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
    await page.getByTestId('close').click();
    await panel.waitFor({state: 'detached'});
    await expect(page.locator('body')).toHaveAttribute('data-exits', String(cycle + 1));
  }
});

test('accessibility', async ({page}) => {
  await page.goto('/Tour');
  await checkAccessibility(page);
  await page.getByTestId('toggle').click();
  await expect(page.getByTestId('panel')).toBeVisible();
  await checkAccessibility(page, 'open');
});
