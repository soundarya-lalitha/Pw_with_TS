import { test, expect } from '@playwright/test';

test('adds a todo item', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  const todoInput = page.getByPlaceholder('What needs to be done?');
  await todoInput.fill('Buy milk');
  await todoInput.press('Enter');

  await expect(page.getByRole('listitem').filter({ hasText: 'Buy milk' })).toBeVisible();
});
