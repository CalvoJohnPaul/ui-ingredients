import {expect, test} from '@playwright/test';

test('toggles pressed state by click and keyboard', async ({page}) => {
  await page.goto('/Toggle');

  const mute = page.getByRole('button', {name: 'Mute'});
  await expect(mute).toHaveAttribute('aria-pressed', 'true');
  await mute.click();
  await expect(mute).toHaveAttribute('aria-pressed', 'false');
  await mute.press('Enter');
  await expect(mute).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Locked')).toBeDisabled();
});
