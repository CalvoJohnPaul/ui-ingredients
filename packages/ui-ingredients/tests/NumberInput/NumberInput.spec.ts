import {expect, test} from '@playwright/test';

test('steps by two and stops at both limits', async ({page}) => {
  await page.goto('/NumberInput');

  const input = page.getByRole('spinbutton');
  await expect(input).toHaveValue('2');
  await page.getByText('More').click();
  await expect(input).toHaveValue('4');
  await input.press('ArrowUp');
  await expect(input).toHaveValue('6');
  await expect(page.getByText('More')).toBeDisabled();
  await input.press('Home');
  await expect(input).toHaveValue('0');
  await expect(page.getByText('Less')).toBeDisabled();
});
