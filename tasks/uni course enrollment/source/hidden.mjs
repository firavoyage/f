import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';
const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = browser.contexts()[0].pages().find(p => !p.url().startsWith('chrome://'));
const r = await page.evaluate(() => {
  const all = [...document.querySelectorAll('input[type=hidden],select')];
  const pick = all.filter(e => /sj|time|date|kg|kz|rl|xk|forbid|jx/i.test(e.name + e.id))
    .map(e => `${e.name}=${e.value}`);
  return { total: all.length, pick };
});
console.log(r.pick.join('\n'));
await browser.close();
