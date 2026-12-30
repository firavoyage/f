import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';
const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const page = browser.contexts()[0].pages().find(p => !p.url().startsWith('chrome://'));
const r = await page.evaluate(() => {
  const btns = [...document.querySelectorAll('button')].filter(b => (b.getAttribute('onclick')||'').includes('chooseCourseZzxk'));
  const out = [];
  for (const b of btns) {
    const m = b.getAttribute('onclick').match(/chooseCourseZzxk\('([^']*)','([^']*)','([^']*)','([^']*)'\)/);
    if (!m) continue;
    const [, jxb, dojxb, kch, zls] = m;
    if (kch !== '22000220') continue;
    // find the row / panel text for teacher + time
    let tr = b.closest('tr');
    let rowText = tr ? tr.innerText.replace(/\s+/g,' ').trim() : '';
    out.push({ jxb, tokenPrefix: dojxb.slice(0,12), zls, rowText: rowText.slice(0,200) });
  }
  return out;
});
console.log('classes for 22000220:', r.length);
for (const x of r) console.log(JSON.stringify(x));
await browser.close();
