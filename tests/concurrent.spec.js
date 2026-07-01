const { test, expect } = require('@playwright/test');

for(let i = 1; i <= 5; i++) {

  test(`Usuario ${i}`, async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    await page.fill('#user-name', 'standard_user');

    await page.fill('#password', 'secret_sauce');

    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory/);

  });

}