import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';
const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0];
for (const p of ctx.pages()) {
  if (p.url().startsWith('chrome://')) continue;
  console.log('PAGE', p.url());
  const r = await p.evaluate(() => {
    const ids = ['xkkz_id','xkxnm','xkxqm','currentsj','isinxksj','xkkssj','xkjssj','kklxdm','njdm_id','zyh_id','xklc','xh_id'];
    const o = {};
    for (const id of ids) { const e=document.getElementById(id); o[id]= e?e.value:null; }
    o.title = document.title;
    o.iframeCount = document.querySelectorAll('iframe').length;
    return o;
  });
  console.log(JSON.stringify(r,null,2));
}
await browser.close();
