import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';
const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0];
const page = ctx.pages().find(p => !p.url().startsWith('chrome://'));
const html = await page.content();
await import('fs').then(fs => fs.writeFileSync('/tmp/page.html', html));
console.log('saved', html.length, 'bytes');
await browser.close();
