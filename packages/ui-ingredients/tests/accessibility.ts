import {AxeBuilder} from '@axe-core/playwright';
import {expect, type Page} from '@playwright/test';

export async function checkAccessibility(page: Page, state = 'initial') {
  await expect(page.locator('body')).toHaveAttribute(
    'data-ready',
    new URL(page.url()).pathname.slice(1),
  );
  // Scan settled colors, without waiting on continuous animations such as Marquee.
  await page.evaluate(async () => {
    const animations = document
      .getAnimations()
      .filter(
        (animation) =>
          animation.playState === 'running' &&
          animation.effect?.getTiming().iterations !== Infinity,
      );
    await Promise.allSettled(animations.map((animation) => animation.finished));
  });
  const {violations} = await new AxeBuilder({page})
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  const failures = violations.flatMap(({id, nodes}) =>
    nodes.map(({target, failureSummary}) => `${id} on ${target.join(' ')}: ${failureSummary}`),
  );
  expect.soft(failures, `Accessibility violations (${state})`).toEqual([]);
}
