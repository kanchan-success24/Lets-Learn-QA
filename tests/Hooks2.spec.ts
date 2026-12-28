import {test, expect} from '@playwright/test';

test.beforeEach(async ({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.locator('[id="user-name"]').fill('standard_user');
await page.locator('[id="password"]').fill('secret_sauce');
await page.locator('[id="login-button"]').click();
});

test.afterEach(async ({page})=>{
await page.locator('[id="react-burger-menu-btn"]').click();
await page.locator('[id="logout_sidebar_link"]').click();
});


test('ValidateInventory', async({page})=>{
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
await page.waitForTimeout(5000);
});

test('AddToCart', async({page})=>{
await page.locator('[id="add-to-cart-sauce-labs-backpack"]').click();
await expect (page.locator('[class="shopping_cart_badge"]')).toBeVisible();
await page.waitForTimeout(5000);
})
