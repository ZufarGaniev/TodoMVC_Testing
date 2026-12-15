// @ts-check
import { test, expect } from '@playwright/test';

test('Поиск текста на странице', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');
  await expect(page.getByText('todos')).toBeVisible();
});

test('Добавление задачи', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');
  
  const input = page.getByPlaceholder('What needs to be done?');
  const taskName = 'Подтянуться 12 раз';
  await input.fill(taskName);
  await input.press('Enter');

  const item = page.getByTestId('todo-title').filter({ hasText: taskName});
  await expect(item).toBeVisible();
});

test('Переход на другую страницу сайта', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');

  const input = page.getByPlaceholder('What needs to be done?');
  const taskName = 'Почистить зубки перед сном';
  await input.fill(taskName);
  await input.press('Enter');
  await page.getByText('Active').click();

  await expect(page).toHaveURL('https://demo.playwright.dev/todomvc/#/active');

});