import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('dragging a corner resizes the selection and preserves the aspect ratio', async ({page}) => {
  await page.goto('/ImageCropper');
  const selection = page.getByRole('slider');
  await expect(selection).toHaveAttribute('data-measured', '');
  const width = await selection.evaluate((node) => node.clientWidth);
  const handle = page.locator('[data-part="handle"][data-position="se"]');
  await handle.hover();
  const {x, y} = await handle.evaluate((node) => node.getBoundingClientRect().toJSON());
  await page.mouse.down();
  await page.mouse.move(x - 24, y - 24, {steps: 6});
  await page.mouse.up();
  await expect.poll(() => selection.evaluate((node) => node.clientWidth)).toBeLessThan(width);
  expect(await selection.evaluate((node) => node.clientWidth === node.clientHeight)).toBe(true);
});

test('moves the selection, transforms the image and exports a square crop', async ({page}) => {
  await page.goto('/ImageCropper');
  const selection = page.getByRole('slider');
  await expect(selection).toHaveAttribute('data-measured', '');
  const start = await selection.getAttribute('aria-valuenow');
  await selection.press('ArrowRight');
  await expect(selection).not.toHaveAttribute('aria-valuenow', start ?? '');
  await page.getByText('Zoom in').click();
  await page.getByText('Rotate').click();
  await expect(page.locator('output')).toHaveText('1.25:90');
  await page.getByText('Export').click();
  const result = page.getByAltText('Crop result');
  await expect(result).toBeVisible();
  expect(
    await result.evaluate(
      (img: HTMLImageElement) => img.naturalWidth === img.naturalHeight && img.naturalWidth > 0,
    ),
  ).toBe(true);
  await page.getByText('Reset').click();
  await expect(page.locator('output')).toHaveText('1:0');
});
test('accessibility', async ({page}) => {
  await page.goto('/ImageCropper');
  await expect(page.getByRole('slider')).toBeVisible();
  await checkAccessibility(page);
});
