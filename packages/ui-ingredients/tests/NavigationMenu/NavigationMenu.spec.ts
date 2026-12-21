import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('opens on hover, marks the current page and respects closeOnClick', async ({page}) => {
  await page.goto('/NavigationMenu?hover');
  const nav = page.getByRole('navigation', {name: 'Main'});
  await expect(nav.getByText('Pricing')).toHaveAttribute('aria-current', 'page');
  const trigger = nav.getByText('Products');
  await trigger.hover();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await nav.getByText('Reports').click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await nav.getByText('Analytics').click();
  await expect(page).toHaveURL(/#analytics$/);
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

for (const suffix of ['', '?viewport']) {
  test(`keyboard navigation skips disabled triggers and restores focus ${suffix}`, async ({
    page,
  }) => {
    await page.goto(`/NavigationMenu${suffix}`);
    const trigger = page.getByText('Products');
    await expect(page.getByText('Disabled')).toBeDisabled();
    await trigger.press('ArrowRight');
    await expect(page.getByText('Pricing')).toBeFocused();
    await page.keyboard.press('Home');
    await expect(trigger).toBeFocused();
    await trigger.press('Enter');
    await expect(page.getByText('Analytics')).toBeVisible();
    await trigger.press('ArrowDown');
    await expect(page.getByText('Analytics')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
    await expect(page.getByText('Analytics')).toBeHidden();
  });
}

test('presence lazily mounts and waits for exit animation before unmounting', async ({page}) => {
  await page.goto('/NavigationMenu?lazy');
  await page.addStyleTag({
    content: '[data-part=content][data-state=closed]{animation:fade-out 150ms}',
  });
  const link = page.getByText('Analytics');
  await expect(link).toHaveCount(0);
  const trigger = page.getByText('Products');
  await trigger.click();
  await expect(link).toBeVisible();
  await trigger.click();
  await expect(page.getByText('Exits: 1')).toBeVisible();
  await expect(link).toHaveCount(0);
});

test('switching panels keeps the shared viewport open without replaying its animation', async ({
  page,
}) => {
  await page.goto('/NavigationMenu?viewport');
  const viewport = page.locator('[data-part=viewport]');
  await viewport.evaluate((node) => {
    node.addEventListener('animationstart', (event) => {
      if (event.target === node) node.dataset.starts = String(Number(node.dataset.starts ?? 0) + 1);
    });
  });
  await page.getByText('Products').click();
  await expect(viewport).toHaveAttribute('data-starts', '1');
  await page.getByText('Company').click();
  await expect(page.getByText('About')).toBeVisible();
  await expect(page.getByText('Analytics')).toBeHidden();
  await checkAccessibility(page, 'shared viewport');
  await expect(viewport).toHaveAttribute('data-starts', '1');
  await viewport.evaluate((node) => {
    node.addEventListener(
      'animationend',
      () => {
        const panel = node.querySelector<HTMLElement>('[data-part=content][data-value=company]');
        node.dataset.visibleAtExit = String(Boolean(panel?.offsetHeight));
      },
      {once: true},
    );
  });
  await page.getByText('Company').click();
  await expect(viewport).toBeHidden();
  await expect(viewport).toHaveAttribute('data-visible-at-exit', 'true');
  await expect(viewport).toHaveAttribute('data-starts', '2');
});

test('accessibility', async ({page}) => {
  await page.goto('/NavigationMenu');
  await checkAccessibility(page);
  await page.getByText('Products').click();
  await expect(page.getByText('Analytics')).toBeVisible();
  await checkAccessibility(page, 'open');
});
