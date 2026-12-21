import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('scopes descendant lookups to the supplied root', async ({page}) => {
  await page.goto('/EnvironmentProvider');

  const alert = page.getByRole('alert', {name: 'Inside'});
  await expect(alert).toBeVisible();
  await expect(alert).not.toHaveAttribute('aria-describedby', 'outside');
  await expect(alert).toHaveAccessibleDescription('');
});

test('accessibility', async ({page}) => {
  await page.goto('/EnvironmentProvider');
  await checkAccessibility(page);
});
