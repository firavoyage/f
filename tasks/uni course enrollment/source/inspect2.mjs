import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0];
const page = ctx.pages().find(p => !p.url().startsWith('chrome://'));

const out = await page.evaluate(() => {
  const res = { matches: [], scripts: [], dialogs: [], join: [] };
  const terms = ['无法', '冲突', '不能', '失败', '加入', 'join', '时间', '重叠', '互斥'];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const t = (n.textContent || '').trim();
    if (!t) continue;
    for (const term of terms) {
      if (t.toLowerCase().includes(term.toLowerCase())) {
        res.matches.push({ term, text: t.slice(0, 200), tag: n.parentElement && n.parentElement.tagName, cls: n.parentElement && n.parentElement.className });
        break;
      }
    }
  }
  document.querySelectorAll('script[src]').forEach(s => res.scripts.push(s.src));
  document.querySelectorAll('[role=dialog], .modal, .layui-layer, .layui-layer-content, .el-message-box, .el-dialog').forEach(d => {
    if (d.offsetParent !== null || (d.style && d.style.display !== 'none')) res.dialogs.push(d.innerText.slice(0, 500));
  });
  res.join = [...document.querySelectorAll('*')].filter(e => e.children.length === 0 && /join|could not/i.test(e.textContent)).map(e => e.textContent.trim()).slice(0, 20);
  return res;
});

console.log(JSON.stringify(out, null, 2));
await browser.close();
