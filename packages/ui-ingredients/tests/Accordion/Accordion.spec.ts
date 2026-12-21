import {expect, type Locator, type Page, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

async function accordion(page: Page, options = '') {
  await page.goto(`/Accordion?${options}`);
  const root = page.locator('[data-scope="accordion"][data-part="root"]');
  await expect(root).toBeVisible();

  return {
    root,
    trigger: (name: string) => root.getByRole('button', {name, exact: true}),
    panel: (name: string) => root.getByText(`Panel ${name}`, {exact: true}),
  };
}

test('defaultValue opens one panel and requires a selection unless collapsible', async ({page}) => {
  const {trigger, panel} = await accordion(page, 'open');
  await expect(trigger('one')).toHaveAttribute('aria-expanded', 'true');
  await trigger('one').click();
  await expect(panel('one')).toBeVisible();
  await trigger('two').click();
  await expect(trigger('one')).toHaveAttribute('aria-expanded', 'false');
  await expect(panel('one')).toBeHidden();
  await expect(page.getByRole('region', {name: 'two'})).toBeVisible();
});

test('controlled multiple selection reports changes and closes independently', async ({page}) => {
  const {root, trigger, panel} = await accordion(page, 'controlled&multiple');
  await trigger('one').click();
  await trigger('two').click();
  await expect(root).toHaveAttribute('data-value', 'one,two');
  await expect(panel('one')).toBeVisible();
  await expect(panel('two')).toBeVisible();
  await trigger('one').click();
  await expect(root).toHaveAttribute('data-value', 'two');
  await expect(panel('one')).toBeHidden();
  await expect(panel('two')).toBeVisible();
  await page.getByRole('button', {name: 'Select third'}).click();
  await expect(panel('two')).toBeHidden();
  await expect(panel('three')).toBeVisible();
});

test('disabled applies to every trigger', async ({page}) => {
  const {trigger} = await accordion(page, 'disabled');
  for (const name of ['one', 'two', 'three']) await expect(trigger(name)).toBeDisabled();
});

test('horizontal keyboard navigation skips disabled items and reports focus', async ({page}) => {
  const {root, trigger} = await accordion(page, 'horizontal&disable-second');
  await expect(trigger('two')).toBeDisabled();
  await trigger('one').focus();
  await trigger('one').press('ArrowRight');
  await expect(trigger('three')).toBeFocused();
  await expect(root).toHaveAttribute('data-focused', 'three');
  await trigger('three').press('Enter');
  await expect(trigger('three')).toHaveAttribute('aria-expanded', 'true');
});

test.describe('presence', () => {
  // Keep the real CSS animation running long enough to inspect it before finishing it.
  const slowExit = {
    content:
      '[data-part="item-content"][data-state="closed"] { animation-duration: 60s !important }',
  };

  async function inspectExit(panel: Locator) {
    await expect(panel).toHaveAttribute('data-state', 'closed');
    await panel.evaluate(async (node) => {
      const exit = node
        .getAnimations()
        .find((a) => a instanceof CSSAnimation && a.animationName === 'collapse-out');
      if (!exit) throw new Error('Missing exit animation');
      exit.currentTime = Number(exit.effect?.getTiming().duration) / 2;
      await new Promise(requestAnimationFrame);
    });
    await expect(panel).toBeVisible();
  }

  for (const lazyMount of [false, true]) {
    for (const keepMounted of [false, true]) {
      test(`repeated exits with lazyMount=${lazyMount}, keepMounted=${keepMounted}`, async ({
        page,
      }) => {
        const options = ['collapsible', lazyMount && 'lazy-mount', !keepMounted && 'unmount'];
        const {root, trigger, panel} = await accordion(page, options.filter(Boolean).join('&'));
        const content = panel('one');
        await expect(content).toHaveCount(lazyMount ? 0 : 1);
        await expect(content).toBeHidden();
        await page.addStyleTag(slowExit);

        for (let cycle = 1; cycle <= 3; cycle++) {
          await trigger('one').click();
          await expect(content).toHaveAttribute('data-state', 'open');
          await expect(content).toHaveCSS('animation-name', 'collapse-in');
          await expect(content).toBeVisible();
          await trigger('one').click();
          await inspectExit(content);
          await expect(root).toHaveAttribute('data-exits', String(cycle - 1));
          await content.evaluate((node) => {
            for (const animation of node.getAnimations()) animation.finish();
          });
          await expect(root).toHaveAttribute('data-exits', String(cycle));
          await expect(content).toHaveCount(keepMounted ? 1 : 0);
          await expect(content).toBeHidden();
        }
      });
    }
  }

  test('reopening during exit cancels the pending unmount and callback', async ({page}) => {
    const {root, trigger, panel} = await accordion(page, 'open&collapsible&unmount');
    const style = await page.addStyleTag(slowExit);
    await trigger('one').click();
    await inspectExit(panel('one'));
    await trigger('one').click();
    await expect(panel('one')).toHaveAttribute('data-state', 'open');
    await style.evaluate((node) => node.parentNode?.removeChild(node));
    await expect(panel('one')).toBeVisible();
    await expect(root).toHaveAttribute('data-exits', '0');
    await trigger('one').click();
    await expect(panel('one')).toHaveCount(0);
    await expect(root).toHaveAttribute('data-exits', '1');
  });

  for (const animateOnMount of [true, false]) {
    test(`animateOnMount=${animateOnMount} only affects the initial render`, async ({page}) => {
      const {root, trigger, panel} = await accordion(
        page,
        `open&collapsible${animateOnMount ? '' : '&skip-initial'}`,
      );
      await expect(panel('one')).toBeVisible();
      await expect(panel('one')).toHaveCSS(
        'animation-name',
        animateOnMount ? 'collapse-in' : 'none',
      );
      await trigger('one').click();
      await expect(root).toHaveAttribute('data-exits', '1');
      await expect(panel('one')).toBeHidden();
      await trigger('one').click();
      await expect(panel('one')).toHaveCSS('animation-name', 'collapse-in');
      await expect(panel('one')).toBeVisible();
    });
  }

  test('without animations, closing still completes exactly once', async ({page}) => {
    const {root, trigger, panel} = await accordion(page, 'open&collapsible&unmount');
    await page.addStyleTag({content: '[data-part="item-content"] { animation: none !important }'});
    await trigger('one').click();
    await expect(panel('one')).toHaveCount(0);
    await expect(root).toHaveAttribute('data-exits', '1');
  });
});

test('inherits disabled from Fieldset and responds when re-enabled', async ({page}) => {
  await page.goto('/Accordion?fieldset');
  const control = page.getByRole('button', {name: 'one', exact: true});
  await expect(control).toBeDisabled();
  await page.getByRole('button', {name: 'Toggle fieldset'}).click();
  await expect(control).toBeEnabled();
  await control.click();
  await expect(page.getByText('Panel one')).toBeVisible();
});

test('accessibility', async ({page}) => {
  await page.goto('/Accordion');
  await checkAccessibility(page);
  await page.getByRole('button', {name: 'one', exact: true}).click();
  await expect(page.getByText('Panel one')).toBeVisible();
  await checkAccessibility(page, 'expanded');
});
