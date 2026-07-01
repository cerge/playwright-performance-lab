const { test, expect } = require('@playwright/test');

test('Login SauceDemo', async ({ page }) => {

  const inicioTotal = Date.now();

  await page.goto('https://www.saucedemo.com');

  const inicioLogin = Date.now();

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory/);

  const finLogin = Date.now();

  console.log(`Login: ${finLogin - inicioLogin} ms`);

  const inicioCarrito = Date.now();

  await page.locator(
    '[data-test="add-to-cart-sauce-labs-backpack"]'
  ).click();

  await page.locator('.shopping_cart_link').click();

  await expect(
    page.locator('.cart_item')
  ).toBeVisible();

  const finCarrito = Date.now();

  console.log(`Carrito: ${finCarrito - inicioCarrito} ms`);

  const finTotal = Date.now();

  console.log(`Total: ${finTotal - inicioTotal} ms`);

});