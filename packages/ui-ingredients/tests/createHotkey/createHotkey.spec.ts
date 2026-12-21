import {expect, test} from '@playwright/test';

test('updates the shortcut, disables it and cleans up on unmount', async ({page}) => {
  await page.goto('/createHotkey');
  const count = page.locator('output');
  await expect(count).toHaveText('0');
  await page.keyboard.press('ControlOrMeta+k');
  await expect(count).toHaveText('1');
  await page.getByText('Toggle').click();
  await page.keyboard.press('ControlOrMeta+k');
  await expect(count).toHaveText('1');
  await page.getByText('Toggle').click();
  await page.getByText('Rebind').click();
  await page.keyboard.press('ControlOrMeta+k');
  await expect(count).toHaveText('1');
  await page.keyboard.press('ControlOrMeta+l');
  await expect(count).toHaveText('2');
  await page.getByText('Mount or unmount').click();
  await page.keyboard.press('ControlOrMeta+l');
  await expect(count).toHaveText('2');
});

test('ignores text inputs by default and preserves typing when opted in', async ({page}) => {
  await page.goto('/createHotkey');
  const input = page.getByLabel('Editor');
  await input.pressSequentially('ghj');
  await expect(input).toHaveValue('ghj');
  await expect(page.locator('output')).toHaveText('1');
});

test('matches sequences and restricts shortcuts to their target', async ({page}) => {
  await page.goto('/createHotkey');
  await page.getByText('Toggle').press('x');
  await expect(page.locator('output')).toHaveText('0');
  await page.getByText('Target').press('x');
  await expect(page.locator('output')).toHaveText('1');
  await page.keyboard.press('g');
  await page.keyboard.press('h');
  await expect(page.locator('output')).toHaveText('2');
});

test('uses the shadow root supplied by EnvironmentProvider', async ({page}) => {
  await page.goto('/createHotkey?shadow');
  await expect(page.locator('output')).toHaveText('0');
  await page.keyboard.press('ControlOrMeta+k');
  await expect(page.locator('output')).toHaveText('0');
  await page.getByText('Target').press('ControlOrMeta+k');
  await expect(page.locator('output')).toHaveText('1');
});
