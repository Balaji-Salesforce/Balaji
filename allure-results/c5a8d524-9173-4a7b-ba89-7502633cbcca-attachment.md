# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: myntra.spec.js >> HomePage
- Location: tests\myntra.spec.js:3:5

# Error details

```
Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.myntra.com/
Call log:
  - navigating to "https://www.myntra.com/", waiting until "domcontentloaded"

```

# Test source

```ts
  1 | import {test} from '@playwright/test'
  2 | 
  3 | test('HomePage', async ({ page }) => {
> 4 |   await page.goto('https://www.myntra.com/', {
    |              ^ Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://www.myntra.com/
  5 |     waitUntil: 'domcontentloaded'
  6 |   });
  7 | });
```