import { test, expect } from '@playwright/test';

test.setTimeout(120000);

test('nested iframes', async ({ page }) => {
  await page.goto('https://letcode.in/frame');

  // Frame with id #firstFr contains the two inputs (First Name, Last Name)
  const firstFrame = page.frameLocator('#firstFr');

  await firstFrame.locator('input[name="fname"]').fill('John');
  await firstFrame.locator('input[name="lname"]').fill('Doe');

  // The nested iframe inside #firstFr contains the email input
  const innerFrame = firstFrame.frameLocator('iframe[title="Inner Frame"]');
  await innerFrame.locator('input[name="email"]').fill('john@example.com');

  await expect(innerFrame.locator('input[name="email"]')).toHaveValue('john@example.com');
});
