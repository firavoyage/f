import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';
const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = browser.contexts()[0].pages().find(p => !p.url().startsWith('chrome://'));
const r = await page.evaluate(() => {
  const btns = [...document.querySelectorAll('button')].filter(b => (b.getAttribute('onclick')||'').includes('chooseCourseZzxk'));
  return btns.map(b => ({ id: b.id, args: b.getAttribute('onclick'), rowText: (b.closest('tr')?.innerText||'').replace(/\s+/g,' ').slice(0,120) }));
});
console.log('count', r.length);
for (const b of r) console.log(JSON.stringify(b));
await browser.close();
