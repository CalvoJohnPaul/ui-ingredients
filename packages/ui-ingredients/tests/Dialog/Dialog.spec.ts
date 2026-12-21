import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('submitting a portaled form closes the controlled dialog and restores focus', async ({
  page,
}) => {
  await page.goto('/Dialog');
  const open = page.getByRole('button', {name: 'Open'});
  await open.press('Enter');
  const title = page.getByRole('textbox', {name: 'Draft title'});
  await expect(title).toBeFocused();
  await title.fill('Release notes');
  await title.press('Enter');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('output')).toHaveText('Release notes');
  await expect(open).toBeFocused();
});

test('labels the panel and respects closeOnEscape', async ({page}) => {
  await page.goto('/Dialog');

  const trigger = page.getByRole('button', {name: 'Open'});
  await trigger.click();
  const panel = page.getByRole('dialog', {name: 'Save changes'});
  await expect(panel).toHaveAccessibleDescription('Review the draft');
  await page.keyboard.press('Escape');
  await expect(panel).toBeVisible();
  await page.getByTestId('close').click();
  await expect(panel).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('presence unmounts only after the exit animation on each cycle', async ({page}) => {
  await page.goto('/Dialog');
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
  await page.goto('/Dialog');
  await checkAccessibility(page);
  await page.getByTestId('toggle').click();
  await expect(page.getByTestId('panel')).toBeVisible();
  await checkAccessibility(page, 'open');
});
