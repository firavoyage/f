import { chromium } from '/home/fira/.bun/install/global/node_modules/patchright/index.mjs';

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0];
const page = ctx.pages().find(p => !p.url().startsWith('chrome://'));

const out = await page.evaluate(async () => {
  const post = async (url, params) => {
    const body = new URLSearchParams(params).toString();
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                 'X-Requested-With': 'XMLHttpRequest' },
      body,
    });
    const t = await r.text();
    return { status: r.status, body: t.slice(0, 400) };
  };

  const $ = (id) => (document.getElementById(id) || {}).value;
  const xkkz = $('xkkz_id');
  const xnm = $('xkxnm'), xqm = $('xkxqm');

  // pick a do_jxb_id from an already-selected row (harmless for a drop-check probe)
  const li = document.querySelector('#right_ul_22000050 li') || document.querySelector('ul.list-group li');
  let dojxb = null, kklx = null;
  if (li) {
    dojxb = li.querySelector("input[name='right_do_jxb_id']")?.value || null;
    kklx = li.querySelector("input[name='right_kklxdm']")?.value || null;
  }

  const res = {};

  // 1) drop-flow check endpoint (read-only-ish)
  res.xkJcInXksj = await post('/jwglxt/xsxk/zzxkyzb_xkJcInXksjZzxkYzb.html',
    { xkkz_id: xkkz, jxb_id: dojxb, xnm, xqm });

  // 2) selection endpoint with a GARBAGE token -> reveals check ordering (no side effect)
  res.selGarbageToken = await post('/jwglxt/xsxk/zzxkyzbjk_xkBcZyZzxkYzb.html?gnmkdm=N253512',
    { jxb_ids: 'GARBAGE', kch_id: '22000220', kcmc: 'test', rwlx: '1', rlkz: '0',
      cdrlkz: '0', rlzlkz: '1', sxbj: '1', xxkbj: '0', qz: '0', cxbj: '0',
      xkkz_id: xkkz, njdm_id: '2026', zyh_id: '58259E35E1E13571E0630100007FDC10',
      kklxdm: kklx || '01', xklc: '1', xkxnm: xnm, xkxqm: xqm, jcxx_id: '' });

  res.meta = { xkkz, xnm, xqm, dojxb, kklx, currentsj: $('currentsj'), isinxksj: $('isinxksj') };
  return res;
});

console.log(JSON.stringify(out, null, 2));
await browser.close();
