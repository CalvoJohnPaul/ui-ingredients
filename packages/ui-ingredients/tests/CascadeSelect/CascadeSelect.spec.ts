import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('displays the initial selection before opening', async ({page}) => {
  await page.goto('/CascadeSelect?preset');
  await expect(page.getByRole('combobox')).toContainText('France / Paris');
  await expect(page.locator('input[name=city]')).toHaveValue('France,Paris');
});

test('selects a leaf, submits its path and clears the choice', async ({page}) => {
  await page.goto('/CascadeSelect');
  const trigger = page.getByRole('combobox', {name: 'Destination'});
  await trigger.click();
  await page.getByText('Japan').click();
  await expect(page.getByText('Osaka')).toHaveAttribute('data-disabled', '');
  await page.getByText('Tokyo').click();
  await expect(trigger).toContainText('Japan / Tokyo');
  expect(await page.evaluate(() => new FormData(document.forms[0]).get('city'))).toBe(
    'Japan,Tokyo',
  );
  await page.getByRole('button', {name: 'Clear value'}).click();
  await expect(trigger).toContainText('Choose a city');
});
test('navigates columns using the keyboard', async ({page}) => {
  await page.goto('/CascadeSelect');
  const trigger = page.getByRole('combobox');
  await trigger.press('Enter');
  const tree = page.getByRole('tree');
  await expect(tree).toBeFocused();
  await tree.press('Home');
  await tree.press('ArrowRight');
  await expect(page.getByText('Tokyo')).toBeVisible();
  await tree.press('Enter');
  await expect(trigger).toContainText('Tokyo');
});
test('accessibility', async ({page}) => {
  await page.goto('/CascadeSelect');
  await checkAccessibility(page);
  await page.getByRole('combobox').click();
  await page.getByText('Japan').click();
  await expect(page.getByText('Tokyo')).toBeVisible();
  await checkAccessibility(page, 'expanded branch');
});
test('presence unmounts only after the exit animation on each cycle', async ({page}) => {
  await page.goto('/CascadeSelect');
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

test('inherits Field validation, descriptions and read-only state', async ({page}) => {
  await page.goto('/CascadeSelect?field');
  const control = page.getByRole('combobox');
  await expect(control).toHaveAccessibleDescription('Choose a value.');
  await page.getByText('Toggle validation').click();
  await expect(control).toHaveAccessibleDescription('Check your value. Choose a value.');
  await expect(control).toHaveAttribute('aria-invalid', 'true');
  await page.getByText('Toggle read-only').click();
  await expect(control).toHaveAttribute('aria-readonly', 'true');
  await checkAccessibility(page, 'invalid and read-only');
});
test('inherits Fieldset disabled state without a Field and excludes disabled form values', async ({
  page,
}) => {
  await page.goto('/CascadeSelect?fieldset');
  const control = page.getByRole('combobox');
  await expect(control).toBeDisabled();
  const submitted = () => page.evaluate(() => Array.from(new FormData(document.forms[0]).keys()));
  expect(await submitted()).toEqual([]);
  await page.getByText('Toggle fieldset').click();
  await expect(control).toBeEnabled();
  expect(await submitted()).toEqual(['city']);
});
