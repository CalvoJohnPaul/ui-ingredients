import {expect, test} from '@playwright/test';

test('captures a pointer stroke and clears it', async ({page}) => {
  await page.goto('/SignaturePad');

  const pad = page.locator('[data-part="control"]');
  await pad.hover({position: {x: 35, y: 40}});
  await page.mouse.down();
  const bounds = await pad.boundingBox();
  if (!bounds) throw new Error('Signature pad is not visible');
  await page.mouse.move(bounds.x + 160, bounds.y + 100, {steps: 10});
  await page.mouse.up();
  await expect(page.locator('output')).toHaveText('1');
  await page.getByText('Clear').click();
  await expect(page.locator('output')).toHaveText('0');
});
