import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('separates focus from selection in manual mode and skips disabled tabs', async ({page}) => {
  await page.goto('/Tabs');

  const profile = page.getByRole('tab', {name: 'Profile'});
  const security = page.getByRole('tab', {name: 'Security'});
  await profile.press('ArrowRight');
  await expect(security).toBeFocused();
  await expect(profile).toHaveAttribute('aria-selected', 'true');
  await security.press('Enter');
  await expect(security).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toHaveText('Security settings');
  await expect(page.getByText('Profile settings')).toBeHidden();
});

test('accessibility', async ({page}) => {
  await page.goto('/Tabs');
  await checkAccessibility(page);
});
