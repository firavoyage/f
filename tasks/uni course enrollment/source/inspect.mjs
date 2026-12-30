import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0];
const pages = ctx.pages();
const page = pages.find(p => !p.url().startsWith('chrome://')) || pages[0];
console.log('URL:', page.url());
console.log('TITLE:', await page.title());
const text = await page.evaluate(() => document.body ? document.body.innerText : '(no body)');
console.log('=== innerText ===');
console.log(text);
await browser.close();
