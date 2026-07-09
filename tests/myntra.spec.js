import {test} from '@playwright/test'

test('HomePage', async ({ page }) => {
  await page.goto('https://www.flipkart.com/', {
   // waitUntil: 'domcontentloaded'
  });
});