import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('pauses on pointer entry and resumes on leave', async ({page}) => {
  await page.goto('/Marquee');

  const region = page.getByRole('region');
  await expect(region).toHaveAttribute('data-orientation', 'horizontal');
  await region.hover();
  await expect(region).toHaveAttribute('data-state', 'paused');
  await page.mouse.move(1000, 650);
  await expect(region).toHaveAttribute('data-state', 'idle');
});

test('accessibility', async ({page}) => {
  await page.goto('/Marquee');
  await checkAccessibility(page);
});
