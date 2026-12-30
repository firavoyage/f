import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0];
const page = ctx.pages().find(p => !p.url().startsWith('chrome://'));

const out = await page.evaluate(() => {
  const res = {};
  // locate the forbidden-period notice
  const p = [...document.querySelectorAll('p')].find(e => e.textContent.includes('禁选时段'));
  res.notice = p ? p.outerHTML : null;
  res.noticeVisible = p ? (p.offsetParent !== null) : null;
  res.noticeParent = p ? p.parentElement.outerHTML.slice(0, 1500) : null;

  // any element mentioning 禁选 / 选课时间 / 轮次
  res.forbiddenEls = [...document.querySelectorAll('*')]
    .filter(e => e.children.length === 0 && /禁选|选课时间|轮次|第\s*\d\s*轮/.test(e.textContent))
    .map(e => ({ tag: e.tagName, cls: e.className, text: e.textContent.trim().slice(0, 120) }));

  // hidden inputs / data attrs that carry times
  res.inputs = [...document.querySelectorAll('input,select')]
    .filter(i => /time|date|xk|rq|sj|jd|pc/i.test(i.name + i.id + (i.className||'')))
    .map(i => ({ name: i.name, id: i.id, value: i.value, type: i.type, cls: i.className })).slice(0, 40);

  // server-injected config globals
  res.globals = {};
  for (const k of Object.keys(window)) {
    if (/xk|time|date|pc|jd|rq|forbid|jinxuan|select/i.test(k) && typeof window[k] !== 'function') {
      try { res.globals[k] = JSON.stringify(window[k]).slice(0, 300); } catch {}
    }
  }
  return res;
});
console.log(JSON.stringify(out, null, 2));
await browser.close();
