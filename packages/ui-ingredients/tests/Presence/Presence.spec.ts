import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('skips only the initial animation and calls onExitComplete once', async ({page}) => {
  await page.goto('/Presence?open');
  const panel = page.getByTestId('panel');
  await expect(panel).toBeVisible();
  await expect(panel).toHaveCSS('animation-name', 'none');
  await expect(page.locator('output')).toHaveAttribute('data-entries', '0');
  await page.getByRole('button').click();
  await expect(panel).toHaveCount(0);
  await expect(page.locator('output')).toHaveText('1');
  await page.getByRole('button').click();
  await expect(panel).toHaveAttribute('data-state', 'open');
  await expect(page.locator('output')).toHaveAttribute('data-entries', '1');
});

test('presence unmounts only after the exit animation on each cycle', async ({page}) => {
  await page.goto('/Presence');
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
    await page.getByTestId('toggle').click();
    await panel.waitFor({state: 'detached'});
    await expect(page.locator('body')).toHaveAttribute('data-exits', String(cycle + 1));
  }
});

test('accessibility', async ({page}) => {
  await page.goto('/Presence');
  await checkAccessibility(page);
  await page.getByTestId('toggle').click();
  await expect(page.getByTestId('panel')).toBeVisible();
  await checkAccessibility(page, 'open');
});
