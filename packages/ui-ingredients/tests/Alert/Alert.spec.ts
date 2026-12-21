import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('links a dynamic description and removes stale references', async ({page}) => {
  await page.goto('/Alert');

  const alert = page.getByRole('alert', {name: 'Connection lost'});
  await expect(alert).toHaveAttribute('id', 'warning');
  await expect(alert).toHaveAccessibleDescription('Retry later');
  await page.getByText('Reconnect').click();
  await expect(alert).not.toHaveAttribute('aria-describedby', 'warning-detail');
  await expect(alert).toHaveAccessibleDescription('');
});

test('accessibility', async ({page}) => {
  await page.goto('/Alert');
  await checkAccessibility(page);
});
