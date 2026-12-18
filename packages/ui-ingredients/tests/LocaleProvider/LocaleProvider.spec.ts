import {expect, test} from '@playwright/test';

test('updates writing direction when the application locale changes', async ({page}) => {
  await page.goto('/LocaleProvider');

  const notice = page.getByRole('alert');
  await expect(notice).toHaveAttribute('dir', 'ltr');
  await page.getByText('Arabic').click();
  await expect(notice).toHaveAttribute('dir', 'rtl');
  await expect(page.getByText('Notice')).toHaveAttribute('dir', 'rtl');
});
