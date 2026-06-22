const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

// Positive test
test('POM: Valid credentials should load inventory page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.doLogin('standard_user', 'secret_sauce');
  await page.waitForURL(/inventory/, { timeout: 10000 });
  await expect(page).toHaveURL(/inventory/);
});

// Negative test
test('POM: Wrong credentials should display error banner', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.doLogin('standard_user', 'wrongpassword');
  await expect(loginPage.errorBanner).toBeVisible();
});