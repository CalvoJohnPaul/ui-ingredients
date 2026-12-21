import {expect, test} from '@playwright/test';
import {checkAccessibility} from '../accessibility.js';

test('updates a pending upload in place without duplicating notifications', async ({page}) => {
  await page.goto('/Toast');
  await page.getByText('Upload', {exact: true}).click();
  await expect(page.getByText('Uploading')).toBeVisible();
  await page.getByText('Finish').click();
  await expect(page.getByText('Complete')).toBeVisible();
  await expect(page.getByText('Uploading')).toHaveCount(0);
  await expect(page.getByText('Dismiss')).toHaveCount(1);
});

test('opens a notification with its message and dismisses it', async ({page}) => {
  await page.goto('/Toast');

  await page.getByText('Save', {exact: true}).click();
  await expect(page.getByText('Saved', {exact: true})).toBeVisible();
  await expect(page.getByText('Draft updated')).toBeVisible();
  await page.getByText('Dismiss').click();
  await expect(page.getByText('Draft updated')).toHaveCount(0);
});

test('accessibility', async ({page}) => {
  await page.goto('/Toast');
  await checkAccessibility(page);
  await page.getByText('Save', {exact: true}).click();
  await expect(page.getByText('Saved')).toBeVisible();
  await checkAccessibility(page, 'notification');
});
