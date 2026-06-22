const { test, expect } = require('@playwright/test');

async function authenticate(page) {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
}

// Test 1: Valid login
test('Successful login should redirect to products page', async ({ page }) => {
  await authenticate(page);
  await expect(page).toHaveURL(/inventory/);
});

// Test 2: Invalid login
test('Invalid credentials should show error message', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'incorrectpass');
  await page.click('#login-button');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

// Test 3: Add 2 items to cart
test('Adding two products should reflect in cart count', async ({ page }) => {
  await authenticate(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
  await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});

// Test 4: Complete checkout
test('Checkout process should display order confirmation', async ({ page }) => {
  await authenticate(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
  await page.fill('[data-test="firstName"]', 'Ehteshan');
  await page.fill('[data-test="lastName"]', 'Ahmed');
  await page.fill('[data-test="postalCode"]', '44000');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});

// Test 5: Logout
test('Clicking logout from menu should return to login screen', async ({ page }) => {
  await authenticate(page);
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});

// Test 6: Sort by price
test('Price filter low to high should show cheapest item first', async ({ page }) => {
  await authenticate(page);
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  const prices = await page.locator('.inventory_item_price').allTextContents();
  const first = parseFloat(prices[0].replace('$', ''));
  const last = parseFloat(prices[prices.length - 1].replace('$', ''));
  expect(first).toBeLessThanOrEqual(last);
});