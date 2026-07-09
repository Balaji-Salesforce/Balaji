# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: myntra.spec.js >> HomePage
- Location: tests\myntra.spec.js:4:5

# Error details

```
Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.myntra.com/
Call log:
  - navigating to "https://www.myntra.com/", waiting until "load"

```

# Test source

```ts
  1  | import {test} from '@playwright/test'
  2  | import { count } from 'node:console';
  3  | 
  4  | test('HomePage', async({page})=>{
  5  | 
  6  | 
> 7  |   await page.goto('https://www.myntra.com/');
     |              ^ Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.myntra.com/
  8  |   await page.locator('//a[@data-group="men"]').hover();
  9  |   await page.locator('//a[text()="Suits"]').click();
  10 |   let actualPriceOftheProduct = await page.locator('//div[@class="product-price"]');
  11 |   //let countofProduct = await actualPriceOftheProduct.count();
  12 | 
  13 |   /*
  14 |   console.log('before wait of the product ', countofProduct )
  15 |   await page.waitForTimeout(6000);
  16 | 
  17 |   //await page.screenshot()
  18 |   console.log("the given Count of the product is ===>  ", countofProduct);
  19 | 
  20 |   */
  21 | 
  22 |   
  23 | })
```