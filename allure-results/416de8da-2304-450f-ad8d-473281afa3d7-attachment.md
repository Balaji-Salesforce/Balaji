# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: frame.spec.js >> screenRecording
- Location: tests\frame.spec.js:24:5

# Error details

```
Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://myntra.com/
Call log:
  - navigating to "https://myntra.com/", waiting until "load"

```

# Test source

```ts
  1  | import{chromium,test} from '@playwright/test';
  2  | 
  3  | test('context_Practise', async()=>{
  4  | 
  5  |      let browser =   await chromium.launch();
  6  | 
  7  |          let context = await browser.newContext({recordVideo:{dir:'./recording'}});
  8  | 
  9  |            let amazonPage = await context.newPage();
  10 | 
  11 |                 await amazonPage.goto('https://amazon.in')
  12 | 
  13 |          
  14 |              let flipkartPage =  await context.newPage();
  15 | 
  16 |                 await flipkartPage.goto('https://flipkart.com')
  17 | 
  18 |         await flipkartPage.waitForTimeout(4000);
  19 | 
  20 |         await amazonPage.screenshot({path:'./Screenshot.png'});
  21 | }) 
  22 | 
  23 | 
  24 | test('screenRecording', async({browser})=>{
  25 | 
  26 | 
  27 |      let context =  await browser.newContext({
  28 |         recordVideo:{dir:'./recording'}
  29 |      })
  30 | 
  31 |      let myntra = await context.newPage();
  32 | 
> 33 |      await myntra.goto('https://myntra.com');
     |                   ^ Error: page.goto: net::ERR_HTTP2_PROTOCOL_ERROR at https://myntra.com/
  34 | 
  35 |      await myntra.waitForTimeout(7000);
  36 | })
```